import type { Locale } from "@/lib/i18n/dictionaries";
import type { ProjectRow } from "@/components/monument/project-list";

type Text = Record<Locale, string>;

type CuratedProject = {
  id: string;
  title: string;
  kind: Text;
  year: string;
  description: Text;
  tags: string[];
  repoUrl?: string;
  demoUrl?: string;
  featured?: boolean;
};

/**
 * The project list shown on the site. Written by hand so every project has TR and EN copy.
 * Projects added from the admin panel are appended after these (see getAllProjects).
 * Private repositories get no repoUrl: only their live address is public.
 */
const curated: CuratedProject[] = [
  {
    id: "acil-protokol",
    title: "Acil Protokol",
    kind: { tr: "Sağlık · PWA", en: "Health · PWA" },
    year: "2026",
    description: {
      tr: "Şırnak İl Ambulans Servisi için 112 ekiplerine cepte bir karar destek sistemi: akış şemaları, kiloya göre ilaç dozu, triyaj ve skalalar, ICD-10, EKG eğitimi. İnternet yokken de çalışır, kişisel veri toplamaz.",
      en: "A pocket decision-support system for 112 ambulance crews in Şırnak: treatment algorithms, weight-based drug dosing, triage and clinical scales, ICD-10 and ECG training. Works offline and collects no personal data.",
    },
    tags: ["Next.js", "PWA", "Offline"],
    repoUrl: "https://github.com/muhammedtss/sirnak112",
    demoUrl: "https://www.112acilsaglik.com",
    featured: true,
  },
  {
    id: "umke-saha-asistani",
    title: "UMKE Saha Asistanı",
    kind: { tr: "Sağlık · PWA", en: "Health · PWA" },
    year: "2026",
    description: {
      tr: "Ulusal Medikal Kurtarma Ekibi'nin yüzlerce sayfalık standartları, sahada açılabilen tek bir araçta: 200'ü aşkın belgelik kütüphane, klinik algoritmalar, saha formları ve görev kartları. Bağlantı olmayan bir afet bölgesinde de çalışır.",
      en: "Turns the National Medical Rescue Team's (UMKE) standards into a field tool: a library of 200+ documents, clinical algorithms, field forms and task cards. Built to work in a disaster zone with no connection.",
    },
    tags: ["React", "PWA", "Offline", "TR/EN"],
    demoUrl: "https://umke-saha-asistani.vercel.app",
    featured: true,
  },
  {
    id: "lagun",
    title: "Lagün",
    kind: { tr: "Eğitim · PWA", en: "Education · PWA" },
    year: "2026",
    description: {
      tr: "Yetişkinler için sakin bir İngilizce yolculuğu. Kısa bir seviye sınavıyla başlar, A1'den C1'e dersler ve tekrar edilen kelimelerle kıyıdan derine doğru ilerler.",
      en: "A calm English course for adults. A short placement test finds your level, then lessons and spaced vocabulary review take you from the shore (A1) to the deep (C1).",
    },
    tags: ["TypeScript", "PWA", "Edtech"],
    demoUrl: "https://lagun-seven.vercel.app",
  },
  {
    id: "cizre-tenis",
    title: "Cizre Tenis Randevu",
    kind: { tr: "Kamu · Web", en: "Public sector · Web" },
    year: "2026",
    description: {
      tr: "Cizre Gençlik ve Spor Müdürlüğü'nün tenis kortu için randevu sistemi. Sporcu saat seçer, yetkili onaylar, giriş kortta QR kodla yapılır. Telefonla randevu almaya gerek kalmaz.",
      en: "Court booking for the Cizre Youth and Sports Directorate: players pick a slot, staff approve it, and entry is a QR scan at the court. No more phone bookings.",
    },
    tags: ["JavaScript", "QR", "Booking"],
    demoUrl: "https://cizre-tenis-randevu.vercel.app",
  },
  {
    id: "roylabs",
    title: "Roy Labs",
    kind: { tr: "Stüdyo · Web", en: "Studio · Web" },
    year: "2026",
    description: {
      tr: "Kurduğum yazılım stüdyosunun sitesi ve yönetim paneli. Web'den gömülü sistemlere, akıllı kontratlardan 3D modellemeye uzanan on hizmeti ve teslim sürecimizi anlatır.",
      en: "Site and admin panel for the software studio I founded: ten services from web to embedded systems, smart contracts and 3D, and the way we deliver them.",
    },
    tags: ["TypeScript", "Next.js", "TR/EN"],
    demoUrl: "https://roylabs.com.tr",
  },
  {
    id: "sentineltrader",
    title: "SentinelTrader",
    kind: { tr: "Fintek · Altyapı", en: "Fintech · Infrastructure" },
    year: "2026",
    description: {
      tr: "İki motorlu algoritmik ticaret platformu. TypeScript ile yazılmış emir yönetimi ile Python yapay zekâ motoru, Redis üzerinden şifreli ve kimliği doğrulanmış bir kanalla konuşur. Her işlem değiştirilemeyen bir denetim kaydına yazılır.",
      en: "A dual-engine algorithmic trading platform: a TypeScript order management system and a Python AI engine talk over an encrypted, authenticated Redis channel, with an append-only audit trail.",
    },
    tags: ["TypeScript", "Python", "Redis", "PostgreSQL"],
    repoUrl: "https://github.com/muhammedtss/SentinelTrader",
  },
  {
    id: "roy-envanter",
    title: "Roy Envanter",
    kind: { tr: "İşletme · Web", en: "Business · Web" },
    year: "2026",
    description: {
      tr: "Drone tamiri ve alım satımı için envanter sistemi. Bütün bir dronu da tek bir M2 vidayı da takip eder: otomatik kodlar, hızlı giriş, Excel'den toplu ekleme ve gece yedekleri.",
      en: "Inventory for drone repair and resale, tracking everything from a whole drone to a single M2 screw: auto codes, rapid entry, bulk import from Excel and nightly backups.",
    },
    tags: ["Node.js", "Postgres", "Drone"],
    repoUrl: "https://github.com/muhammedtss/royenvanter",
    demoUrl: "https://royenvanter.vercel.app",
  },
  {
    id: "doodledo",
    title: "DoodleDo",
    kind: { tr: "Mobil", en: "Mobile" },
    year: "2025",
    description: {
      tr: "Kâğıda karalanmış gibi görünen, internetsiz çalışan bir yapılacaklar uygulaması. Odak sayacı, takvim görünümü ve hatırlatıcılar içerir.",
      en: "A to-do app that looks sketched on paper and works fully offline, with a focus timer, calendar view and reminders.",
    },
    tags: ["React Native", "Expo", "SQLite"],
    repoUrl: "https://github.com/muhammedtss/doodledo",
  },
  {
    id: "move-challenge",
    title: "Move Challenge",
    kind: { tr: "Web3 · Atölye", en: "Web3 · Workshop" },
    year: "2025",
    description: {
      tr: "Sui ağında Move dilinde yazılmış akıllı kontratlar ve onlara bağlanan bir arayüz. Bir Move atölyesinin bitirme projesi; testleri geçip GitHub Actions ile yayına çıkar.",
      en: "Smart contracts in Move on Sui with a frontend wired to them: the capstone of a Move workshop, tested and deployed through GitHub Actions.",
    },
    tags: ["Move", "Sui", "TypeScript"],
    repoUrl: "https://github.com/muhammedtss/MuhammedTas-Challenge",
  },
];

export function curatedProjects(locale: Locale): ProjectRow[] {
  return curated.map((p) => ({
    id: p.id,
    title: p.title,
    kind: p.kind[locale],
    year: p.year,
    description: p.description[locale],
    tags: p.tags.join(","),
    repoUrl: p.repoUrl ?? null,
    demoUrl: p.demoUrl ?? null,
    featured: p.featured,
  }));
}

/** Curated projects first, then any admin-added projects that are not already listed. */
export function mergeProjects(locale: Locale, fromDb: ProjectRow[]): ProjectRow[] {
  const list = curatedProjects(locale);
  const known = new Set(list.map((p) => p.title.toLocaleLowerCase("tr")));
  return [...list, ...fromDb.filter((p) => !known.has(p.title.toLocaleLowerCase("tr")))];
}
