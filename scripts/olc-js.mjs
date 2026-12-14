// İlk yüklemede indirilen JavaScript: sayfa HTML'indeki <script src> dosyalarının toplamı.
// Kullanım: node scripts/olc-js.mjs https://site.com / /lab
// (Windows Git Bash'te "/" argümanı dosya yoluna çevrilir; başına MSYS_NO_PATHCONV=1 ekleyin.)
import zlib from "node:zlib";

const [base, ...yollar] = process.argv.slice(2);
if (!base) throw new Error("Kullanım: node olc-js.mjs <kök-adres> [yol ...]");
for (const yol of yollar.length ? yollar : ["/"]) {
  const url = new URL(yol, base);
  const html = await (await fetch(url)).text();
  const betikler = [...new Set([...html.matchAll(/<script\b[^>]*\bsrc="([^"]+)"/g)].map((m) => new URL(m[1].replaceAll("&amp;", "&"), url).href))];
  let acik = 0, gz = 0;
  for (const b of betikler) {
    const veri = Buffer.from(await (await fetch(b)).arrayBuffer());
    acik += veri.length;
    gz += zlib.gzipSync(veri, { level: 9 }).length;
  }
  console.log(`${url.pathname.padEnd(28)} ${String(betikler.length).padStart(3)} betik  ${(gz / 1024).toFixed(0).padStart(5)} KB gzip  ${(acik / 1024).toFixed(0).padStart(6)} KB açık`);
}
