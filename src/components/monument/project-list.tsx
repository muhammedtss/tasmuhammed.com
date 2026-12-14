import { ArrowUpRight, Github, Lock } from "lucide-react";
import type { Dictionary, Locale } from "@/lib/i18n/dictionaries";

export type ProjectRow = {
  id: string;
  title: string;
  description: string;
  tags: string;
  repoUrl?: string | null;
  demoUrl?: string | null;
  featured?: boolean;
};

/**
 * Shown only when the database has no projects (e.g. local development without DATABASE_URL),
 * so the page never renders an empty lab. Taken from the public GitHub repositories.
 */
export function fallbackProjects(locale: Locale): ProjectRow[] {
  const tr = locale === "tr";
  return [
    {
      id: "sirnak112",
      title: "Acil Protokol",
      description: tr
        ? "112 acil sağlık personeli için hastane öncesi karar destek uygulaması."
        : "Pre-hospital decision support app for 112 emergency medical staff.",
      tags: "PWA,React,Offline",
      repoUrl: "https://github.com/muhammedtss/sirnak112",
      featured: true,
    },
    {
      id: "sentineltrader",
      title: "SentinelTrader",
      description: tr
        ? "TypeScript OMS ve Python AI motoruyla çift motorlu algoritmik ticaret platformu."
        : "Dual-engine algorithmic trading platform: a TypeScript OMS and a Python AI engine.",
      tags: "TypeScript,Python,AI",
      repoUrl: "https://github.com/muhammedtss/SentinelTrader",
    },
    {
      id: "royenvanter",
      title: "Roy Envanter",
      description: tr
        ? "Drone tamiri ve al-sat için envanter takip sistemi."
        : "Inventory tracking for drone repair and resale.",
      tags: "Next.js,Supabase,Drone",
      repoUrl: "https://github.com/muhammedtss/royenvanter",
    },
    {
      id: "doodledo",
      title: "Doodledo",
      description: tr
        ? "Elle çizilmiş görünümlü, çevrimdışı çalışan yapılacaklar uygulaması."
        : "A hand-drawn looking to-do app that works offline.",
      tags: "React Native,Expo",
      repoUrl: "https://github.com/muhammedtss/doodledo",
    },
  ];
}

export function ProjectList({ projects, t }: { projects: ProjectRow[]; t: Dictionary }) {
  return (
    <ol className="border-t border-rule">
      {projects.map((p, i) => {
        const main = p.demoUrl || p.repoUrl;
        const tags = p.tags.split(",").map((s) => s.trim()).filter(Boolean);
        return (
          <li key={p.id} className="group relative grid gap-4 border-b border-rule py-8 md:grid-cols-[80px_minmax(0,1.2fr)_minmax(0,1fr)_auto] md:items-center md:gap-8">
            <span className="label text-ash">{String(i + 1).padStart(2, "0")}.</span>

            <div>
              <h3 className="display text-[clamp(2.4rem,4.5vw,3.75rem)] transition-colors group-hover:text-signal">
                {main ? (
                  <a href={main} target="_blank" rel="noopener noreferrer" className="after:absolute after:inset-0">
                    {p.title}
                  </a>
                ) : (
                  p.title
                )}
              </h3>
              {p.featured && <span className="label mt-3 inline-block bg-signal px-2 py-1 text-bone">{t.projects.featured}</span>}
            </div>

            <div>
              <p className="text-sm leading-6 text-bone/90">{p.description}</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {tags.map((tag) => (
                  <li key={tag} className="label border border-rule px-2 py-1 text-ash">
                    {tag}
                  </li>
                ))}
              </ul>
            </div>

            <div className="relative z-10 flex gap-2">
              {p.repoUrl ? (
                <a href={p.repoUrl} target="_blank" rel="noopener noreferrer" aria-label={`${p.title}: ${t.projects.code}`} className="flex h-11 w-11 items-center justify-center border border-rule text-ash hover:border-bone hover:text-bone">
                  <Github className="h-4 w-4" />
                </a>
              ) : (
                <span title={t.projects.private} className="flex h-11 w-11 items-center justify-center border border-rule text-ash/60">
                  <Lock className="h-4 w-4" />
                  <span className="sr-only">{t.projects.private}</span>
                </span>
              )}
              {p.demoUrl && (
                <a href={p.demoUrl} target="_blank" rel="noopener noreferrer" aria-label={`${p.title}: ${t.projects.live}`} className="flex h-11 w-11 items-center justify-center border border-bone bg-bone text-night hover:bg-signal hover:text-bone">
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              )}
            </div>
          </li>
        );
      })}
    </ol>
  );
}
