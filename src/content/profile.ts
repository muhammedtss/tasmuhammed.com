import type { Locale } from "@/lib/i18n/dictionaries";

type Text = Record<Locale, string>;

/** Stack shown on /stack. Items added from the admin panel are appended (see src/lib/content.ts). */
export const stackGroups: { category: Text; items: { name: string | Text; level: "Beginner" | "Intermediate" | "Advanced" | "Expert" }[] }[] = [
  {
    category: { tr: "Ön yüz", en: "Frontend" },
    items: [
      { name: "TypeScript", level: "Advanced" },
      { name: "JavaScript", level: "Advanced" },
      { name: "React", level: "Advanced" },
      { name: "Next.js", level: "Advanced" },
      { name: "Tailwind CSS", level: "Advanced" },
      { name: "HTML", level: "Intermediate" },
      { name: "CSS", level: "Intermediate" },
    ],
  },
  {
    category: { tr: "Arka uç ve veri", en: "Backend & data" },
    items: [
      { name: "Node.js", level: "Advanced" },
      { name: "Python", level: "Intermediate" },
      { name: "PostgreSQL", level: "Intermediate" },
      { name: "Prisma", level: "Intermediate" },
      { name: "Redis", level: "Intermediate" },
      { name: "Supabase", level: "Intermediate" },
    ],
  },
  {
    category: { tr: "Mobil ve çevrimdışı", en: "Mobile & offline" },
    items: [
      { name: "PWA / Service Worker", level: "Advanced" },
      { name: "React Native", level: "Intermediate" },
      { name: "Expo", level: "Intermediate" },
      { name: "SQLite", level: "Intermediate" },
    ],
  },
  {
    category: { tr: "Donanım ve gökyüzü", en: "Hardware & sky" },
    items: [
      { name: "C", level: "Advanced" },
      { name: { tr: "Elektronik", en: "Electronics" }, level: "Intermediate" },
      { name: { tr: "Gömülü sistemler", en: "Embedded systems" }, level: "Intermediate" },
      { name: { tr: "Drone pilotluğu ve tamiri", en: "Drone flying & repair" }, level: "Advanced" },
    ],
  },
  {
    category: { tr: "Web3", en: "Web3" },
    items: [
      { name: "Move (Sui)", level: "Beginner" },
      { name: { tr: "Akıllı kontratlar", en: "Smart contracts" }, level: "Beginner" },
    ],
  },
  {
    category: { tr: "Araçlar ve yayın", en: "Tools & delivery" },
    items: [
      { name: { tr: "Git ve GitHub Actions", en: "Git & GitHub Actions" }, level: "Intermediate" },
      { name: "Vercel", level: "Advanced" },
      { name: "Docker", level: "Intermediate" },
      { name: "Figma", level: "Intermediate" },
    ],
  },
];

/** Roadmap shown on /roadmap, newest first. Admin-added items are merged in by year. */
export const milestones: { year: string; title: Text; description: Text }[] = [
  {
    year: "2026",
    title: { tr: "Yeni site", en: "A new home" },
    description: {
      tr: "Kişisel sitemi Karanlık Anıt tasarımıyla baştan kurdum: iki dil, imzalı admin oturumu ve tüm projelerim tek bir yerde.",
      en: "Rebuilt this site from scratch as the Dark Monument: two languages, a signed admin session and all my work in one place.",
    },
  },
  {
    year: "2026",
    title: { tr: "Kamuya ve eğitime yazılım", en: "Software for the public and for learners" },
    description: {
      tr: "Cizre Gençlik ve Spor Müdürlüğü için QR girişli tenis kortu randevu sistemi ile yetişkinler için İngilizce öğrenme uygulaması Lagün'ü yayına aldım.",
      en: "Shipped a QR-based tennis court booking system for the Cizre Youth and Sports Directorate, and Lagün, an English course for adults.",
    },
  },
  {
    year: "2026",
    title: { tr: "Sahada sağlık yazılımı", en: "Health software in the field" },
    description: {
      tr: "112 ekipleri için Acil Protokol'ü ve UMKE için çevrimdışı çalışan Saha Asistanı'nı geliştirdim. İkisi de internet olmayan yerde de çalışıyor.",
      en: "Built Acil Protokol for 112 ambulance crews and an offline field assistant for UMKE, both made to work where there is no connection.",
    },
  },
  {
    year: "2026",
    title: { tr: "Roy Labs", en: "Roy Labs" },
    description: {
      tr: "Uzun ömürlü yazılım üretmek için kendi yazılım stüdyomu kurdum. Web'den gömülü sistemlere on hizmet, tek bir yöntem: önce ölçüm, sonra kod.",
      en: "Founded my own software studio to build software that lasts: ten services from web to embedded systems, one method — measure first, then code.",
    },
  },
  {
    year: "2026",
    title: { tr: "Altyapı ve işletme", en: "Infrastructure and business" },
    description: {
      tr: "İki motorlu algoritmik ticaret platformu SentinelTrader'ın temelini attım. Drone tamiri için envanter sistemi Roy Envanter'i yayına aldım.",
      en: "Laid the foundation of SentinelTrader, a dual-engine trading platform, and shipped Roy Envanter, an inventory system for drone repair.",
    },
  },
  {
    year: "2025",
    title: { tr: "Projelerim", en: "My projects" },
    description: {
      tr: "İlk kişisel sitemi ve DoodleDo gibi mobil uygulamaları geliştirip yayınladım. Bir Move atölyesini bitirip Sui üzerinde ilk akıllı kontratlarımı yazdım.",
      en: "Built and shipped my first personal site and mobile apps like DoodleDo, and wrote my first smart contracts on Sui in a Move workshop.",
    },
  },
  {
    year: "2025",
    title: { tr: "Fırat Blockchain", en: "Fırat Blockchain" },
    description: {
      tr: "Yönetim kuruluna girdim ve Medya & Tasarım biriminde ekip liderliği yaptım.",
      en: "Joined the board and led the Media & Design team.",
    },
  },
  {
    year: "2024",
    title: { tr: "Fırat Blockchain", en: "Fırat Blockchain" },
    description: {
      tr: "Topluluğun Core Team'ine katıldım.",
      en: "Joined the community's core team.",
    },
  },
  {
    year: "2024",
    title: { tr: "Fırat Üniversitesi", en: "Fırat University" },
    description: {
      tr: "Havacılık Elektrik ve Elektroniği bölümünü kazandım.",
      en: "Started studying Aviation Electrical and Electronics.",
    },
  },
];
