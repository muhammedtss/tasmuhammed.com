# Web Projesi Güvenlik ve Optimizasyon Yönergesi

> Kaynak: **Acil Protokol** (www.112acilsaglik.com). Buradaki her ayar o projede uygulandı, ölçüldü ve canlıda doğrulandı.
> Bu dosya başka bir web projesinde **Claude'a verilmek üzere** yazıldı: Claude bu yönergeyi okuyup fazları sırayla uygular.

---

## Nasıl kullanılır

1. Bu dosyayı hedef projeye kopyala, ör. `docs/guvenlik-ve-optimizasyon-yonergesi.md`.
2. Claude'a şunu yaz:
   > `docs/guvenlik-ve-optimizasyon-yonergesi.md` yönergesini bu projeye uygula. Önce Faz 0'ı yapıp raporla, sonra onayımı bekle.
3. Yönergenin kalıcı olarak geçerli olmasını istersen projenin `CLAUDE.md` dosyasına şu satırı ekle:
   > Güvenlik ve performans işlerinde `docs/guvenlik-ve-optimizasyon-yonergesi.md` esastır.

Yönerge Next.js (App Router) üzerinde denendi. Vite/React, Nuxt, Astro, düz HTML ya da PHP gibi başka bir yığında ilkeler aynıdır. Yapılandırma karşılıkları Ek B'de.

---

## 1. Çalışma kuralları (Claude için)

| Kural | Ayrıntı |
|---|---|
| **Önce ölç, sonra değiştir** | Her fazdan önce ve sonra aynı yöntemle ölç, sonucu tabloyla raporla. Ölçmediğin iyileştirmeyi iddia etme. |
| **Her faz ayrı commit** | Her faz kendi commit'inde biter. **Push etmeden önce kullanıcıdan açık onay al.** |
| **Davranış ve içerik korunur** | Optimizasyon görünümü ve işlevi değiştirmez. Alan içeriğine (tıbbi, hukuki, fiyat, resmi metin) kullanıcı onayı olmadan dokunulmaz. |
| **Uydurma bilgi yok** | Bilinmeyen e-posta, sürüm, sorumlu kişi ya da kaynak bilgisini uydurma. Alanı boş bırak, sitede gösterme ve kullanıcıdan iste. `security.txt` gerçek bir iletişim adresi olmadan yayınlanmaz. |
| **Gizlilik metni ile kod aynı şeyi söyler** | Sitede "analitik yok, çerez yok" yazıyorsa izleme betiği eklenmez. Kullanıcı istese bile önce çelişkiyi söyle. Kaynak projede Vercel Analytics kuruldu, gizlilik taahhüdüyle çeliştiği için geri alındı. |
| **Yeni bağımlılık ve harici servis onayla eklenir** | Önce bağımlılıksız çözümü değerlendir. Kaynak projede test altyapısı ve Excel üretici paketsiz yazıldı. |
| **Doğrulama üretim derlemesinde yapılır** | Geliştirme sunucusunun CSP'si ve önbelleği farklıdır. `build` + `start` ile dene, telefon genişliğinde (375 px) de bak. |
| **Sırlar yazdırılmaz** | Komut çıktısında token görünebilecekse maskele (Ek A.5). |

---

## 2. Faz 0 — Keşif ve başlangıç ölçümü (kod değiştirilmez)

Aşağıdakileri topla, tabloya dök ve `docs/` altına bir plan dosyası olarak yaz.

| Ölçüm | Nasıl |
|---|---|
| Yığın, barındırma, derleme komutu | `package.json`, yapılandırma dosyaları, README |
| Canlı güvenlik başlıkları | `curl -sI https://site/` |
| İlk yüklemedeki JavaScript (gzip / açık) | Ek A.1 `olc-js.mjs`: ana sayfa ve 2–3 tipik sayfa |
| Görsel ve dosya ağırlığı | Statik klasörün toplam boyutu ve en büyük 20 dosya |
| Üçüncü taraf istekler | Tarayıcının ağ sekmesinde farklı kökene giden her istek (font, analitik, CDN, gömülü içerik) |
| Tehlikeli kod | `dangerouslySetInnerHTML`, `innerHTML =`, `eval(`, `new Function(`, `document.write` araması |
| Sır sızıntısı | Kaynakta API anahtarı ya da token deseni; `.env` dosyası git'te mi; `git remote -v` adresinde gömülü token var mı |
| Bağımlılık açıkları | `npm audit --omit=dev`, kullanılmayan paketler |
| Test ve build kapısı | Test var mı, build öncesinde çalışıyor mu |
| Kurumsal sayfalar | Gizlilik/KVKK, hakkında, erişilebilirlik, sorumluluk reddi var mı |
| Lighthouse | Ölçülebiliyorsa al; kota ya da erişim yoksa "ölçülemedi" yaz |

Plan dosyasında bulgular, fazlar, her fazın beklenen kazancı ve **kullanıcıdan gereken bilgiler** yer alır. Kullanıcı onaylamadan Faz 1'e geçme.

