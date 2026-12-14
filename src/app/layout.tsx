import type { Metadata } from "next";
import { Noto_Serif_Display, JetBrains_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";
import { cn } from "@/lib/utils";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { LocaleProvider } from "@/components/i18n/locale-provider";
import { getDictionary } from "@/lib/i18n/server";

// Variable width axis lets us set the condensed, monumental Didone cut via font-stretch.
const display = Noto_Serif_Display({
  subsets: ["latin", "latin-ext"],
  axes: ["wdth"],
  variable: "--font-display",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin", "latin-ext"],
  variable: "--font-mono",
  display: "swap",
});

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || "https://tasmuhammed.com";

export async function generateMetadata(): Promise<Metadata> {
  const { locale, t } = await getDictionary();
  return {
    metadataBase: new URL(BASE_URL),
    title: { default: t.meta.title, template: "%s | Muhammed Taş" },
    description: t.meta.description,
    keywords: ["Muhammed Taş", "Roy Labs", "Next.js", "React", "Fullstack", "Blockchain", "Elazığ"],
    authors: [{ name: "Muhammed Taş", url: BASE_URL }],
    creator: "Muhammed Taş",
    openGraph: {
      type: "website",
      locale: locale === "tr" ? "tr_TR" : "en_US",
      url: BASE_URL,
      title: t.meta.title,
      description: t.meta.description,
      siteName: "Muhammed Taş",
      images: [{ url: "/img/heykel.jpg", width: 1024, height: 1280, alt: "Muhammed Taş" }],
    },
    twitter: {
      card: "summary_large_image",
      title: t.meta.title,
      description: t.meta.description,
    },
    icons: { icon: "/icon.png", apple: "/icon.png" },
    robots: { index: true, follow: true },
  };
}

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const { locale, t } = await getDictionary();

  return (
    <html lang={locale} className="dark">
      <body className={cn("min-h-screen antialiased", display.variable, mono.variable)}>
        <LocaleProvider locale={locale} t={t}>
          <div className="relative flex min-h-screen flex-col">
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
        </LocaleProvider>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
