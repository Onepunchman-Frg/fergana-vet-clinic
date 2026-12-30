import { PawPrint, type LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

import { site } from "@/config/site";

import { AnimalPrint } from "./AnimalPrint";

/** Плавное появление блока при прокрутке (см. useReveal.ts). delay — в секундах. */
export function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <div
      data-reveal
      style={delay ? { transitionDelay: `${delay}s` } : undefined}
      className={className}
    >
      {children}
    </div>
  );
}

/** Выводит текст, выделяя фирменным цветом фрагмент между *звёздочками*. */
export function Accent({
  text,
  render = (part) => <span className="text-primary">{part}</span>,
}: {
  text: string;
  render?: (part: string) => ReactNode;
}) {
  const [before, accent, after] = text.split("*");
  return (
    <>
      {before}
      {accent && render(accent)}
      {after}
    </>
  );
}

export function Eyebrow({ icon: Icon = PawPrint, text }: { icon?: LucideIcon; text: string }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full bg-secondary px-3 py-1 text-xs font-semibold uppercase tracking-wider text-secondary-foreground">
      <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      {text}
    </span>
  );
}

export function SectionTitle({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <Reveal className="mx-auto max-w-2xl text-center">
      <Eyebrow text={eyebrow} />
      <h2 className="mt-4 font-display section-title font-bold text-balance">
        <Accent text={title} />
      </h2>
      {subtitle && <p className="mt-4 text-muted-foreground text-balance">{subtitle}</p>}
    </Reveal>
  );
}

export function Logo({ className = "h-9 w-9" }: { className?: string }) {
  if (site.logo) {
    return <img src={site.logo} alt="" className={`${className} shrink-0 object-contain`} />;
  }
  return (
    <span
      className={`${className} grid shrink-0 place-items-center rounded-xl bg-gradient-cta text-primary-foreground shadow-soft transition-transform group-hover:scale-110`}
    >
      <AnimalPrint animal="cat" className="h-[62%] w-[62%]" />
    </span>
  );
}
