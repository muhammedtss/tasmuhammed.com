"use client";

import { Github, Linkedin, Mail, Coffee, Twitter } from "lucide-react";
import { useI18n } from "@/components/i18n/locale-provider";
import { CONTACT_EMAIL, COORDS, STUDIO_URL } from "@/lib/i18n/dictionaries";

const socials = [
  { href: "https://github.com/muhammedtss", label: "GitHub", Icon: Github },
  { href: "https://www.linkedin.com/in/muhammed-taş-9a6376329", label: "LinkedIn", Icon: Linkedin },
  { href: "https://twitter.com/ichbinmamy", label: "X / Twitter", Icon: Twitter },
  { href: `mailto:${CONTACT_EMAIL}`, label: "E-posta", Icon: Mail },
];

export function Footer() {
  const { t } = useI18n();
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-rule">
      <div className="container grid gap-6 py-6 md:grid-cols-[1fr_auto_1fr] md:items-center">
        <p className="label text-ash">
          © {year} Muhammed Taş. {t.footer.rights}
        </p>

        <a href={STUDIO_URL} target="_blank" rel="noopener noreferrer" className="label flex items-center gap-4 text-bone hover:text-signal">
          <span aria-hidden className="hidden h-px w-16 bg-rule md:block" />
          Roy Labs
          <span aria-hidden className="hidden h-px w-16 bg-rule md:block" />
        </a>

        <div className="flex flex-wrap items-center gap-5 md:justify-end">
          <p className="label text-ash">{t.footer.motto.join("  /  ")}</p>
          <p className="label hidden text-ash lg:block">
            [ {COORDS.lat} {COORDS.lon} ]
          </p>
        </div>
      </div>

      <div className="border-t border-rule">
        <div className="container flex flex-wrap items-center gap-2 py-4">
          {socials.map(({ href, label, Icon }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel="noopener noreferrer"
              aria-label={label}
              className="flex h-10 w-10 items-center justify-center border border-rule text-ash transition-colors hover:border-bone hover:text-bone"
            >
              <Icon className="h-4 w-4" />
            </a>
          ))}
          <a
            href="https://buymeacoffee.com/muhammedtss"
            target="_blank"
            rel="noopener noreferrer"
            className="label ml-auto flex h-10 items-center gap-2 border border-rule px-4 text-ash transition-colors hover:border-signal hover:text-bone"
          >
            <Coffee className="h-4 w-4" /> {t.footer.coffee}
          </a>
        </div>
      </div>
    </footer>
  );
}
