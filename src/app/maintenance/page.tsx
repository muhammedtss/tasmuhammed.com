import { getDictionary } from "@/lib/i18n/server";
import { Coord, RedSquare } from "@/components/monument/primitives";

export default async function MaintenancePage() {
  const { t } = await getDictionary();
  return (
    <section className="container flex min-h-[75vh] flex-col justify-center py-16">
      <Coord x={0} y={0} />
      <RedSquare className="mt-8" />
      <h1 className="display mt-6 text-[clamp(4rem,13vw,10rem)]">{t.maintenance.title}</h1>
      <p className="mt-6 max-w-lg text-ash">{t.maintenance.body}</p>
      <p className="label mt-10 text-ash">Status: 503 / Service unavailable</p>
    </section>
  );
}
