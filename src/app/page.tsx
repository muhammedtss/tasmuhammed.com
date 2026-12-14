import { getDictionary } from "@/lib/i18n/server";
import { Hero } from "@/components/monument/hero";
import { Ticker } from "@/components/monument/ticker";
import { Triad } from "@/components/monument/triad";
import { HomeAbout, HomeNotes, HomeProjects } from "@/components/monument/home-sections";
import { STUDIO_URL } from "@/lib/i18n/dictionaries";
import { SITE_URL } from "@/lib/site";

export default async function Home() {
  const { locale, t } = await getDictionary();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Muhammed Taş",
    url: SITE_URL,
    jobTitle: locale === "tr" ? "Yazılım geliştirici, Roy Labs kurucusu" : "Software developer, founder of Roy Labs",
    worksFor: { "@type": "Organization", name: "Roy Labs", url: STUDIO_URL },
    address: { "@type": "PostalAddress", addressLocality: "Elazığ", addressCountry: "TR" },
    sameAs: ["https://github.com/muhammedtss", "https://www.linkedin.com/in/muhammed-taş-9a6376329"],
  };

  return (
    <>
      {/* Rendered as escaped text, not raw HTML; "<" is escaped so the JSON can never close the tag. */}
      <script type="application/ld+json">{JSON.stringify(jsonLd).replace(/</g, "\\u003c")}</script>
      <Hero t={t} />
      <Ticker t={t} />
      <Triad t={t} />
      <HomeProjects t={t} locale={locale} />
      <HomeAbout t={t} />
      <HomeNotes t={t} />
    </>
  );
}
