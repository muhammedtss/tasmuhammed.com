import type { Dictionary } from "@/lib/i18n/dictionaries";

export function Ticker({ t }: { t: Dictionary }) {
  const row = t.ticker.items;
  return (
    <section aria-label={t.ticker.label} className="flex h-12 items-stretch overflow-hidden border-b border-rule">
      <p className="label z-10 flex shrink-0 items-center gap-2 border-r border-rule bg-night px-5 text-bone md:px-8">
        {t.ticker.label} <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-signal" />
      </p>
      <div className="relative flex-1 overflow-hidden">
        <ul className="ticker-track label absolute inset-y-0 left-0 flex w-max items-center text-bone">
          {[...row, ...row].map((item, i) => (
            <li key={i} aria-hidden={i >= row.length} className="flex items-center">
              <span className="px-6">{item}</span>
              <span className="text-ash">/</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
