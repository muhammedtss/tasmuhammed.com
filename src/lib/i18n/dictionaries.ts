export const locales = ["tr", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "tr";
export const LOCALE_COOKIE = "lang";

export function isLocale(value: unknown): value is Locale {
  return typeof value === "string" && (locales as readonly string[]).includes(value);
}

export const CONTACT_EMAIL = "muhammed0tas@gmail.com";
export const STUDIO_URL = "https://roylabs.com.tr";
export const COORDS = { lat: "38.6810° N", lon: "39.2264° E" };

const tr = {
  meta: {
    title: "Muhammed Taş | Geliştirici · Roy Labs Kurucusu",
    description:
      "Muhammed Taş'ın kişisel sitesi: Roy Labs kurucusu, fullstack geliştirici. Projeler, yazılar ve yol haritası.",
  },
  nav: {
    items: [
      { href: "/", label: "Giriş" },
      { href: "/lab", label: "Atölye" },
      { href: "/blog", label: "Yazılar" },
      { href: "/stack", label: "Stack" },
      { href: "/roadmap", label: "Yol" },
      { href: "/guestbook", label: "Defter" },
    ],
    role: ["Yazılım stüdyosu", "Kurucu ve geliştirici"],
    menu: "Menü",
    close: "Kapat",
    language: "Dili değiştir",
  },
  hero: {
    kicker: "Roy Labs kurucusu",
    side: ["/ portfolyo", "/ stüdyo"],
    sideNote: "Fikirleri dijital gerçekliğe dönüştürüyorum.",
    lede: "Ben Muhammed Taş; yazılım geliştiricisi ve Roy Labs'ın kurucusuyum. Ölçeklenebilir web uygulamaları, mobil ürünler ve sahada işe yarayan araçlar yapıyorum. Fikirleri anlamlı yazılıma dönüştürüyorum.",
    ctaWork: "İşlerimi gör",
    ctaAbout: "Hakkımda",
    imageTag: "// heykel.exe",
    imageAlt: "Yarısı dijital tel kafese dönüşen mermer heykel başı",
    caption: ["İnsan", "yaratıcılığı", "+", "teknoloji", "=", "daha iyi", "yarınlar"],
  },
  manifesto: {
    title: "İyi yazılım bir mimari biçimidir.",
    body: "Güzel, işlevsel ve uzun ömürlü olmalı.",
    sign: "Muhammed Taş",
    temple: "Gelenek, teknolojiyle buluşuyor.",
    templeAlt: "Korint sütunlu neoklasik tapınak cephesi",
  },
  ticker: {
    label: "Tech stack",
    items: ["React", "Next.js", "TypeScript", "Node.js", "React Native", "Python", "PostgreSQL", "Supabase", "Prisma", "Move", "Solidity", "Tailwind CSS", "Figma", "Vercel"],
  },
  studio: {
    numeral: "II",
    title: "Roy Labs",
    body: "Roy Labs; web uygulamaları, mobil ürünler, gömülü sistemler ve akıllı kontratlar üzerine çalışan bir yazılım stüdyosu. Fikri birlikte ele alıyor, tasarlıyor, yazıyor ve yayına alıyoruz.",
    cta: "Stüdyoyu keşfet",
  },
  work: {
    numeral: "III",
    title: "Seçilmiş işler",
    list: ["Web uygulamaları", "Mobil ve PWA", "Gömülü ve drone", "Akıllı kontratlar"],
    body: "Temiz kod, sade tasarım ve gerçek kullanıcıya dokunan projelerden bir seçki.",
    cta: "Tüm projeler",
  },
  contact: {
    title: "Birlikte inşa edelim.",
    body: "Aklında bir proje mi var? Ya da sadece merhaba mı demek istiyorsun? İlginç sohbetlere her zaman açığım.",
    cta: "İletişime geç",
  },
  projects: {
    numeral: "IV",
    title: "Atölyeden",
    lede: "Sahada kullanılan, son dönemde yaptığım işlerden bir seçki.",
    all: "Tüm atölye",
    code: "Kod",
    live: "Canlı",
    private: "Kaynak kodu kapalı",
    featured: "Öne çıkan",
  },
  about: {
    numeral: "V",
    title: "Hakkımda",
    paragraphs: [
      "Elazığ'da yaşıyorum. Okulda donanımın dilini öğrenirken kalan her saatimi yazılım yaparak geçirdim. Merakla başlayan iş, bugün mesleğim oldu.",
      "Roy Labs'ı iyi tasarlanmış ve uzun ömürlü yazılım üretmek için kurdum. Acil sağlık ekipleri için karar destek uygulamaları, drone envanter sistemleri, algoritmik ticaret motorları: sahada gerçek bir sorunu çözen her şey ilgimi çeker.",
      "Fırat Blockchain topluluğunda merkeziyetsiz teknolojilerin geleceğini konuşuyoruz. Ekrandan kalktığımda ise gökyüzündeyim: drone pilotluğu en sevdiğim mola.",
    ],
    facts: [
      { label: "Konum", value: "Elazığ" },
      { label: "Odak", value: "Fullstack · Mobil · Web3" },
      { label: "Topluluk", value: "Fırat Blockchain" },
      { label: "Gökyüzü", value: "Drone pilotu" },
    ],
    thanks: "Teşekkürler",
  },
  notes: {
    numeral: "VI",
    title: "Ziyaretçi notları",
    lede: "Bu sayfadan geçenlerin bıraktığı izler.",
    cta: "Not bırak",
    empty: "Henüz not yok. İlk izi sen bırak.",
  },
  lab: {
    title: "Atölye",
    lede: "Ambulans ekiplerinden tenis kortlarına, gerçek insanların her gün kullandığı işler ve yolda öğrendiklerim.",
    empty: "Atölye şimdilik sessiz. Yeni işler yakında burada.",
  },
  stack: {
    title: "Stack",
    lede: "Bir şey inşa ederken elimin altındaki araçlar.",
    empty: "Henüz araç eklenmemiş.",
    levels: { Expert: "Uzman", Advanced: "İleri", Intermediate: "Orta", Beginner: "Başlangıç" } as Record<string, string>,
  },
  blog: {
    title: "Yazılar",
    lede: "Yazılım mimarisi, blockchain ve havacılık üzerine notlar.",
    empty: "Henüz yayınlanmış yazı yok.",
    read: "Oku",
    back: "Tüm yazılar",
    readTime: "dk okuma",
    helpful: "Bu yazı işine yaradı mı?",
  },
  roadmap: {
    title: "Yol haritası",
    lede: "Yolculuğun kilometre taşları, sırasıyla.",
    empty: "Yol haritası henüz yazılmadı.",
    next: "Devam edecek",
  },
  guestbook: {
    title: "Ziyaretçi defteri",
    lede: "Bir selam, bir fikir, bir eleştiri. Hepsi değerli.",
    formTitle: "Bir not bırak",
    formHint: "Notun onaylandıktan sonra herkese görünür.",
    name: "Adın ya da mahlasın",
    message: "Mesajın",
    submit: "Gönder",
    sending: "Gönderiliyor",
    sent: "Teşekkürler. Notun onay bekliyor.",
    error: "Bir şeyler ters gitti. Tekrar dener misin?",
    approved: "Onaylı notlar",
    empty: "Henüz onaylanmış not yok.",
  },
  notFound: {
    title: "Bu sayfa yıkılmış.",
    body: "Aradığın yer ya taşınmış ya da hiç inşa edilmemiş.",
    cta: "Girişe dön",
  },
  maintenance: {
    title: "Restorasyonda.",
    body: "Site şu an bakımda. Kısa süre sonra yenilenmiş haliyle buradayız.",
  },
  footer: {
    rights: "Tüm hakları saklıdır.",
    motto: ["Tasarla", "İnşa et", "Yayınla"],
    coffee: "Kahve ısmarla",
  },
};

export type Dictionary = typeof tr;

const en: Dictionary = {
  meta: {
    title: "Muhammed Taş | Developer · Founder of Roy Labs",
    description:
      "Personal site of Muhammed Taş: founder of Roy Labs, fullstack developer. Projects, writing and roadmap.",
  },
  nav: {
    items: [
      { href: "/", label: "Home" },
      { href: "/lab", label: "Lab" },
      { href: "/blog", label: "Writing" },
      { href: "/stack", label: "Stack" },
      { href: "/roadmap", label: "Roadmap" },
      { href: "/guestbook", label: "Guestbook" },
    ],
    role: ["Software studio", "Founder and developer"],
    menu: "Menu",
    close: "Close",
    language: "Change language",
  },
  hero: {
    kicker: "Founder of Roy Labs",
    side: ["/ portfolio", "/ studio"],
    sideNote: "Turning ideas into digital realities.",
    lede: "I'm Muhammed Taş, a software developer and the founder of Roy Labs. I build scalable web applications, mobile products and tools that hold up in the field, turning ideas into meaningful software.",
    ctaWork: "View my work",
    ctaAbout: "About me",
    imageTag: "// sculpture.exe",
    imageAlt: "A marble statue head, half of it turning into a digital wireframe",
    caption: ["Human", "creativity", "+", "technology", "=", "better", "tomorrows"],
  },
  manifesto: {
    title: "Great software is a form of architecture.",
    body: "It should be beautiful, functional and built to last.",
    sign: "Muhammed Taş",
    temple: "Tradition meets technology.",
    templeAlt: "Neoclassical temple facade with Corinthian columns",
  },
  ticker: {
    label: "Tech stack",
    items: ["React", "Next.js", "TypeScript", "Node.js", "React Native", "Python", "PostgreSQL", "Supabase", "Prisma", "Move", "Solidity", "Tailwind CSS", "Figma", "Vercel"],
  },
  studio: {
    numeral: "II",
    title: "Roy Labs",
    body: "Roy Labs is a software studio working on web applications, mobile products, embedded systems and smart contracts. We take an idea, design it, build it and ship it together.",
    cta: "Explore the studio",
  },
  work: {
    numeral: "III",
    title: "Selected work",
    list: ["Web apps", "Mobile and PWA", "Embedded and drones", "Smart contracts"],
    body: "A selection of projects that combine clean code, considered design and real users.",
    cta: "View all projects",
  },
  contact: {
    title: "Let's build together.",
    body: "Have a project in mind? Or just want to say hello? I'm always open to interesting conversations.",
    cta: "Get in touch",
  },
  projects: {
    numeral: "IV",
    title: "From the lab",
    lede: "A selection of recent work that is in use in the field.",
    all: "The whole lab",
    code: "Code",
    live: "Live",
    private: "Closed source",
    featured: "Featured",
  },
  about: {
    numeral: "V",
    title: "About",
    paragraphs: [
      "I live in Elazığ, Türkiye. While school taught me the language of hardware, I spent every spare hour building software. What started as curiosity became my craft.",
      "I founded Roy Labs to make software that is well designed and built to last. Decision support for emergency medical teams, inventory systems for drone repair, algorithmic trading engines: anything that solves a real problem in the field gets my attention.",
      "At the Fırat Blockchain community we talk about the future of decentralised technology. And when I step away from the screen, I'm in the sky: flying drones is my favourite break.",
    ],
    facts: [
      { label: "Based in", value: "Elazığ" },
      { label: "Focus", value: "Fullstack · Mobile · Web3" },
      { label: "Community", value: "Fırat Blockchain" },
      { label: "In the sky", value: "Drone pilot" },
    ],
    thanks: "Thanks to",
  },
  notes: {
    numeral: "VI",
    title: "Visitor notes",
    lede: "Traces left by people passing through.",
    cta: "Leave a note",
    empty: "No notes yet. Leave the first one.",
  },
  lab: {
    title: "Lab",
    lede: "From ambulance crews to tennis courts: work real people use every day, and what I learned on the way.",
    empty: "The lab is quiet for now. New work lands here soon.",
  },
  stack: {
    title: "Stack",
    lede: "The tools within reach when I build something.",
    empty: "No tools added yet.",
    levels: { Expert: "Expert", Advanced: "Advanced", Intermediate: "Intermediate", Beginner: "Beginner" },
  },
  blog: {
    title: "Writing",
    lede: "Notes on software architecture, blockchain and aviation.",
    empty: "No published posts yet.",
    read: "Read",
    back: "All posts",
    readTime: "min read",
    helpful: "Was this useful?",
  },
  roadmap: {
    title: "Roadmap",
    lede: "Milestones of the journey, in order.",
    empty: "The roadmap hasn't been written yet.",
    next: "To be continued",
  },
  guestbook: {
    title: "Guestbook",
    lede: "A hello, an idea, a critique. All welcome.",
    formTitle: "Leave a note",
    formHint: "Your note becomes public once it's approved.",
    name: "Your name or handle",
    message: "Your message",
    submit: "Send",
    sending: "Sending",
    sent: "Thank you. Your note is awaiting approval.",
    error: "Something went wrong. Could you try again?",
    approved: "Approved notes",
    empty: "No approved notes yet.",
  },
  notFound: {
    title: "This page is in ruins.",
    body: "What you're looking for has moved, or was never built.",
    cta: "Back home",
  },
  maintenance: {
    title: "Under restoration.",
    body: "The site is under maintenance. We'll be back shortly, renewed.",
  },
  footer: {
    rights: "All rights reserved.",
    motto: ["Design", "Build", "Ship"],
    coffee: "Buy me a coffee",
  },
};

export const dictionaries: Record<Locale, Dictionary> = { tr, en };
