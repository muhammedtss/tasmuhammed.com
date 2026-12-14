"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { useI18n } from "@/components/i18n/locale-provider";
import { LocaleToggle } from "@/components/i18n/locale-toggle";
import { COORDS } from "@/lib/i18n/dictionaries";

export function Header() {
  const { t } = useI18n();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => setOpen(false), [pathname]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header className="sticky top-0 z-50 border-b border-rule bg-night/95 backdrop-blur supports-[backdrop-filter]:bg-night/85">
      <div className="flex h-16 items-stretch">
        <Link
          href="/"
          aria-label="Muhammed Taş"
          className="flex w-16 shrink-0 items-center justify-center border-r border-rule font-display text-3xl md:w-24"
        >
          MT
        </Link>

        <nav aria-label="Ana menü" className="hidden flex-1 items-center gap-7 px-8 lg:flex">
          {t.nav.items.map((item, i) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn("label group flex gap-2 transition-colors", isActive(item.href) ? "text-bone" : "text-ash hover:text-bone")}
            >
              <span className="text-ash">[{String(i + 1).padStart(2, "0")}]</span>
              <span className={cn("border-b-2 pb-0.5", isActive(item.href) ? "border-signal" : "border-transparent group-hover:border-rule")}>
                {item.label}
              </span>
            </Link>
          ))}
        </nav>

        <div className="ml-auto flex items-stretch">
          <div className="label hidden flex-col justify-center px-6 leading-5 text-bone xl:flex">
            {t.nav.role.map((r) => (
              <span key={r}>{r}</span>
            ))}
          </div>
          <div className="label hidden flex-col justify-center border-l border-rule px-6 leading-5 text-ash md:flex">
            <span>{COORDS.lat}</span>
            <span>{COORDS.lon}</span>
          </div>
          <div className="flex items-center border-l border-rule px-4">
            <LocaleToggle />
          </div>
          <button
            type="button"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? t.nav.close : t.nav.menu}
            onClick={() => setOpen((v) => !v)}
            className="flex w-16 items-center justify-center border-l border-rule text-signal lg:w-20"
          >
            <span aria-hidden className={cn("text-4xl font-thin leading-none transition-transform duration-300", open && "rotate-45")}>
              +
            </span>
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-nav" aria-label="Menü" className="border-t border-rule bg-night">
          <ul className="container grid py-4">
            {t.nav.items.map((item, i) => (
              <li key={item.href} className="border-b border-rule last:border-0">
                <Link href={item.href} className="flex items-baseline gap-4 py-4">
                  <span className="label text-ash">[{String(i + 1).padStart(2, "0")}]</span>
                  <span className={cn("display text-5xl", isActive(item.href) ? "text-signal" : "text-bone")}>{item.label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
