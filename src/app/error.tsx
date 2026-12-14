"use client";

import { RotateCcw } from "lucide-react";
import { Coord } from "@/components/monument/primitives";
import { useI18n } from "@/components/i18n/locale-provider";

// Generic error screen: never shows the raw error message or stack to visitors.
export default function Error({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  const { locale } = useI18n();
  const tr = locale === "tr";
  return (
    <section className="container flex min-h-[70vh] flex-col justify-center py-16">
      <Coord x={0} y={0} />
      <h1 className="display mt-6 text-[clamp(3rem,9vw,7rem)]">{tr ? "Bir şeyler çatladı." : "Something cracked."}</h1>
      <p className="mt-6 max-w-lg text-ash">
        {tr ? "Sayfa şu anda yüklenemedi. Biraz sonra yeniden dene." : "This page could not load right now. Please try again in a moment."}
      </p>
      <button type="button" onClick={reset} className="btn btn-solid mt-10 self-start">
        <RotateCcw className="h-4 w-4" /> {tr ? "Yeniden dene" : "Try again"}
      </button>
    </section>
  );
}