---

## 3. Faz 1 — HTTP güvenlik başlıkları

### 3.1 Hedef başlıklar

| Başlık | Değer | Neden |
|---|---|---|
| `Content-Security-Policy` | Bkz. 3.2 | XSS ve veri sızdırmaya karşı ana savunma: sayfa yalnızca izin verilen kaynaklardan içerik yükler |
| `Strict-Transport-Security` | `max-age=31536000; includeSubDomains` | Tarayıcı siteye yalnızca HTTPS ile bağlanır |
| `X-Content-Type-Options` | `nosniff` | Tarayıcı dosya türünü tahmin etmez |
| `X-Frame-Options` | `SAMEORIGIN` | Tıklama tuzağına (clickjacking) karşı; eski tarayıcılar için `frame-ancestors`'a ek |
| `Referrer-Policy` | `strict-origin-when-cross-origin` | Dış sitelere tam adres gitmez |
| `Permissions-Policy` | `camera=(), microphone=(), geolocation=(), browsing-topics=(), payment=(), usb=()` | Kullanılmayan cihaz yetenekleri kapanır. Site birini kullanıyorsa `geolocation=(self)` gibi aç. |
| `Cross-Origin-Opener-Policy` | `same-origin` | Başka sekmeler pencere nesnesine erişemez |

Ek ayarlar:
- Sunucu imzası kapatılır: Next.js'te `poweredByHeader: false`, Nginx'te `server_tokens off`.
- Kaynak haritaları üretimde yayınlanmaz (`productionBrowserSourceMaps: false`).
- Service worker dosyası `Cache-Control: no-cache, no-store, must-revalidate` ile sunulur ve kendine özel dar bir CSP alır (`default-src 'self'; script-src 'self'`). Aksi halde yeni sürümler geç algılanır.
- HSTS'ye `preload` eklemeden önce tüm alt alan adlarının HTTPS olduğundan emin ol. Preload listesinden çıkmak aylar sürer.

### 3.2 CSP nasıl kurulur

