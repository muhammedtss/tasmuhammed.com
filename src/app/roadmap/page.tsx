import type { Metadata } from "next";
import { getTimeline } from "@/lib/actions";
import { getDictionary } from "@/lib/i18n/server";
import { PageHead, RedSquare } from "@/components/monument/primitives";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getDictionary();
  return { title: t.roadmap.title, description: t.roadmap.lede };
}

export default async function RoadmapPage() {
  const [{ t }, items] = await Promise.all([getDictionary(), getTimeline()]);

  return (
    <>
      <PageHead numeral="V" title={t.roadmap.title} lede={t.roadmap.lede} coord={[5, 1]} />
      <section className="container pb-24">
        {items.length === 0 ? (
          <p className="py-20 text-ash">{t.roadmap.empty}</p>
        ) : (
          <ol className="border-t border-rule">
            {items.map((item) => (
              <li key={item.id} className="grid gap-4 border-b border-rule py-10 md:grid-cols-[220px_minmax(0,1fr)] md:gap-10">
                <p className="display text-6xl text-ash md:text-7xl">{item.year}</p>
                <div>
                  <h2 className="display text-4xl md:text-5xl">{item.title}</h2>
                  <p className="mt-4 max-w-2xl leading-7 text-bone/85">{item.description}</p>
                </div>
              </li>
            ))}
            <li className="label flex items-center gap-3 py-10 text-ash">
              <RedSquare /> {t.roadmap.next}
            </li>
          </ol>
        )}
      </section>
    </>
  );
}
