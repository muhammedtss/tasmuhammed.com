import type { Metadata } from "next";
import { getStack } from "@/lib/actions";
import { getDictionary } from "@/lib/i18n/server";
import { PageHead, toRoman } from "@/components/monument/primitives";
import { cn } from "@/lib/utils";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getDictionary();
  return { title: t.stack.title, description: t.stack.lede };
}

const LEVEL_BARS: Record<string, number> = { Beginner: 1, Intermediate: 2, Advanced: 3, Expert: 4 };

export default async function StackPage() {
  const [{ t }, items] = await Promise.all([getDictionary(), getStack()]);

  const groups = items.reduce<Record<string, { name: string; level: string }[]>>((acc, item) => {
    (acc[item.category] ??= []).push({ name: item.name, level: item.level });
    return acc;
  }, {});

  return (
    <>
      <PageHead numeral="IV" title={t.stack.title} lede={t.stack.lede} coord={[4, 1]} />
      <section className="container pb-24">
        {Object.keys(groups).length === 0 ? (
          <ul className="flex flex-wrap gap-3 py-16">
            {t.ticker.items.map((name) => (
              <li key={name} className="label border border-rule px-4 py-3 text-bone">
                {name}
              </li>
            ))}
          </ul>
        ) : (
          <div className="grid gap-px bg-rule md:grid-cols-2">
            {Object.entries(groups).map(([category, skills], i) => (
              <article key={category} className="bg-night p-8">
                <p className="label text-ash">{toRoman(i + 1)}.</p>
                <h2 className="display mt-3 text-5xl">{category}</h2>
                <ul className="mt-8 border-t border-rule">
                  {skills.map((s) => {
                    const bars = LEVEL_BARS[s.level] ?? 2;
                    return (
                      <li key={s.name} className="flex items-center justify-between gap-4 border-b border-rule py-3">
                        <span className="text-bone">{s.name}</span>
                        <span className="flex items-center gap-3">
                          <span className="label text-ash">{t.stack.levels[s.level] ?? s.level}</span>
                          <span aria-hidden className="flex gap-1">
                            {[1, 2, 3, 4].map((n) => (
                              <span key={n} className={cn("h-3 w-1.5", n <= bars ? "bg-bone" : "bg-rule")} />
                            ))}
                          </span>
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </article>
            ))}
          </div>
        )}
      </section>
    </>
  );
}