1. `default-src 'self'` ile başla. Her yönergeyi **gerçekten gereken** kökenle aç. Joker (`https:`, `*`) kullanma.
2. Geliştirme ile üretimi ayır. `'unsafe-eval'` ve `ws:`/`wss:` yalnızca geliştirmede gerekir (HMR); üretime girmez.
3. Next.js App Router sayfa verisini satır içi betiklerle basar, bu yüzden `script-src 'self' 'unsafe-inline'` gerekir. Nonce tabanlı CSP mümkündür ama her sayfayı dinamik işlemeye zorlar; statik üretim ve CDN önbelleği kaybolur. Statik bir sitede `'unsafe-inline'` ile birlikte diğer sıkı yönergeler ve `dangerouslySetInnerHTML` yasağı (Faz 3) kabul edilebilir bir dengedir. Satır içi betik basmayan bir yığında `'unsafe-inline'` kullanma.
4. Fontları kendi sunucundan ver (Next.js'te `next/font`). Böylece `font-src 'self'` yeter ve Google Fonts isteği kalmaz.
5. Gömülü içerik (video, harita) için yalnızca o kökeni `frame-src`'ye ekle; varsa gizlilik modlu adresi kullan (`https://www.youtube-nocookie.com`).
6. `img-src` için genellikle `data:` ve `blob:` gerekir (satır içi SVG/ikonlar, istemcide üretilen görseller).
7. `object-src 'none'`, `base-uri 'self'`, `form-action 'self'`, `frame-ancestors 'self'` her zaman eklenir.
8. Son adımda üretim derlemesinde her özelliği tek tek gez (arama, modal, harita, video, dosya indirme, PWA) ve konsolda CSP ihlali kalmadığını doğrula.

Kaynak projenin üretimdeki CSP'si:

```
default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline';
img-src 'self' data: blob:; font-src 'self' data:; connect-src 'self';
frame-src https://www.youtube-nocookie.com; worker-src 'self'; manifest-src 'self';
object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'self';
```

Hazır yapılandırma örnekleri: Ek B.1 (Next.js), B.2 (Nginx), B.3 (Vercel/Netlify statik site).

### 3.3 Doğrulama

- `curl -sI https://önizleme-adresi/` çıktısında her başlığın olduğunu gör.
- Harici tarayıcılar (securityheaders.com, Mozilla Observatory) adresi üçüncü tarafa gönderir. Kullanmadan önce kullanıcıya sor.
- Başlıkların yapılandırmada durduğu, Faz 3'teki build kapısına bağlanır.

---

## 4. Faz 2 — Uygulama kodunda güvenlik ve gizlilik

- **HTML enjeksiyonu:** `dangerouslySetInnerHTML`, `innerHTML =`, `eval`, `new Function` yasaktır ve build'de taranır. Zengin metin gerekiyorsa içeriği yapısal tut (JSON → bileşen).
- **Dış bağlantılar:** `target="_blank"` her zaman `rel="noopener noreferrer"` ile birlikte kullanılır.
- **Kullanıcı girdisi:**
  - Sayısal alanlarda yalnızca `type="number"` yetmez; eksi, ondalık ve `e` girilebilir. `type="text" inputMode="numeric"` kullan, girdiyi temizle (yalnızca rakam), sınır koy.
  - Türkçe ondalık virgülünü kabul et.
  - NaN, Infinity ve eksi değerlerin hesaba sızmadığını test et. Örnek girdi listesi: `"10,5" "0" "-15" "9999" "abc" "" "10..5" "Infinity"`.
- **Hata ekranı:** Kullanıcıya ham hata mesajı ya da yığın izi gösterme. Genel bir metin ve "Yeniden dene" yeter.
- **Veri cihazda kalır:**
  - Hesaplamalar ve dosya üretimi (Excel, PDF) istemcide yapılır; sunucuya kişisel veri gitmez.
  - Tarayıcı depolaması yalnızca kişisel olmayan tercihler (tema vb.) için kullanılır. Her erişim `try/catch` içinde olur, çünkü gizli sekmede hata verebilir.
- **Üçüncü taraf gömüler** ("cephe" deseni): iframe kullanıcı dokunana kadar yüklenmez. Küçük resimler de dış kökenden çekilmez; böylece CSP `img-src 'self'` korunur.
- **Analitik ve izleme:** Gizlilik metniyle çelişiyorsa istemci tarafı analitik ya da izleme eklenmez. İstatistik gerekiyorsa kod eklemeden barındırıcının sunucu tarafı istatistikleri önerilir.
- **Sırlar:**
  - İstemciye giden ortam değişkenlerinde (`NEXT_PUBLIC_*`, `VITE_*`) sır olmaz.
  - `.env*` dosyaları `.gitignore`'dadır.
  - Git uzak adresine token gömülmez; kimlik bilgisi yöneticisi ya da `gh auth` kullanılır. Kaynak projede gömülü token'ın süresi dolunca push kırıldı; sorun `gh auth git-credential` ile çözüldü.
- **Bağımlılıklar:**
  - Paket sayısını az tut ve düzenli olarak `npm audit` çalıştır.
  - Sorunlu geçişli bağımlılığı `overrides` ile güncel sürüme sabitle (kaynak projede `serialize-javascript`).
  - Kullanılmayan paketleri ve kalıntılarını sil (kaynak projede eski bir PWA eklentisi ve iki yardımcı kütüphane).
- **`/.well-known/security.txt`** (RFC 9116: `Contact`, `Expires`) yalnızca gerçek bir iletişim adresiyle yayınlanır.

---

## 5. Faz 3 — Build kapısı: denetimler ve testler

Amaç: bir kural bozulursa derleme ve otomatik yayın dursun.

```json
"scripts": {
  "prebuild": "node scripts/verify-integrity.mjs && npm test",
  "build": "next build",
  "test": "node --experimental-strip-types --disable-warning=ExperimentalWarning --disable-warning=MODULE_TYPELESS_PACKAGE_JSON --import ./tests/loader/register.mjs --test \"tests/*.test.ts\""
}
```

Vercel ve Netlify `npm run build` çağırır; `prebuild` kırılırsa yayın yapılmaz.

**`scripts/verify-integrity.mjs`** (Ek A.2) şunları denetler:
1. `src/` içinde yasak desen yok: HTML enjeksiyonu, `eval`, API anahtarı ya da token desenleri.
2. `target="_blank"` bağlantılarında `rel="noopener"` var.
3. Güvenlik başlıkları yapılandırmada tanımlı; `'unsafe-eval'` yalnızca geliştirmede.
4. Kodda adı geçen her statik dosya diskte var ve boş değil (sıfır 404).
5. Service worker yalnızca aynı kökenli ve başarılı yanıtları önbelleğe alıyor.
6. Git'te `.env` dosyası izlenmiyor; uzak adreste gömülü kimlik bilgisi varsa uyarı veriliyor.

Projeye özgü denetimleri (veri tutarlılığı, kimlik tekilliği, iç bağlantılar) aynı dosyaya ekle.

**Testler** bağımlılıksız yazılır: Node'un yerleşik test koşucusu ve TypeScript tip silme kullanılır (Node ≥ 22.6). Altyapı Ek A.3'te.
- Önce saf mantığı (hesaplama, biçimlendirme, dosya üretimi) bileşenden `lib/` klasörüne taşı, sonra test et. Taşırken davranışı değiştirme.
- Öncelik sırası:
  1. Kullanıcıya yanlış sonuç verebilecek her hesap; kaynak belgedeki örneklerle test edilir.
  2. Veri bütünlüğü: her iç bağlantı var olan bir sayfaya gider. Kaynak projede bu testler 7 kırık yönlendirme buldu.
  3. Üretilen dosyaların geçerliliği.
- Üretilen dosyaları (xlsx, pdf, zip) **gerçek uygulamada da açarak** doğrula; XML'in iyi biçimli olması yetmez. Kaynak projede yanlış bir ad alanı yüzünden Excel dosyayı hiç açmadı, Python'un ZIP ve XML denetimleri bunu yakalamadı.

---

## 6. Faz 4 — Performans

Her adımdan önce ve sonra `olc-js.mjs` (Ek A.1) ile ölç.

### 6.1 Görseller
- PNG/JPEG dosyaları `sharp` ile WebP'ye (ya da AVIF'e) çevrilir (Ek A.4).
- Genişliği kullanıma göre seç: yakınlaştırılarak okunan şemalarda ~2600 px, kart görsellerinde 800–1200 px; kalite 80–85.
- Önce birkaç örnekte dönüştürüp yakınlaştırarak karşılaştır ve kullanıcıya göster. Onay gelince toplu dönüştür. Orijinaller git geçmişinde kalır.
- Kaynak projede 133 akış şeması 92,5 MB'tan 11,8 MB'a indi (−%87); yazılar 4× yakınlaştırmada okunur kaldı.

