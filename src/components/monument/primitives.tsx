import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

/** "[ X: 02 ]  [ Y: 01 ]" grid coordinate tag. */
export function Coord({ x, y, className }: { x: number; y: number; className?: string }) {
  const pad = (n: number) => String(n).padStart(2, "0");
  return (
    <span aria-hidden className={cn("label text-ash", className)}>
      [ X: {pad(x)} ]&nbsp;&nbsp;[ Y: {pad(y)} ]
    </span>
  );
}

export function RedSquare({ className }: { className?: string }) {
  return <span aria-hidden className={cn("inline-block h-3.5 w-3.5 bg-signal", className)} />;
}

/** Roman numeral with the short underline rule. */
export function Numeral({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <span aria-hidden className={cn("inline-block font-display text-4xl leading-none", className)}>
      {children}
      <span className="mt-2 block h-px w-12 bg-bone" />
    </span>
  );
}

/** Red dash + uppercase mono kicker. */
export function Kicker({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <p className={cn("label flex items-center gap-3 text-bone", className)}>
      <span aria-hidden className="h-0.5 w-8 bg-signal" />
      {children}
    </p>
  );
}

type BtnProps = {
  href: string;
  children: React.ReactNode;
  variant?: "solid" | "hollow";
  arrow?: boolean;
  className?: string;
};

export function Btn({ href, children, variant = "solid", arrow = true, className }: BtnProps) {
  const external = /^(https?:|mailto:)/.test(href);
  const cls = cn("btn", variant === "solid" ? "btn-solid" : "btn-hollow", className);
  const inner = (
    <>
      {children}
      {arrow && <ArrowRight aria-hidden className="h-4 w-4" />}
    </>
  );
  return external ? (
    <a href={href} className={cls} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer">
      {inner}
    </a>
  ) : (
    <Link href={href} className={cls}>
      {inner}
    </Link>
  );
}

/** Standard page masthead used by the inner pages. */
export function PageHead({
  numeral,
  title,
  lede,
  coord,
}: {
  numeral: string;
  title: string;
  lede: string;
  coord: [number, number];
}) {
  return (
    <header className="border-b border-rule">
      <div className="container grid gap-8 py-14 md:grid-cols-[120px_1fr_auto] md:items-end md:py-20">
        <Numeral>{numeral}</Numeral>
        <div className="rise">
          <h1 className="display text-[clamp(3.5rem,10vw,8.5rem)]">{title}</h1>
          <p className="mt-6 max-w-xl text-ash">{lede}</p>
        </div>
        <Coord x={coord[0]} y={coord[1]} className="hidden md:block" />
      </div>
    </header>
  );
}

const ROMAN: [number, string][] = [
  [10, "X"], [9, "IX"], [5, "V"], [4, "IV"], [1, "I"],
];
export function toRoman(n: number) {
  let out = "";
  for (const [v, s] of ROMAN) while (n >= v) { out += s; n -= v; }
  return out;
}
