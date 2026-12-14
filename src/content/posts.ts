/**
 * Blog posts kept in the repository. Posts written from the admin panel (database) are listed
 * alongside these; see src/lib/content.ts. Content is Markdown.
 */
export type ContentPost = {
  slug: string;
  title: string;
  description: string;
  category: string;
  tags: string;
  date: string; // ISO date
  featured?: boolean;
  content: string;
};

export const contentPosts: ContentPost[] = [
  {
    slug: "internetsiz-calisan-saglik-uygulamasi",
    title: "İnternet yokken de çalışan bir sağlık uygulaması",
    description:
      "Acil Protokol'ü neden çevrimdışı öncelikli bir PWA olarak kurdum ve bu kararın tasarımdan güvenliğe kadar her şeyi nasıl şekillendirdiği.",
    category: "Yazılım",
    tags: "PWA,Next.js,Offline,Sağlık",
    date: "2026-12-14",
    featured: true,
    content: `Bir ambulans ekibinin uygulamayı açtığı an, genellikle en kötü bağlantının olduğu andır: bir köy yolu, bir apartmanın bodrum katı, bir tünel. Acil Protokol'ü tasarlarken ilk sorduğum soru bu yüzden "nasıl görünmeli?" değil, **"internet hiç yoksa ne olur?"** oldu.

## Önce çevrimdışı, sonra her şey

Acil Protokol, 112 ekiplerine hastane öncesi karar desteği veren bir uygulama: Sağlık Bakanlığı akış şemaları, kiloya göre ilaç dozu, triyaj ve klinik skalalar, ICD-10 arama, EKG eğitimi. Bunların hiçbiri bir sunucuya sormayı gerektirmiyor. Hepsi hesaplanabilir ya da önceden bilinebilir.

Bu yüzden mimari kararı baştan verdim:

- **Tüm sayfalar build sırasında statik üretilir.** Yaklaşık 220 sayfa, sunucuya hiç uğramadan açılır.
- **Service worker ilk açılışta her şeyi cihaza kaydeder.** Sayfalar, build dosyaları, veriler. Bir kez açıldıysa, uçak modunda da çalışır.
- **Ağır görseller isteğe bağlı paket.** Algoritma şemaları on megabaytı aşıyor; bunları zorla indirmek yerine kullanıcıya bırakıyorum.

## Sunucu yoksa, veri de yok

Çevrimdışı çalışmanın güzel bir yan etkisi oldu: uygulamanın kişisel veri toplaması için hiçbir sebep kalmadı. Hesaplamalar tarayıcıda yapılıyor, çerez yok, analitik yok, üçüncü taraf istek yok. Bir sağlık uygulamasında bu bir özellik değil, bir sorumluluk.

Aynı düşünceyle güvenlik başlıklarını da sıkı tuttum: üretimde \`unsafe-eval\` içermeyen bir içerik güvenlik politikası, HSTS ve çerçeveleme kısıtları. Bir uygulama ne kadar az şeye güvenirse, o kadar az şey onu bozabilir.

## Sahada kullanılabilirlik

Eldivenle, sarsılan bir araçta, gece kullanılan bir arayüz masaüstü bir web sitesi gibi tasarlanamaz. Bu yüzden:

- Dokunma hedefleri en az 44 piksel.
- Açık ve koyu tema var; hareket azaltma tercihine uyuluyor.
- Erişilebilirlikte WCAG 2.1 AA'yı hedefliyorum.

## Sınırını bilen bir araç

Acil Protokol bir karar destek aracı. Klinik değerlendirmenin ve hekim talimatının yerine geçmiyor ve bunu uygulamanın içinde açıkça söylüyor. Bence iyi bir sağlık yazılımının ilk özelliği, neyi yapmadığını dürüstçe yazmasıdır.

Uygulamayı [112acilsaglik.com](https://www.112acilsaglik.com) adresinde, kodunu da [GitHub'da](https://github.com/muhammedtss/sirnak112) bulabilirsin.`,
  },
  {
    slug: "kendi-sitemde-buldugum-guvenlik-acigi",
    title: "Kendi sitemde bulduğum güvenlik açığı: bir çerezle admin olmak",
    description:
      "Admin panelim, tarayıcıya elle eklenen tek bir çerezle açılıyordu. Açığı nasıl buldum, imzalı oturumla nasıl kapattım ve bundan ne öğrendim.",
    category: "Güvenlik",
    tags: "Güvenlik,Next.js,HMAC,Kimlik doğrulama",
    date: "2026-12-14",
    featured: true,
    content: `Sitemi yeniden tasarlarken eski koda baştan sona bakmam gerekti. Admin girişine geldiğimde durdum: giriş başarılı olunca tarayıcıya \`admin-token=true\` diye bir çerez yazılıyordu. Kontrol eden taraf da yalnızca **bu çerez var mı** diye bakıyordu.

Yani tarayıcının geliştirici araçlarından bu çerezi elle ekleyen herkes, şifreyi hiç bilmeden admin paneline girebiliyordu.

## Asıl tehlike panelde değil, işlemlerdeydi

İşin daha kötü tarafı şuydu: yazı silme, proje ekleme, bakım modunu açma gibi işlemler Next.js server action olarak yazılmıştı ve hiçbiri oturum kontrolü yapmıyordu. Server action'lar dışarıdan bakınca birer POST ucu. Middleware sayfa gezinmesini korusa bile, bu uçlar doğrudan çağrılabilir.

Bu, sık yapılan bir hata: **arayüzü korumak, veriyi korumak değildir.**

## Çözüm: imzalı ve süreli oturum

Çerezi tamamen kaldırmadım; içine taşıdığı şeyi değiştirdim. Artık çerez şunu taşıyor:

\`\`\`
<son geçerlilik zamanı>.<HMAC-SHA256 imzası>
\`\`\`

İmza, sunucudaki gizli anahtarla üretiliyor. Bu yüzden:

- Çerezi elle yazan biri geçerli bir imza üretemez.
- Süresi dolan oturum kendiliğinden geçersizleşir.
- Doğrulama Web Crypto ile yapıldığı için hem middleware'de hem server action'larda aynı kod çalışır.

Şifre karşılaştırmasını da sabit zamanlı yaptım. Normal bir string karşılaştırması ilk farklı karakterde durur. Bu da çok sayıda denemeyle ölçülebilecek küçük bir zaman farkı bırakır. Her denemeye eklediğim kısa bir bekleme de kaba kuvvet denemelerini yavaşlatıyor.

## Her işlem kendi kapısını kilitler

En önemli değişiklik belki de en sıkıcı olanıydı: admin'e özel on yedi işlemin her birinin başına tek bir satır ekledim.

\`\`\`ts
await requireAdmin();
\`\`\`

Dosya yükleme ucu da aynı kontrolden geçiyor. Herkese açık kalması gereken işlemler, yani ziyaretçi defterine yazmak ve alkış göndermek, açık kaldı. Ama artık girdileri sunucu tarafında da doğruluyorum.

## Öğrendiğim

Güvenlik açıkları çoğu zaman karmaşık saldırılardan değil, "şimdilik böyle kalsın" denen kısayollardan doğar. Kendi koduna bir yabancı gözüyle bakmak, yazdığın en iyi testlerden biridir.`,
  },
  {
    slug: "kisisel-sitemi-yeniden-kurdum",
    title: "Kişisel sitemi baştan kurdum: Karanlık Anıt",
    description:
      "Brutalizm ile neoklasik estetiği bir araya getiren yeni tasarımın arkasındaki fikir, yazı tipleri, renkler ve iki dil desteği.",
    category: "Tasarım",
    tags: "Tasarım,Next.js,Tipografi,i18n",
    date: "2026-12-14",
    content: `Eski sitem çalışıyordu ama bana benzemiyordu. Hazır bileşenler, yumuşak köşeler, bir parçacık animasyonu. Herhangi birinin sitesi olabilirdi. Yeniden yaparken kendime tek bir kural koydum: **Logosu kapatılsa bile tanınabilmeli.**

## Fikir: dijital bir anıt

Sonunda iki zıt dünyayı birleştiren bir yöne vardım. Bir yanda brutalizmin dürüstlüğü: açıkta bırakılmış ızgara çizgileri, koordinat etiketleri, sert gölgeli düğmeler. Öbür yanda neoklasik mimarinin ağırlığı: mermer bir heykel, sütunlu bir tapınak, Roma rakamlarıyla numaralanmış bölümler.

Bu ikisinin buluştuğu yer, sitenin manifestosu oldu: *İyi yazılım bir mimari biçimidir.* Bir yapı gibi düşünülür, ölçülür ve uzun süre ayakta kalması için inşa edilir.

## Tasarımı görerek seçmek

Kod yazmadan önce yönü görmek istedim. Yapay zekâ destekli görsel referanslar ürettim, birkaç farklı yönü yan yana koydum ve aralarından birini seçtim. Sonra kodu o referansa göre yazdım. Bu sıralama, "yazdım ama olmadı" döngüsünü ciddi ölçüde kısalttı.

## Tipografi ve renk

- **Başlıklar:** Noto Serif Display'in dar genişlik ekseni. Büyük harfle, sıkışık satır aralığıyla, bir yazıt gibi.
- **Metin:** JetBrains Mono. Her şeyin bir mühendis defterinden çıkmış gibi görünmesi için.
- **Renkler:** neredeyse siyah bir zemin, kemik beyazı metin ve yalnızca vurgu için kullanılan tek bir sinyal kırmızısı.

Kırmızıyı bilerek az kullandım. Her yerde olan bir vurgu, hiçbir yerde değildir.

## İki dil, tek kod

Site artık Türkçe ve İngilizce. Dil tercihi bir çerezde tutuluyor, ilk ziyarette tarayıcının dil ayarına bakılıyor. Sayfa başlıkları, menü ve tüm sabit metinler aynı sözlükten geliyor. Böylece yeni bir sayfa eklemek, iki ayrı site yönetmek anlamına gelmiyor.

## Azaltarak

Yeniden tasarımın büyük kısmı aslında silmekti: tema değiştirici, parçacık arka plan, kullanılmayan bileşenler. Geriye kalan her şeyin bir sebebi var.`,
  },
  {
    slug: "typescript-ve-python-ayni-dili-konusursa",
    title: "TypeScript ve Python aynı dili konuşursa: SentinelTrader",
    description:
      "İki ayrı dilde yazılmış iki motorun birbirine güvenle mesaj göndermesi için kurduğum şifreli, sözleşmeli iletişim katmanı.",
    category: "Yazılım",
    tags: "TypeScript,Python,Redis,Mimari",
    date: "2026-12-14",
    content: `SentinelTrader'ın temelinde basit bir ayrım var: emirleri yöneten taraf ile karar veren taraf ayrı olmalı. Emir yönetimi TypeScript'te. Express, Prisma ve PostgreSQL üzerinde güvenilir, denetlenebilir bir sistem. Karar motoru ise Python'da, çünkü veri analizi için pandas, NumPy ve teknik analiz kütüphaneleri orada.

İki dil, iki süreç. Asıl zor soru şu: **birbirlerine nasıl güvenecekler?**

## Sözleşme önce gelir

İki tarafın da aynı mesaj formatını konuşması için bir paylaşılan sözleşme paketi kurdum. TypeScript tarafında mesajlar zod şemalarıyla, Python tarafında pydantic modelleriyle tanımlı. Bu iki tanımın gerçekten aynı olduğunu da kontrol ediyorum: her iki dil de aynı örnek mesaj dosyalarına karşı test ediliyor. Biri değişip diğeri değişmezse, testler kırılıyor.

Bence çok dilli sistemlerde en sık yapılan hata, iki tarafın "aynı şeyi kastettiğini" varsaymak. Paylaşılan test verileri bu varsayımı kanıta dönüştürüyor.

## Zarfın içinde şifreli mesaj

Mesajlar Redis Pub/Sub üzerinden gidiyor, ama düz metin olarak değil. Her mesaj AES-256-GCM ile şifrelenmiş bir zarfın içinde. GCM hem gizlilik hem bütünlük sağlıyor: yolda bir bayt bile değişse, mesaj açılmıyor. Anahtarlar bir anahtar halkasında kimlikle tutuluyor. Böylece anahtar değiştirmek sistemi durdurmayı gerektirmiyor.

## Değiştirilemeyen kayıt

Para ile ilgili bir sistemde "ne oldu?" sorusunun cevabı her zaman bulunabilmeli. Bu yüzden denetim kayıtları yalnızca eklenebilir. Veritabanı tetikleyicileri, bir kaydın sonradan güncellenmesini ya da silinmesini engelliyor. Uygulama kodunda bir hata olsa bile geçmiş yeniden yazılamıyor.

## Aşamalı ilerlemek

Şu anki aşama yalnızca temel: iletişim katmanı ile veri ve denetim katmanı. Piyasa rejimi tespiti, risk yönetimi, borsa bağlantısı ve acil durdurma düğmesi sonraki aşamalarda, bu arayüzlerin üzerine gelecek. Temeli sağlam atmadan üstüne kat çıkmamak, bu projede kendime koyduğum kural.`,
  },
  {
    slug: "m2-vidaya-kadar-envanter",
    title: "Bir M2 vidaya kadar: küçük bir işletme için envanter yazılımı",
    description:
      "Drone tamiri ve alım satımı için yaptığım Roy Envanter'de, küçük işletme yazılımında asıl önemli olanın hız ve sadelik olduğunu öğrendim.",
    category: "Yazılım",
    tags: "Node.js,Postgres,Drone,Ürün",
    date: "2026-12-14",
    content: `Drone tamiriyle uğraşan biri için envanter iki uçtan oluşur: bir yanda binlerce liralık tam bir drone, öbür yanda kaybolan tek bir M2 vida. İkisi de takip edilmeli, ikisi de aynı hızla bulunabilmeli. Roy Envanter bu ihtiyaçtan doğdu.

## Hız her şeydir

Küçük bir işletmede envanter yazılımı, işin önüne geçtiği an kullanılmamaya başlar. Bu yüzden en çok uğraştığım şey, veri girişini olabildiğince hızlı yapmaktı:

- **Otomatik kodlar:** Her kayıt türüne göre bir kod alır, örneğin DR-0001 ya da PR-0002. Kod düşünmek zorunda kalmazsın.
- **"Kaydet, yenisi":** Tür, kategori ve konum korunur. Aynı kutudaki otuz parçayı art arda girebilirsin.
- **Satırda düzeltme:** Adet, listeden çıkmadan artı ve eksi düğmeleriyle değişir.
- **Toplu ekleme:** Yüzlerce parça Excel'den tek seferde içeri alınabilir.

## İki çalışma biçimi

Uygulama iki şekilde çalışabiliyor. İnternette çalışınca her yerden, telefondan açılıyor ve bilgisayarın açık olması gerekmiyor. Kendi bilgisayarında çalışınca internete hiç ihtiyaç duymuyor, yalnızca aynı ağdaki cihazlar erişiyor. Bir işletmenin internete güvenip güvenmeyeceğine ben değil, işletme karar vermeli.

## Yedek, unutulmadan

Veri kaybı küçük bir işletme için felaket olabilir. Bu yüzden yedekleme bir özellik değil, varsayılan davranış. Her gece otomatik yedek alınıyor. İstenirse tüm veri tek bir dosya olarak indirilip başka bir kuruluma geri yüklenebiliyor.

## Öğrendiğim

Kurumsal yazılım çok özellikle övünür. Küçük işletme yazılımında ise övünülecek şey, kullanıcının o yazılımı fark etmeden işini yapabilmesi. Her ekranda kendime sorduğum soru şuydu: bu bir tıklama daha az olabilir mi?`,
  },
  {
    slug: "yuzlerce-sayfalik-standardi-cebe-sigdirmak",
    title: "Yüzlerce sayfalık standardı cebe sığdırmak",
    description:
      "UMKE Saha Asistanı'nda Word ve PDF belgelerini aranabilir, çevrimdışı çalışan bir saha aracına nasıl dönüştürdüğüm.",
    category: "Yazılım",
    tags: "PWA,İçerik,Arama,Sağlık",
    date: "2026-12-14",
    content: `Ulusal Medikal Kurtarma Ekibi'nin standartları kapsamlı ve değerli, ama yüzlerce sayfalık Word ve PDF dosyalarından oluşuyor. Bir afet bölgesinde, bağlantı yokken doğru prosedürü bulmak için bu dosyaları tek tek açmak gerçekçi değil. UMKE Saha Asistanı bu belgeleri cepte taşınabilen bir araca dönüştürüyor.

## Belgeden uygulamaya

Projenin en büyük işi görünmeyen kısmıydı: içerik hattı. Kaynak belgelerden içerik çıkaran bir süreç kurdum. Uygulama derlenmeden önce de bu içeriği doğrulayan bir test kapısı çalışıyor. İçerikte bir şey bozulursa uygulama derlenmiyor. Sağlıkla ilgili bir üründe sessizce eksik içerikle yayına çıkmaktansa hiç çıkmamak daha iyi.

Sonuçta ortaya çıkanlar:

- 200'ü aşkın belgelik bir kütüphane. Her belge özgün Word ya da PDF olarak da indirilebiliyor.
- Etkileşimli klinik algoritmalar ve triyaj akışları.
- Cihazda taslak olarak tutulan, yazdırılabilen saha formları.
- Görev kartları ve kontrol listeleri.

## Türkçe için arama

Türkçede "ı" ile "i", "ş" ile "s" farkı arama sonuçlarını kolayca bozar. Bir sağlık çalışanı "sok" yazdığında "şok" belgesini bulabilmeli. Bu yüzden aramayı Türkçe harflere duyarlı kurdum. Küçük bir ayrıntı gibi görünüyor ama sahada aramanın işe yarayıp yaramamasını belirliyor.

## Belgeler birbirine bağlı

Standart belgeleri sık sık birbirine atıf yapar. Bu atıfları tıklanabilir bağlantılara dönüştürdüm. Bir prosedürdeki "bkz." ifadesi artık doğrudan ilgili belgeyi açıyor.

## Hasta verisi cihazdan çıkmaz

Formlar ve taslaklar yalnızca cihazda tutuluyor. Sunucuda yalnızca hesap bilgisi var. Bu da Acil Protokol'den öğrendiğim ilkenin devamı: toplamadığın veriyi kaybedemezsin.

Uygulama bir klinik referans aracı. Resmî prosedürlerin yerine geçmiyor ve son klinik doğrulama her zaman sorumlu klinisyene ait.`,
  },
  {
    slug: "neden-roy-labs",
    title: "Neden Roy Labs?",
    description:
      "Bir yazılım stüdyosu kurarken kendime koyduğum dört ilke: önce ölçüm, sınırlar baştan, testle teslim ve uzun ömür.",
    category: "Girişim",
    tags: "Roy Labs,Girişim,Süreç",
    date: "2026-12-14",
    content: `Roy Labs'ı kurarken amacım daha çok proje yapmak değildi. Daha uzun yaşayan projeler yapmaktı. Bir ürünü ilk gün beğendirmek kolaydır. Onu üç yıl sonra da çalışır tutmak zordur. Stüdyoyu ikincisine göre tasarladım.

## Önce ölçüm

Her işin önce ölçülebilir bir problemi olmalı. "Daha hızlı bir site" bir hedef değil. "Mobilde ilk açılış şu sürenin altında olsun" bir hedef. Problemi sayılarla tanımladığımızda, tasarım kararları da tartışma değil, ölçüm konusu oluyor.

## Sınırlar baştan

Mimari ve sorumluluk sınırları kod yazılmadan çizilmeli. Hangi parça neyi biliyor, neyi bilmiyor? Hangi veri nerede yaşıyor? Bu soruların cevabı sonradan verildiğinde, genellikle zaten yazılmış kodun dayattığı cevap oluyor.

## Testle teslim

Her özellik testiyle birlikte gelir. Bu bir lüks değil, bir sigorta. Testler bugünkü kodu değil, gelecekte o koda dokunacak kişiyi korur. O kişi çoğu zaman altı ay sonraki benim.

## Uzun ömür

Hedefim başkasına devredilebilen yazılım. Açık bir klasör yapısı, okunabilir bir README, kurulumu birkaç adımda tamamlanan bir proje. Bir projeyi gerçekten bitirdiğini, onu sensiz yaşayabilecek hale getirdiğinde anlarsın.

## Dört aile, on hizmet

Roy Labs bugün web sitelerinden mobil uygulamalara, gömülü sistemlerden akıllı kontratlara, 3D modellemeden marka tasarımına uzanan on hizmet veriyor. Hepsi aynı yoldan geçiyor: keşif, mimari, inşa ve teslim. Bir adım bitmeden sonrakine geçmiyoruz.

Bir problemin varsa, [Roy Labs](https://roylabs.com.tr) üzerinden kısa bir anlatım yeterli.`,
  },
  {
    slug: "yerel-oncelikli-mobil-uygulama",
    title: "Yerel öncelikli bir mobil uygulama: DoodleDo",
    description:
      "Elle çizilmiş görünümlü yapılacaklar uygulamam DoodleDo'da verinin neden önce cihazda yaşaması gerektiğini anlattım.",
    category: "Mobil",
    tags: "React Native,Expo,SQLite,Zustand",
    date: "2026-12-14",
    content: `Bir yapılacaklar listesi açmak için internet beklemek zorunda kalmamalısın. DoodleDo'yu yazarken çıkış noktam buydu: veri önce cihazda yaşar, gerisi ondan sonra gelir.

## Yerel öncelik

DoodleDo, React Native ve Expo ile yazılmış bir yapılacaklar uygulaması. Tüm veri cihazdaki SQLite veritabanında tutuluyor. Bunun birkaç doğal sonucu var:

- Uygulama anında açılır, ağ isteği beklemez.
- Uçakta, metroda, bağlantının koptuğu her yerde aynı şekilde çalışır.
- Veri kullanıcınındır. İstediğinde JSON olarak dışarı aktarıp yedekleyebilir.

## Durum yönetimi

Uygulama durumunu Zustand ile yönettim. Küçük bir uygulamada ağır bir durum yönetimi kütüphanesi, çözdüğünden fazla karmaşa getirir. Zustand'ın sade yapısı, veritabanı ile arayüz arasındaki köprüyü ince tutmamı sağladı.

## Kâğıt hissi

Uygulamanın görünümü bilerek kusurlu: her şey kâğıda karalanmış gibi. Yapılacaklar listesi kişisel bir şey. Ben de onun bir kurumsal panel gibi değil, masanın üstündeki bir defter gibi hissettirmesini istedim. Bu görünüm için hazır bir tema kullanmadım, bileşenleri kendim stillendirdim.

## Küçük ama tam

DoodleDo'ya bir odak sayacı, takvim görünümü ve hatırlatıcı bildirimler de ekledim. Bildirim izinlerini kullanıcıyı rahatsız etmeden istemek, beklediğimden fazla düşünmemi gerektirdi. İzin istemenin doğru anı, kullanıcının o özelliği gerçekten kullanmak istediği andır.

Kodu [GitHub'da](https://github.com/muhammedtss/doodledo) bulabilirsin.`,
  },
];
