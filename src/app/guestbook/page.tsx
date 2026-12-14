import type { Metadata } from "next";
import { getGuestbookEntriesPublic } from "@/lib/actions";
import { getDictionary } from "@/lib/i18n/server";
import { GuestbookForm } from "@/components/features/guestbook-form";
import { PageHead } from "@/components/monument/primitives";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getDictionary();
  return { title: t.guestbook.title, description: t.guestbook.lede };
}

export default async function GuestbookPage() {
  const [{ locale, t }, messages] = await Promise.all([getDictionary(), getGuestbookEntriesPublic()]);
  const dateFmt = new Intl.DateTimeFormat(locale === "tr" ? "tr-TR" : "en-GB", { day: "numeric", month: "short", year: "numeric" });

  return (
    <>
      <PageHead numeral="VI" title={t.guestbook.title} lede={t.guestbook.lede} coord={[6, 1]} />
      <section className="container grid gap-12 pb-24 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
        <div className="lg:sticky lg:top-24 lg:self-start">
          <GuestbookForm />
        </div>

        <div>
          <h2 className="label border-b border-rule pb-4 text-ash">
            {t.guestbook.approved} ({messages.length})
          </h2>
          {messages.length === 0 ? (
            <p className="py-12 text-ash">{t.guestbook.empty}</p>
          ) : (
            <ul>
              {messages.map((m) => (
                <li key={m.id} className="border-b border-rule py-8">
                  <p className="font-display text-3xl leading-snug">“{m.content}”</p>
                  <p className="label mt-4 flex gap-4 text-ash">
                    <span className="text-bone">— {m.author}</span>
                    <time dateTime={m.createdAt.toISOString()}>{dateFmt.format(m.createdAt)}</time>
                  </p>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
    </>
  );
}
