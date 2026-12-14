"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { setLocale } from "@/lib/i18n/actions";
import { useI18n } from "./locale-provider";
import { cn } from "@/lib/utils";

export function LocaleToggle({ className }: { className?: string }) {
  const { locale, t } = useI18n();
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const next = locale === "tr" ? "en" : "tr";

  return (
    <button
      type="button"
      aria-label={t.nav.language}
      disabled={pending}
      onClick={() =>
        startTransition(async () => {
          await setLocale(next);
          router.refresh();
        })
      }
      className={cn("label flex h-9 items-stretch border border-rule disabled:opacity-60", className)}
    >
      {(["tr", "en"] as const).map((l) => (
        <span
          key={l}
          className={cn("flex items-center px-2.5", l === locale ? "bg-bone text-night" : "text-ash hover:text-bone")}
        >
          {l}
        </span>
      ))}
    </button>
  );
}
