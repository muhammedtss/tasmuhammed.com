# tasmuhammed.com — Güvenlik ve optimizasyon planı

`docs/guvenlik-ve-optimizasyon-yonergesi.md` yönergesine göre hazırlandı. Ölçüm tarihi: 14 Aralık 2026.

## Faz 0 — Bulgular

| Ölçüm | Sonuç |
|---|---|
| Yığın | Next.js 16 (App Router, Turbopack), React 19, Tailwind 3, Prisma 5 + Postgres, uploadthing 7 |
| Barındırma | Vercel; derleme `npm run build` |
| Canlı güvenlik başlıkları | Yalnızca Vercel'in varsayılan `Strict-Transport-Security: max-age=63072000`. CSP, `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, `Cross-Origin-Opener-Policy` yok. `X-Powered-By: Next.js` açık. |
| İlk yükleme JS (gzip / açık) | `/` 184 / 597 KB · `/lab` 184 / 597 KB · `/blog` 184 / 597 KB · `/guestbook` 186 / 600 KB · **yazı sayfası 444 / 1347 KB** |
| Görsel ağırlığı | `public/` 351 KB; en büyükler `img/heykel.jpg` 196 KB, `img/tapinak.jpg` 149 KB |
| Üçüncü taraf istekler | Fontlar `next/font` ile kendi sunucudan. Vercel Analytics ve Speed Insights aynı kökenden (`/_vercel/...`). Admin'de görsel yükleme uploadthing sunucularına gidiyor. |
| Tehlikeli kod | `src/app/page.tsx`: JSON-LD için `dangerouslySetInnerHTML`. `eval`, `innerHTML`, `new Function` yok. Tüm `target="_blank"` bağlantılarında `rel="noopener noreferrer"` var (admin'deki bir `Link` hariç). |
| Sır sızıntısı | Kaynakta token deseni yok, `.env` git'te izlenmiyor, uzak adreste gömülü kimlik bilgisi yok. |
| Bağımlılık açıkları | `npm audit --omit=dev`: 17 açık (2 kritik, 9 yüksek, 6 orta). Kritik: `next`, `cross-spawn`. Yüksek: `uploadthing`/`effect`, `zod`, `sharp`, `postcss`, `nanoid`… |
| Kullanılmayan paketler | `three`, `@react-three/fiber`, `@react-three/drei`, `@types/three`, `framer-motion` (yalnızca kullanılmayan bir bileşende), `next-themes`, `react-type-animation`, `date-fns`, `react-hook-form`, `zod`, `@radix-ui/react-separator`, `ts-node` |
| Test ve build kapısı | Yok. Lint yapılandırması bozuk (ESLint 9 yapılandırması, ESLint 8 kurulu). |
| Kurumsal sayfalar | Kişisel site; gizlilik sayfası yok. Ziyaretçi defteri ad ve mesaj topluyor. |
| Diğer | `robots.txt` site haritası adresi `https://seninsiten.com/sitemap.xml` (yanlış). Hata sayfası (`error.tsx`) yok. |
| Lighthouse | Ölçülemedi (bu ortamda Lighthouse çalıştırılmadı). |

## Fazlar

| Faz | Yapılacak | Beklenen kazanç |
|---|---|---|
| 1 | Güvenlik başlıkları ve CSP (`next.config.js`), `poweredByHeader: false`, kaynak haritası kapalı | Eksik 6 başlık tamamlanır |
| 2 | JSON-LD'yi `dangerouslySetInnerHTML` olmadan bas, kullanılmayan paketleri sil, açıkları güncelle, genel hata ekranı | Açık sayısı düşer, saldırı yüzeyi küçülür |
| 3 | `scripts/verify-integrity.mjs` + bağımlılıksız testler, `prebuild` kapısı | Kural bozulursa yayın durur |
| 4 | Markdown ve kod renklendirmeyi sunucuda işle; yalnızca kopyala düğmesi istemcide | Yazı sayfasında yüzlerce KB daha az JS |
| 5 | Çevrimdışı / PWA | **Uygulanmayacak:** kişisel site internetsiz kullanım gerektirmiyor |
| 6 | Tek site adresi değişkeni, düzgün `robots.txt`, web manifest | Doğru site haritası ve meta veriler |

## Kullanıcıdan gerekenler

- `/.well-known/security.txt` gerçek bir güvenlik iletişim adresi gerektirir. Adres verilmedikçe yayınlanmayacak.
- Gizlilik: site Vercel Analytics kullanıyor ve ziyaretçi defteri ad/mesaj topluyor. Bir gizlilik notu istenirse metni birlikte netleştirmeliyiz.
