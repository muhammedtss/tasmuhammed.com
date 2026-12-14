import Image from "next/image";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import { Btn, Coord, Kicker, Numeral, RedSquare } from "./primitives";

export function Hero({ t }: { t: Dictionary }) {
  const year = new Date().getFullYear();

  return (
    <section className="border-b border-rule">
      <div className="grid lg:grid-cols-[170px_minmax(0,1fr)]">
        {/* Margin column: index + note, like a catalogue page */}
        <aside className="label hidden flex-col gap-1 border-r border-rule p-6 leading-6 text-bone lg:flex">
          <span>[01]</span>
          {t.hero.side.map((s) => (
            <span key={s}>{s}</span>
          ))}
          <span>/ {year}</span>
          <p className="mt-20 text-bone">{t.hero.sideNote}</p>
          <span aria-hidden className="mt-4 h-px w-5 bg-bone" />
        </aside>

        <div className="grid gap-12 px-5 py-10 md:px-8 md:py-12 xl:grid-cols-[minmax(0,1.15fr)_minmax(0,0.95fr)_minmax(0,0.7fr)] xl:gap-10">
          {/* Name */}
          <div className="rise flex flex-col [container-type:inline-size]">
            <Kicker>{t.hero.kicker}</Kicker>
            {/* 18.6cqw: "MUHAMMED" is ~5.3em wide in this cut, so it fills the column exactly. */}
            <h1 className="display mt-8 text-[min(18.6cqw,13rem)]">
              Muhammed
              <br />
              Taş
            </h1>
            <p className="mt-10 max-w-md leading-7 text-bone/90">{t.hero.lede}</p>
            <div className="mt-10 flex flex-wrap gap-5">
              <Btn href="/lab">{t.hero.ctaWork}</Btn>
              <Btn href="#hakkimda" variant="hollow" arrow={false}>
                {t.hero.ctaAbout}
              </Btn>
            </div>
          </div>

          {/* Sculpture */}
          <figure className="flex flex-col">
            <div className="flex items-center justify-between pb-3">
              <Coord x={2} y={1} />
              <span className="label text-ash">{t.hero.imageTag}</span>
            </div>
            <div className="relative aspect-[4/5] w-full border-2 border-bone bg-black">
              <Image
                src="/img/heykel.jpg"
                alt={t.hero.imageAlt}
                fill
                priority
                sizes="(max-width: 1280px) 90vw, 32vw"
                className="scan-in object-cover"
              />
              <figcaption className="label absolute bottom-4 left-4 flex flex-col leading-5 text-bone mix-blend-difference">
                {t.hero.caption.map((c, i) => (
                  <span key={i}>{c}</span>
                ))}
              </figcaption>
              <span aria-hidden className="absolute right-6 top-[62%] text-3xl font-thin text-bone">
                +
              </span>
            </div>
          </figure>

          {/* Manifesto */}
          <div className="flex flex-col md:grid md:grid-cols-2 md:gap-10 xl:flex xl:gap-0">
            <div>
              <Numeral>I</Numeral>
              <h2 className="display mt-8 text-[clamp(2.6rem,4vw,3.4rem)] leading-[0.95]">{t.manifesto.title}</h2>
              <p className="label mt-6 max-w-[16rem] leading-6 text-bone">{t.manifesto.body}</p>
              <p className="label mt-6 text-bone">— {t.manifesto.sign}</p>
              <RedSquare className="mt-10" />
            </div>
            <div className="mt-6 border-t border-rule pt-6 md:mt-0 xl:mt-6">
              <Coord x={4} y={2} />
              <div className="mt-3 grid grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] items-end gap-4">
                <div className="relative aspect-[4/3] border border-rule">
                  <Image src="/img/tapinak.jpg" alt={t.manifesto.templeAlt} fill sizes="240px" className="object-cover" />
                </div>
                <p className="label leading-5 text-bone">
                  {t.manifesto.temple}
                  <span aria-hidden className="mt-3 block h-px w-4 bg-bone" />
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
