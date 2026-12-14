import Image from "next/image";
import { getDictionary } from "@/lib/i18n/server";
import { Btn, Coord } from "@/components/monument/primitives";

export default async function NotFound() {
  const { t } = await getDictionary();
  return (
    <section className="container grid min-h-[75vh] items-center gap-12 py-16 md:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]">
      <div>
        <Coord x={4} y={4} />
        <p className="display mt-6 text-[clamp(7rem,22vw,16rem)] text-signal">404</p>
        <h1 className="display mt-4 text-[clamp(2.5rem,5vw,4.5rem)]">{t.notFound.title}</h1>
        <p className="mt-4 max-w-md text-ash">{t.notFound.body}</p>
        <Btn href="/" className="mt-10">
          {t.notFound.cta}
        </Btn>
      </div>
      <div className="relative hidden aspect-[3/2] border-2 border-bone md:block">
        <Image src="/img/tapinak.jpg" alt="" fill sizes="40vw" className="object-cover opacity-60" />
      </div>
    </section>
  );
}