### 6.2 JavaScript
- **Büyük ve seyrek kullanılan veri ilk yüklemeden çıkarılır** (arama dizini, büyük JSON):
  - Veriyi `import()` ile, kullanıcı aramayı açınca ya da düğmeye yaklaşınca (hover, focus, pointerdown) yükle.
  - Küçük meta veriyi (grup adları, renkler) ayrı bir dosyada tut ki ilk yükleme büyük dosyayı çekmesin.
- **Animasyon kütüphanesi:** framer-motion'da `LazyMotion` + `m` + `strict` kullan, özellik paketini `import()` ile yükle ve `MotionConfig reducedMotion="user"` ekle. Basit geçişleri CSS'e taşı.
- **Sunucudan gelen içerik giriş animasyonuyla gizlenmez** (`opacity: 0` ile başlayan liste animasyonları). Aksi halde JS yüklenene kadar sayfa boş görünür.
- Kullanılmayan bileşenleri ve paketleri sil.
- Kaynak projede ana sayfanın ilk yüklemedeki JS'i 278 KB'tan 206 KB'a indi (gzip, −%26).

### 6.3 İşleme ve önbellek
- Mümkün olan her sayfa derleme sırasında statik üretilir (Next.js'te `generateStaticParams`).
- Dinamik rota parametreleri **tek bir dosyada** tutulur; sayfalar, site haritası ve service worker aynı listeyi kullanır. Böylece yeni bir rota hiçbirinden eksik kalmaz.
- Fontlar kendi sunucundan, `display: swap` ile ve yalnızca gereken alt kümeyle sunulur.
- Kayıtlı tema, ilk boyamadan önce küçük bir harici dosyayla uygulanır (`<script src="/theme-init.js">`, eşzamanlı). Betik satır içi olmadığı için CSP `'self'` ile uyumludur; açık temada koyu yanıp sönme olmaz.
- Hash'li statik dosyalar `Cache-Control: public, max-age=31536000, immutable` ile sunulur. Next.js ve Vercel bunu kendisi yapar; diğer sunucularda elle ayarla.

### 6.4 CSS ve hareket bütçesi
- `transition: all` kullanılmaz; geçecek özellikler tek tek yazılır.
- Etkileşim geçişleri en fazla 200 ms sürer.
- `prefers-reduced-motion: reduce` açıkken transform animasyonları kapanır.
- Dokunma hedefleri en az 44×44 px'tir.

---

## 7. Faz 5 — Çevrimdışı çalışma / PWA (yalnızca gerekiyorsa)

Bu faz, internetin olmayabileceği yerlerde kullanılan uygulamalar içindir. Gerekmiyorsa atla: yarım kalmış bir service worker, hiç olmamasından kötüdür.

**Mimari:**
- **Derlemede üretilen manifest uç noktası** (`/sw-manifest`, statik). İçeriği:
  - sayfa listesi (dinamik rotalar 6.3'teki tek listeden genişletilir),
  - statik dosyaların boyutu ve içerik hash'i (yalnızca değişen dosya yeniden iner),
  - derlemenin **tüm** `/_next/static` dosyaları (sonradan yüklenen parçalar dahil; yoksa arama gibi tembel yüklenen özellikler çevrimdışında çalışmaz),
  - derlemeye özgü sürüm.
- **Önbellekler sürümlü ve ayrı:** sayfalar (sürüm başına), hash'li statikler, statik dosyalar, meta veri. Eski sürümler senkron tamamlanınca silinir.
- **Stratejiler:**
  - Navigasyon: önce ağ (4 sn zaman aşımı), olmazsa önbellek, o da yoksa `/offline` sayfasına yönlendirme.
  - Hash'li statikler: önce önbellek.
  - Next.js RSC istekleri: ağ; başarısız olursa 503 dönülür ve Next tam sayfa yüklemesine düşer.
- **Güvenlik değişmezleri** (build kapısı denetler):
  - yalnızca GET istekleri,
  - yalnızca aynı köken,
  - yalnızca `res.ok && res.type === 'basic'` olan yanıtlar,
  - sayfa önbelleğine yalnızca HTML,
  - Range istekleri, service worker'ın kendisi ve manifest uç noktası SW'den geçmez.

**Tuzaklar:**
- Önbellekteki HTML'i farklı bir URL'de sunma; React hidrasyon hatası (#418) verir. Bunun yerine `/offline?from=…` adresine yönlendir.
- `activate` içinde uzun senkronu bekleme; o sürede tüm fetch istekleri bekler.
- `navigator.onLine`'a güvenme; internetsiz Wi-Fi'yi yakalayamaz. Service worker'ın gördüğü ağ hatalarını istemciye bildir.
- Safari'de yönlendirilmiş yanıt navigasyonda dönülemez; temiz bir kopya oluştur.
- Tek bir dosyanın hatası senkronu durdurmasın; eşzamanlı istekleri sınırla (~6).

**Kayıt:**
- `register(url, { updateViaCache: 'none' })` kullan.
- Geliştirmede SW'yi kapat ve önceden kalan SW'leri kaldır.
- `navigator.storage.persist()` ile kalıcı depolama iste.
- Büyük içerikleri, kullanıcının isterse indirdiği **isteğe bağlı paket** yap.

**iOS sınırları:**
- Yalnızca ana ekrana eklenmiş uygulama güvenilirdir; Safari sekmesinin depolaması ayrıdır.
- 7 gün kullanılmayan sitenin verisi silinebilir.
- Arka planda güncelleme yoktur. Kullanıcıya "güncelleme için uygulamayı bir kez internetteyken açın" bilgisi verilmeli.

**Doğrulama:**
- DevTools → Application bölümünde Service Workers ve Cache Storage'ı incele.
- Offline ya da uçak modunda her sayfa tipini aç.
- "Önbellekteki dosya sayısı / beklenen sayı" karşılaştırmasını raporla.

**Referans uygulama:** kaynak projede `public/sw.js` ve `src/app/sw-manifest/route.ts` (depoya erişimin varsa).

---

## 8. Faz 6 — Keşfedilebilirlik ve kurumsal katman

- Site adresi tek bir ortam değişkeninden okunur (ör. `NEXT_PUBLIC_SITE_URL`). `metadataBase`, canonical, site haritası ve Open Graph oradan beslenir.
- `robots` dosyasında iç uç noktalar (`/offline`, `/sw-manifest`) taramaya kapatılır. Site haritası 6.3'teki tek rota listesinden üretilir.
- Web manifest'inde maskelenebilir (maskable) ikonlar ve kısayollar bulunur.
- Kamu ya da kurum sitesinde şu sayfalar olmalı:
  - Hakkında ve kaynaklar,
  - gizlilik/KVKK (neyin işlenmediği, cihazda ne saklandığı),
  - erişilebilirlik beyanı (hedef WCAG 2.1 AA, bilinen sınırlar),
  - sorumluluk reddi,
  - içerik değişiklik günlüğü.
- Kurum bilgileri tek bir dosyada tutulur; değeri `null` olan alan sitede gösterilmez.

---

## 9. Doğrulama protokolü (her fazın sonunda)

1. `npm run build` denetimler ve testlerle birlikte geçer.
2. `npm start` ile üretim sunucusunu aç; masaüstünde ve 375 px mobil genişlikte dene.
3. Konsolda hata ve CSP ihlali olmadığını, her özelliği tek tek gezerek doğrula.
4. `curl -sI` ile başlıkları kontrol et.
5. `olc-js.mjs` ile önce/sonra ölçümünü al.
6. PWA varsa çevrimdışı senaryoyu dene.
7. Yayından sonra canlı adreste kısa bir kontrol yap: yeni öğe sayfa metninde görünüyor mu, başlıklar yerinde mi.
8. Raporu yaz: önce/sonra tablosu ve doğrulanamayanların açık listesi ("gerçek iPhone'da denenmedi" gibi).

---

## 10. Kaçınılacaklar (kaynak projede yaşanan hatalardan)

| Hata | Sonucu | Doğrusu |
|---|---|---|
| Üretim CSP'sinde `'unsafe-eval'` | Gereksiz saldırı yüzeyi | Yalnızca geliştirmede |
| Gizlilik metniyle çelişen analitik | Güven ve KVKK sorunu | Ekleme; gerekiyorsa önce metni değiştirme kararını kullanıcı versin |
| İçeriği giriş animasyonuyla gizlemek | JS gelene kadar boş sayfa | Sunucu içeriği görünür gelir |
| SW'de hatalı ya da opak yanıtı önbelleğe almak | Bozuk sayfa kalıcılaşır | `res.ok && res.type === 'basic'` |
| Tembel yüklenen parçaları SW listesine koymamak | Çevrimdışında arama vb. çalışmaz | Derlemenin tüm statiklerini listele |
| Git adresine gömülü token | Sızıntı riski; süresi dolunca push kırılır | Kimlik bilgisi yöneticisi |
| Üretilen dosyayı yalnızca ayrıştırıcıyla doğrulamak | Gerçek uygulama dosyayı açmaz | Gerçek uygulamada aç |
| Uydurma iletişim bilgisi | Yanlış resmi bilgi yayınlanır | Alanı gizle, kullanıcıdan iste |
| Sayısal girdide yalnızca `type="number"` | Eksi, ondalık ve `e` girilir | Metin alanı + temizleme + sınır |
| İç içe Nginx `location` bloğunda tek bir `add_header` | Üst bloktaki güvenlik başlıkları o yolda kaybolur | Tüm başlıkları ortak dosyaya koyup her blokta `include` et |

---

## 11. Rapor şablonu

Her fazın sonunda kullanıcıya şu biçimde raporla:

```markdown
## Faz N — <ad>

| Ölçüm | Önce | Sonra | Fark |
|---|---|---|---|
| Ana sayfa ilk yükleme JS (gzip) | … KB | … KB | −%… |

Yapılanlar:
- …

Doğrulama: <hangi komut, hangi sayfa, hangi cihaz genişliği>
Doğrulanamayanlar: <varsa, nedeniyle>
Kullanıcıdan beklenenler: <iletişim e-postası, onay vb.>
Commit: <kısa hash> — push için onayını bekliyorum.
```

---

## Ek A — Betikler

Bu betikler kaynak projede denendi; Node ≥ 22.6 ister ve paket gerektirmez (A.4 hariç).

### A.1 `scripts/olc-js.mjs` — ilk yüklemedeki JavaScript

```js
// İlk yüklemede indirilen JavaScript: sayfa HTML'indeki <script src> dosyalarının toplamı.
// Kullanım: node scripts/olc-js.mjs https://site.com / /iletisim
// (Windows Git Bash'te "/" argümanı dosya yoluna çevrilir; başına MSYS_NO_PATHCONV=1 ekleyin.)
import zlib from "node:zlib";

const [base, ...yollar] = process.argv.slice(2);
if (!base) throw new Error("Kullanım: node olc-js.mjs <kök-adres> [yol ...]");
for (const yol of yollar.length ? yollar : ["/"]) {
  const url = new URL(yol, base);
  const html = await (await fetch(url)).text();
  const betikler = [...new Set([...html.matchAll(/<script\b[^>]*\bsrc="([^"]+)"/g)].map(m => new URL(m[1].replaceAll("&amp;", "&"), url).href))];
  let acik = 0, gz = 0;
  for (const b of betikler) {
    const veri = Buffer.from(await (await fetch(b)).arrayBuffer());
    acik += veri.length;
    gz += zlib.gzipSync(veri, { level: 9 }).length;
  }
  console.log(`${url.pathname.padEnd(28)} ${String(betikler.length).padStart(3)} betik  ${(gz / 1024).toFixed(0).padStart(5)} KB gzip  ${(acik / 1024).toFixed(0).padStart(6)} KB açık`);
}
```

### A.2 `scripts/verify-integrity.mjs` — build öncesi denetim

Projeye göre yalnızca **AYARLAR** bölümünü düzenle.

```js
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
const SRC_EXTS = [".ts", ".tsx", ".js", ".jsx", ".mjs", ".vue", ".svelte", ".astro"];
/** Kök-göreli dosyaların aranacağı klasörler (Next.js'te src/app/favicon.ico da kökten sunulur) */
const ASSET_DIRS = ["public", "src/app"];
/** Güvenlik başlıklarının tanımlandığı dosya: next.config.ts, vercel.json, netlify.toml, _headers, nginx.conf… */
const HEADER_CONFIG = "next.config.ts";
const REQUIRED_HEADERS = [
  "Content-Security-Policy",
  "Strict-Transport-Security",
  "X-Content-Type-Options",
  "Referrer-Policy",
  "Permissions-Policy",
];
/** Service worker yoksa null */
const SERVICE_WORKER = "public/sw.js";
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
/** Kodda geçen kök-göreli statik dosya yolları ("/img/x.webp") diskte bulunmalı */
const ASSET_PATTERN = /["'`](\/[\w\-./%]+\.(?:webp|avif|png|jpe?g|svg|gif|ico|pdf|mp4|webm|woff2?))["'`]/g;
const MIN_ASSET_BYTES = 100;

/* ── Denetim ── */
let hata = 0;
const fail = (msg) => { console.error(`❌ ${msg}`); hata++; };
const ok = (msg) => console.log(`✅ ${msg}`);
const rel = (f) => path.relative(ROOT, f).split(path.sep).join("/");

function walk(dir) {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap(e => {
    if (e.name === "node_modules" || e.name.startsWith(".")) return [];
    const full = path.join(dir, e.name);
    return e.isDirectory() ? walk(full) : [full];
  });
}

const kaynaklar = SRC_DIRS.flatMap(d => walk(path.join(ROOT, d))).filter(f => SRC_EXTS.some(x => f.endsWith(x)));
let once = hata;

// 1) Tehlikeli kod ve sır desenleri
for (const f of kaynaklar) {
  const icerik = fs.readFileSync(f, "utf8");
  for (const [re, ad] of FORBIDDEN) if (re.test(icerik)) fail(`${rel(f)}: ${ad}`);
  // target="_blank" bağlantılarında rel="noopener" olmalı (aynı etiketin yakınında aranır)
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
}
if (hata === once) ok(`Güvenlik başlıkları: ${REQUIRED_HEADERS.length} başlık tanımlı`);

// 3) Statik dosya referansları (sıfır 404)
once = hata;
const yollar = new Set();
for (const f of kaynaklar) for (const m of fs.readFileSync(f, "utf8").matchAll(ASSET_PATTERN)) yollar.add(m[1]);
for (const y of yollar) {
  const dosya = ASSET_DIRS.map(d => path.join(ROOT, d, decodeURIComponent(y))).find(p => fs.existsSync(p));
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

// 5) Git: ortam dosyası depoda olmamalı; uzak adreste gömülü kimlik bilgisi uyarısı
try {
  const izlenen = execSync("git ls-files", { cwd: ROOT, encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).split("\n");
  const env = izlenen.filter(f => /(^|\/)\.env(\.|$)/.test(f) && !/\.(example|sample|template)$/.test(f));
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
```

### A.3 Bağımlılıksız test altyapısı

`tests/loader/register.mjs`:

```js
import { register } from "node:module";

register("./hooks.mjs", import.meta.url);
```

`tests/loader/hooks.mjs`: `@/` takma adını, uzantısız importları ve JSON içe aktarmayı çözer.

```js
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const SRC = path.resolve(fileURLToPath(new URL("../../src/", import.meta.url)));
const EXTS = ["", ".ts", ".tsx", ".js", ".mjs", "/index.ts"];

function tryFile(base) {
  for (const ext of EXTS) {
    const f = base + ext;
    if (fs.existsSync(f) && fs.statSync(f).isFile()) return f;
  }
  return null;
}

export async function resolve(specifier, context, next) {
  let base = null;
  if (specifier.startsWith("@/")) base = path.join(SRC, specifier.slice(2));
  else if ((specifier.startsWith("./") || specifier.startsWith("../")) && context.parentURL?.startsWith("file:")) {
    base = path.resolve(path.dirname(fileURLToPath(context.parentURL)), specifier);
  }
  if (base) {
    const f = tryFile(base);
    if (f) return { url: pathToFileURL(f).href, shortCircuit: true };
  }
  return next(specifier, context);
}

export async function load(url, context, next) {
  if (url.endsWith(".json")) {
    const source = `export default ${fs.readFileSync(fileURLToPath(url), "utf8")};`;
    return { format: "module", source, shortCircuit: true };
  }
  return next(url, context);
}
```

Örnek test (`tests/ornek.test.ts`):

```ts
import { test } from "node:test";
import assert from "node:assert/strict";
import { eksikMiktar } from "@/lib/envanter";

test("eksik miktar: girilmeyen adet 0 sayılır, eksi değer çıkmaz", () => {
  assert.equal(eksikMiktar("20", ""), 20);
  assert.equal(eksikMiktar("20", "25"), 0);
});
```

Kısıt: tip silme yalnızca tipleri kaldırır. Test edilen dosyalarda `enum`, `namespace` ve yapıcıda parametre özelliği (`constructor(private x)`) kullanılamaz.

### A.4 `scripts/optimize-images.mjs` — WebP dönüştürme

Kurulum: `npm i -D sharp`

```js
/* PNG/JPEG görselleri WebP'ye çevirir; çevrilen orijinali siler (orijinaller git geçmişinde kalır).
   Kullanım: node scripts/optimize-images.mjs public/gorseller [--genislik 2600] [--kalite 85] [--sil-yok]
   Önce birkaç dosyada deneyip yakınlaştırarak okunurluğu kontrol edin; sonra koddaki uzantıları güncelleyin. */
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const ayar = { genislik: 2600, kalite: 85, sil: true };
const klasorler = [];
const args = process.argv.slice(2);
for (let i = 0; i < args.length; i++) {
  if (args[i] === "--genislik") ayar.genislik = Number(args[++i]);
  else if (args[i] === "--kalite") ayar.kalite = Number(args[++i]);
  else if (args[i] === "--sil-yok") ayar.sil = false;
  else klasorler.push(args[i]);
}
if (!klasorler.length) throw new Error("Kullanım: node scripts/optimize-images.mjs <klasör> [--genislik 2600] [--kalite 85] [--sil-yok]");

const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap(e => (e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]));

let once = 0, sonra = 0, n = 0;
for (const klasor of klasorler) {
  for (const src of walk(klasor).filter(f => /\.(png|jpe?g)$/i.test(f))) {
    const out = src.replace(/\.(png|jpe?g)$/i, ".webp");
    once += fs.statSync(src).size;
    await sharp(src).resize({ width: ayar.genislik, withoutEnlargement: true }).webp({ quality: ayar.kalite, effort: 6 }).toFile(out);
    sonra += fs.statSync(out).size;
    if (ayar.sil) fs.unlinkSync(src);
    n++;
  }
}
console.log(`${n} görsel: ${(once / 1e6).toFixed(1)} MB → ${(sonra / 1e6).toFixed(1)} MB (−%${n ? Math.round(100 - (sonra * 100) / once) : 0})`);
```

### A.5 Git çıktısında token maskeleme

```bash
git push origin main 2>&1 | sed 's/ghp_[A-Za-z0-9]*/***/g; s/github_pat_[A-Za-z0-9_]*/***/g; s#//[^@/]*@#//***@#g'
```

---

## Ek B — Başlık yapılandırma örnekleri

CSP'yi kendi projenin gerçek ihtiyacına göre daralt ya da genişlet (3.2).

### B.1 Next.js — `next.config.ts`

```ts
import type { NextConfig } from "next";

// Geliştirme sunucusu (HMR) eval ve websocket kullanır; üretim derlemesi kullanmaz.
const isDev = process.env.NODE_ENV !== "production";

const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self' data:",
  `connect-src 'self'${isDev ? " ws: wss:" : ""}`,
  // Gömülü içerik yoksa bu satırı silin (default-src 'self' geçerli olur)
  "frame-src https://www.youtube-nocookie.com",
  "worker-src 'self'",
  "manifest-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'self'",
].join("; ") + ";";

const securityHeaders = [
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Strict-Transport-Security", value: "max-age=31536000; includeSubDomains" },
  { key: "Content-Security-Policy", value: csp },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), browsing-topics=(), payment=(), usb=()" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  productionBrowserSourceMaps: false,
  async headers() {
    return [
      { source: "/(.*)", headers: securityHeaders },
      {
        // Service worker her zaman güncel gelmeli; aksi halde yeni sürümler geç algılanır.
        source: "/sw.js",
        headers: [
          { key: "Content-Type", value: "application/javascript; charset=utf-8" },
          { key: "Cache-Control", value: "no-cache, no-store, must-revalidate" },
          { key: "Content-Security-Policy", value: "default-src 'self'; script-src 'self'" },
        ],
      },
    ];
  },
};

export default nextConfig;
```

### B.2 Nginx

Başlıkları ortak bir dosyaya koy ve her `server` ile `location` bloğunda `include` et. Nginx'te bir blok kendi `add_header` satırını tanımlarsa üst bloktakileri **devralmaz**.

`/etc/nginx/snippets/guvenlik-basliklari.conf`:

```nginx
add_header Content-Security-Policy "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self' data:; connect-src 'self'; worker-src 'self'; manifest-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'self'" always;
add_header Strict-Transport-Security "max-age=31536000; includeSubDomains" always;
add_header X-Content-Type-Options "nosniff" always;
add_header X-Frame-Options "SAMEORIGIN" always;
add_header Referrer-Policy "strict-origin-when-cross-origin" always;
add_header Permissions-Policy "camera=(), microphone=(), geolocation=(), browsing-topics=(), payment=(), usb=()" always;
add_header Cross-Origin-Opener-Policy "same-origin" always;
```

```nginx
server {
    server_tokens off;
    include snippets/guvenlik-basliklari.conf;

    location = /sw.js {
        include snippets/guvenlik-basliklari.conf;
        add_header Cache-Control "no-cache, no-store, must-revalidate" always;
    }

    # Hash'li dosyalar (adında içerik hash'i olan derleme çıktıları)
    location /assets/ {
        include snippets/guvenlik-basliklari.conf;
        add_header Cache-Control "public, max-age=31536000, immutable" always;
    }
}
```

### B.3 Statik site barındırma

`vercel.json` (Next.js dışı projeler):

```json
{
  "headers": [
    {
      "source": "/(.*)",
      "headers": [
        { "key": "Content-Security-Policy", "value": "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self'; connect-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'self'" },
        { "key": "Strict-Transport-Security", "value": "max-age=31536000; includeSubDomains" },
        { "key": "X-Content-Type-Options", "value": "nosniff" },
        { "key": "X-Frame-Options", "value": "SAMEORIGIN" },
        { "key": "Referrer-Policy", "value": "strict-origin-when-cross-origin" },
        { "key": "Permissions-Policy", "value": "camera=(), microphone=(), geolocation=(), browsing-topics=(), payment=(), usb=()" },
        { "key": "Cross-Origin-Opener-Policy", "value": "same-origin" }
      ]
    }
  ]
}
```

Netlify `public/_headers`:

```
/*
  Content-Security-Policy: default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self'; connect-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'self'
  Strict-Transport-Security: max-age=31536000; includeSubDomains
  X-Content-Type-Options: nosniff
  X-Frame-Options: SAMEORIGIN
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: camera=(), microphone=(), geolocation=(), browsing-topics=(), payment=(), usb=()
  Cross-Origin-Opener-Policy: same-origin
```

Bu iki dosya için `verify-integrity.mjs` içindeki `HEADER_CONFIG` değerini `vercel.json` ya da `public/_headers` yap.
