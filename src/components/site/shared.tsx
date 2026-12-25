import { motion } from "framer-motion";
import { PawPrint, type LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

import { site } from "@/config/site";

/** Плавное появление блока при прокрутке. */
export function Reveal({
  children,
  className,
  delay = 0,
  x = 0,
  y = x ? 0 : 24,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  x?: number;
  y?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, x, y }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay }}
      className={className}
    >
      {children}
    </motion.div>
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
      <Icon className="h-3.5 w-3.5 shrink-0" />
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
      <PawPrint className="h-5 w-5 shrink-0" />
    </span>
  );
}
