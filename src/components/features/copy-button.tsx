"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { useI18n } from "@/components/i18n/locale-provider";

export function CopyButton({ text }: { text: string }) {
  const { locale } = useI18n();
  const [copied, setCopied] = useState(false);
  const tr = locale === "tr";

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard can be blocked (insecure context, permissions); fail quietly.
    }
  };

  return (
    <button type="button" onClick={copy} className="label flex min-h-11 items-center gap-1.5 px-2 text-ash transition-colors hover:text-bone">
      {copied ? <Check className="h-3.5 w-3.5 text-signal" /> : <Copy className="h-3.5 w-3.5" />}
      <span aria-live="polite">{copied ? (tr ? "Kopyalandı" : "Copied") : tr ? "Kopyala" : "Copy"}</span>
    </button>
  );
}
