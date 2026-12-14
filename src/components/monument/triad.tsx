import Image from "next/image";
import { CONTACT_EMAIL, STUDIO_URL, type Dictionary } from "@/lib/i18n/dictionaries";
import { Btn, Coord, Numeral, RedSquare } from "./primitives";

/** Three panels under the ticker: studio, selected work, contact. */
export function Triad({ t }: { t: Dictionary }) {
  return (
    <section className="grid border-b border-rule md:grid-cols-2 xl:grid-cols-3">
      {/* II — Studio */}
      <article className="border-b border-rule p-5 md:border-r md:p-8 xl:border-b-0">
        <div className="flex items-start gap-8">
          <Numeral>{t.studio.numeral}</Numeral>
          <Coord x={1} y={3} className="mt-2" />
        </div>
        <div className="mt-6 grid gap-6 sm:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
          <div className="relative aspect-[4/3.6] border border-rule">
            <Image src="/img/tapinak.jpg" alt="" fill sizes="(max-width: 768px) 90vw, 20vw" className="object-cover object-left" />
          </div>
          <div>
            <h2 className="display text-5xl">{t.studio.title}</h2>
            <p className="mt-4 text-sm leading-6 text-bone/90">{t.studio.body}</p>
            <Btn href={STUDIO_URL} className="mt-6">
              {t.studio.cta}
            </Btn>
          </div>
        </div>
      </article>

      {/* III — Selected work */}
      <article className="border-b border-rule p-5 md:p-8 xl:border-b-0 xl:border-r">
        <div className="flex items-start gap-8">
          <Numeral>{t.work.numeral}</Numeral>
          <Coord x={2} y={3} className="mt-2" />
        </div>
        <div className="mt-6 grid gap-6 sm:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
          <ol className="flex flex-col justify-center gap-3 border border-bone p-6">
            {t.work.list.map((item, i) => (
              <li key={item} className="label flex gap-4 text-bone">
                <span className="text-ash">{String(i + 1).padStart(2, "0")}.</span>
                {item}
              </li>
            ))}
            <li aria-hidden className="mt-4 h-px w-4 bg-bone" />
          </ol>
          <div>
            <h2 className="display text-5xl">{t.work.title}</h2>
            <p className="mt-4 text-sm leading-6 text-bone/90">{t.work.body}</p>
            <Btn href="/lab" className="mt-6">
              {t.work.cta}
            </Btn>
          </div>
        </div>
      </article>

      {/* Contact */}
      <article className="p-5 md:col-span-2 md:p-8 xl:col-span-1">
        <Coord x={3} y={3} />
        <div className="mt-6 grid gap-6 sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] sm:items-end xl:grid-cols-1">
          <div>
            <RedSquare />
            <h2 className="display mt-4 text-[clamp(3rem,4.4vw,4.25rem)]">{t.contact.title}</h2>
          </div>
          <div>
            <p className="text-sm leading-6 text-bone/90">{t.contact.body}</p>
            <Btn href={`mailto:${CONTACT_EMAIL}`} className="mt-6">
              {t.contact.cta}
            </Btn>
            <p className="label mt-4 break-all text-ash">{CONTACT_EMAIL}</p>
          </div>
        </div>
      </article>
    </section>
  );
}
