import Image from "next/image";
import Link from "next/link";
import { getGuestbookEntriesPublic, getProfile, getProjects, getSupporters } from "@/lib/actions";
import type { Dictionary, Locale } from "@/lib/i18n/dictionaries";
import { Btn, Coord, Numeral } from "./primitives";
import { ProjectList } from "./project-list";
import { mergeProjects } from "@/lib/projects";

function SectionHead({ numeral, title, lede, coord, action }: { numeral: string; title: string; lede?: string; coord: [number, number]; action?: React.ReactNode }) {
  return (
    <div className="grid gap-6 pb-10 md:grid-cols-[120px_minmax(0,1fr)_auto] md:items-end">
      <Numeral>{numeral}</Numeral>
      <div>
        <Coord x={coord[0]} y={coord[1]} />
        <h2 className="display mt-4 text-[clamp(3rem,7vw,6rem)]">{title}</h2>
        {lede && <p className="mt-4 max-w-lg text-ash">{lede}</p>}
      </div>
      {action}
    </div>
  );
}

export async function HomeProjects({ t, locale }: { t: Dictionary; locale: Locale }) {
  const fromDb = await getProjects();
  const projects = mergeProjects(locale, fromDb).slice(0, 4);

  return (
    <section className="border-b border-rule">
      <div className="container py-16 md:py-24">
        <SectionHead numeral={t.projects.numeral} title={t.projects.title} lede={t.projects.lede} coord={[1, 4]} action={<Btn href="/lab" variant="hollow">{t.projects.all}</Btn>} />
        <ProjectList projects={projects} t={t} />
      </div>
    </section>
  );
}

export async function HomeAbout({ t }: { t: Dictionary }) {
  const [profile, supporters] = await Promise.all([getProfile(), getSupporters()]);

  return (
    <section id="hakkimda" className="scroll-mt-16 border-b border-rule">
      <div className="container py-16 md:py-24">
        <SectionHead numeral={t.about.numeral} title={t.about.title} coord={[1, 5]} />
        <div className="grid gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)_minmax(0,0.8fr)]">
          {profile?.imageUrl ? (
            <div className="relative aspect-[4/5] max-w-sm border-2 border-bone">
              <Image src={profile.imageUrl} alt="Muhammed Taş" fill sizes="(max-width: 1024px) 80vw, 26vw" className="object-cover grayscale" />
            </div>
          ) : (
            <div aria-hidden className="hidden lg:block" />
          )}

          <div className="space-y-6 leading-7 text-bone/90">
            {t.about.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>

          <dl className="self-start border-t border-rule">
            {t.about.facts.map((f) => (
              <div key={f.label} className="grid grid-cols-[110px_1fr] gap-4 border-b border-rule py-4">
                <dt className="label text-ash">{f.label}</dt>
                <dd className="text-sm text-bone">{f.value}</dd>
              </div>
            ))}
            {supporters.length > 0 && (
              <div className="py-4">
                <dt className="label text-ash">{t.about.thanks}</dt>
                <dd className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-sm">
                  {supporters.map((s) =>
                    s.link ? (
                      <a key={s.id} href={s.link} target="_blank" rel="noopener noreferrer" title={s.note ?? undefined} className="underline decoration-rule underline-offset-4 hover:text-signal">
                        {s.name}
                      </a>
                    ) : (
                      <span key={s.id} title={s.note ?? undefined}>{s.name}</span>
                    )
                  )}
                </dd>
              </div>
            )}
          </dl>
        </div>
      </div>
    </section>
  );
}

export async function HomeNotes({ t }: { t: Dictionary }) {
  const notes = (await getGuestbookEntriesPublic()).slice(0, 3);

  return (
    <section>
      <div className="container py-16 md:py-24">
        <SectionHead numeral={t.notes.numeral} title={t.notes.title} lede={t.notes.lede} coord={[1, 6]} action={<Btn href="/guestbook" variant="hollow">{t.notes.cta}</Btn>} />
        {notes.length === 0 ? (
          <Link href="/guestbook" className="block border border-dashed border-rule p-10 text-center text-ash hover:border-bone hover:text-bone">
            {t.notes.empty}
          </Link>
        ) : (
          <ul className="grid gap-px bg-rule md:grid-cols-3">
            {notes.map((n) => (
              <li key={n.id} className="flex flex-col justify-between gap-8 bg-night p-8">
                <p className="font-display text-3xl leading-tight">“{n.content}”</p>
                <p className="label text-ash">— {n.author}</p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
