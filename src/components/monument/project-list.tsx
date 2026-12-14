import { ArrowUpRight, Github, Lock } from "lucide-react";
import type { Dictionary } from "@/lib/i18n/dictionaries";

export type ProjectRow = {
  id: string;
  title: string;
  description: string;
  tags: string;
  repoUrl?: string | null;
  demoUrl?: string | null;
  featured?: boolean;
  kind?: string;
  year?: string;
};

export function ProjectList({ projects, t }: { projects: ProjectRow[]; t: Dictionary }) {
  return (
    <ol className="border-t border-rule">
      {projects.map((p, i) => {
        const main = p.demoUrl || p.repoUrl;
        const tags = p.tags.split(",").map((s) => s.trim()).filter(Boolean);
        return (
          <li key={p.id} className="group relative grid gap-4 border-b border-rule py-8 md:grid-cols-[80px_minmax(0,1fr)_minmax(0,1.1fr)_auto] md:items-center md:gap-8">
            <div className="label flex gap-3 text-ash md:flex-col md:gap-1">
              <span>{String(i + 1).padStart(2, "0")}.</span>
              {p.year && <span>{p.year}</span>}
            </div>

            <div>
              {p.kind && <p className="label mb-2 text-ash">{p.kind}</p>}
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
