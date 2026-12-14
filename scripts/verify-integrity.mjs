/* Build öncesi güvenlik ve bütünlük denetimi.
   package.json → "prebuild": "node scripts/verify-integrity.mjs && npm test"
   Bir denetim başarısız olursa çıkış kodu 1 olur; derleme ve otomatik yayın durur.
   Projeye göre yalnızca AYARLAR bölümünü düzenleyin. */
import fs from "node:fs";
import path from "node:path";
import { execSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const ROOT = process.env.VERIFY_ROOT ?? path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

/* ── AYARLAR ── */
const SRC_DIRS = ["src"];
const SRC_EXTS = [".ts", ".tsx", ".js", ".jsx", ".mjs"];
/** Kök-göreli dosyaların aranacağı klasörler (src/app/icon.png da kökten sunulur) */
const ASSET_DIRS = ["public", "src/app"];
/** Güvenlik başlıklarının tanımlandığı dosya */
const HEADER_CONFIG = "next.config.js";
const REQUIRED_HEADERS = [
  "Content-Security-Policy",
  "Strict-Transport-Security",
  "X-Content-Type-Options",
  "X-Frame-Options",
  "Referrer-Policy",
  "Permissions-Policy",
  "Cross-Origin-Opener-Policy",
];
/** Bu sitede service worker yok (çevrimdışı faz uygulanmadı) */
const SERVICE_WORKER = null;
const SW_MUST_CONTAIN = [
  ["self.location.origin", "farklı kökenli istekler SW dışında bırakılmalı"],
  ["res.ok", "yalnızca başarılı yanıtlar önbelleğe alınmalı"],
  ["'basic'", "yalnızca aynı kökenli (basic) yanıtlar önbelleğe alınmalı"],
];
const FORBIDDEN = [
  [/dangerouslySetInnerHTML/, "dangerouslySetInnerHTML (HTML enjeksiyonu)"],
  [/\.innerHTML\s*=/, "innerHTML ataması"],
  [/\beval\s*\(/, "eval()"],
  [/new Function\s*\(/, "new Function()"],
  [/AIza[0-9A-Za-z_-]{35}/, "Google API anahtarı"],
  [/\bsk-(?:live|proj|ant)?[-_]?[A-Za-z0-9]{20,}/, "gizli API anahtarı (sk-…)"],
  [/\bgh[pousr]_[A-Za-z0-9]{36}\b|github_pat_\w{20,}/, "GitHub token"],
  [/-----BEGIN [A-Z ]*PRIVATE KEY-----/, "özel anahtar"],
];
/** Kodda geçen kök-göreli statik dosya yolları ("/img/x.jpg") diskte bulunmalı */
const ASSET_PATTERN = /["'`](\/[\w\-./%]+\.(?:webp|avif|png|jpe?g|svg|gif|ico|pdf|mp4|webm|woff2?))["'`]/g;
const MIN_ASSET_BYTES = 100;
/** Admin'e özel server action'lar oturum kontrolü yapmalı (src/lib/actions.ts) */
const PUBLIC_ACTIONS = ["createGuestbookEntry", "clapPost", "clapProject"];

/* ── Denetim ── */
let hata = 0;
const fail = (msg) => { console.error(`❌ ${msg}`); hata++; };
const ok = (msg) => console.log(`✅ ${msg}`);
const rel = (f) => path.relative(ROOT, f).split(path.sep).join("/");

function walk(dir) {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    if (e.name === "node_modules" || e.name.startsWith(".")) return [];
    const full = path.join(dir, e.name);
    return e.isDirectory() ? walk(full) : [full];
  });
}

const kaynaklar = SRC_DIRS.flatMap((d) => walk(path.join(ROOT, d))).filter((f) => SRC_EXTS.some((x) => f.endsWith(x)));
let once = hata;

// 1) Tehlikeli kod ve sır desenleri
for (const f of kaynaklar) {
  const icerik = fs.readFileSync(f, "utf8");
  for (const [re, ad] of FORBIDDEN) if (re.test(icerik)) fail(`${rel(f)}: ${ad}`);
  for (const m of icerik.matchAll(/target=["'{]+_blank/g)) {
    const pencere = icerik.slice(Math.max(0, m.index - 300), m.index + 300);
    if (!/noopener|noreferrer/.test(pencere)) fail(`${rel(f)}: target="_blank" bağlantısında rel="noopener noreferrer" yok`);
  }
}
if (hata === once) ok(`Kaynak taraması: ${kaynaklar.length} dosyada tehlikeli kod veya sır yok`);

// 2) Güvenlik başlıkları tanımlı
once = hata;
const baslikDosyasi = path.join(ROOT, HEADER_CONFIG);
if (!fs.existsSync(baslikDosyasi)) fail(`${HEADER_CONFIG} bulunamadı (güvenlik başlıkları nerede tanımlı?)`);
else {
  const cfg = fs.readFileSync(baslikDosyasi, "utf8");
  for (const h of REQUIRED_HEADERS) if (!cfg.includes(h)) fail(`${HEADER_CONFIG}: ${h} başlığı tanımlı değil`);
  if (/script-src[^;"`]*'unsafe-eval'/.test(cfg) && !/isDev|NODE_ENV|development/.test(cfg)) {
    fail(`${HEADER_CONFIG}: CSP 'unsafe-eval' içeriyor; yalnızca geliştirme ortamında olmalı`);
  }
  if (!/poweredByHeader:\s*false/.test(cfg)) fail(`${HEADER_CONFIG}: poweredByHeader: false değil`);
}
if (hata === once) ok(`Güvenlik başlıkları: ${REQUIRED_HEADERS.length} başlık tanımlı`);

// 3) Statik dosya referansları (sıfır 404)
once = hata;
const yollar = new Set();
for (const f of kaynaklar) for (const m of fs.readFileSync(f, "utf8").matchAll(ASSET_PATTERN)) yollar.add(m[1]);
for (const y of yollar) {
  const dosya = ASSET_DIRS.map((d) => path.join(ROOT, d, decodeURIComponent(y))).find((p) => fs.existsSync(p));
  if (!dosya) fail(`Eksik dosya: ${y}`);
  else if (fs.statSync(dosya).size < MIN_ASSET_BYTES) fail(`Bozuk/boş dosya: ${y}`);
}
if (hata === once) ok(`Statik dosyalar: koddaki ${yollar.size} yol diskte mevcut`);

// 4) Service worker güvenlik değişmezleri
if (SERVICE_WORKER) {
  once = hata;
  const swYolu = path.join(ROOT, SERVICE_WORKER);
  if (!fs.existsSync(swYolu)) fail(`${SERVICE_WORKER} bulunamadı`);
  else {
    const sw = fs.readFileSync(swYolu, "utf8");
    for (const [igne, neden] of SW_MUST_CONTAIN) if (!sw.includes(igne)) fail(`${SERVICE_WORKER}: ${neden} ('${igne}' yok)`);
  }
  if (hata === once) ok("Service worker: yalnızca aynı kökenli, başarılı yanıtlar önbelleğe alınıyor");
}

// 5) Admin'e özel server action'lar oturum kontrolüyle başlamalı
once = hata;
const actions = fs.readFileSync(path.join(ROOT, "src/lib/actions.ts"), "utf8").replace(/\r\n/g, "\n");
let korunan = 0;
for (const m of actions.matchAll(/export async function (\w+)\(([^)]*)\)[^{]*\{\n([^\n]*)/g)) {
  const [, ad, , ilkSatir] = m;
  const yazar = /^(create|update|delete|toggle)/.test(ad) || /Admin$/.test(ad);
  if (!yazar || PUBLIC_ACTIONS.includes(ad)) continue;
  if (!ilkSatir.includes("await requireAdmin()")) fail(`src/lib/actions.ts: ${ad} oturum kontrolü (requireAdmin) yapmıyor`);
  else korunan++;
}
if (hata === once) ok(`Server action'lar: ${korunan} admin işlemi oturum kontrolü yapıyor`);

// 6) Git: ortam dosyası depoda olmamalı; uzak adreste gömülü kimlik bilgisi uyarısı
try {
  const izlenen = execSync("git ls-files", { cwd: ROOT, encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).split("\n");
  const env = izlenen.filter((f) => /(^|\/)\.env(\.|$)/.test(f) && !/\.(example|sample|template)$/.test(f));
  if (env.length) fail(`Depoda ortam dosyası izleniyor: ${env.join(", ")}`);
  else ok("Git: ortam dosyası izlenmiyor");
  const uzak = execSync("git remote -v", { cwd: ROOT, encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] });
  if (/\/\/[^/\s@]+@/.test(uzak)) console.warn("⚠️  Git uzak adresinde gömülü kimlik bilgisi var; kimlik bilgisi yöneticisi (gh auth, Git Credential Manager) kullanın.");
} catch {
  // git yoksa (ör. bazı CI ortamları) bu denetim atlanır
}

if (hata) {
  console.error(`\n${hata} denetim başarısız. Derleme durduruldu.`);
  process.exit(1);
}
console.log("\nTüm denetimler geçti.");
