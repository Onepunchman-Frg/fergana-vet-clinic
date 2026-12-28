import { Activity, Award, Clock, HeartPulse, ShieldCheck, Sparkles } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { stats } from "@/data/stats";
import { useI18n } from "@/i18n";

import { Reveal, SectionTitle } from "./shared";

const items = [
  { id: "experience", icon: Award },
  { id: "equipment", icon: Activity },
  { id: "care", icon: HeartPulse },
  { id: "diagnostics", icon: ShieldCheck },
  { id: "speed", icon: Clock },
  { id: "comfort", icon: Sparkles },
] as const;

/** Счётчик. В HTML сразу стоит итоговое число — его видят поисковики. */
function Counter({ to, suffix }: { to: number; suffix: string }) {
  const [val, setVal] = useState(to);
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        const duration = 1400;
        const start = performance.now();
        const tick = (now: number) => {
          const p = Math.min(Math.max(now - start, 0) / duration, 1);
          setVal(Math.floor(to * (1 - Math.pow(1 - p, 3))));
          if (p < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [to]);
  return (
    <span ref={ref}>
      {val}
      {suffix}
    </span>
  );
}

export function Why() {
  const { t, l } = useI18n();
  return (
    <section id="why" className="relative section-space">
      <div className="site-container">
        <SectionTitle eyebrow={t.why.eyebrow} title={t.why.title} />

        <div className="section-grid grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map(({ id, icon: Icon }, i) => (
            <Reveal key={id} delay={i * 0.05} className="h-full">
              <div className="group grid h-full min-w-0 grid-cols-[auto_minmax(0,1fr)] gap-3 sm:gap-4 rounded-3xl border border-border/60 bg-card p-5 sm:p-6 shadow-soft transition-all hover:-translate-y-1 hover:border-primary/40">
                <div className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-secondary text-secondary-foreground transition-transform group-hover:scale-110">
                  <Icon className="h-5 w-5 shrink-0" />
                </div>
                <div>
                  <h3 className="font-semibold">{t.why.items[id].title}</h3>
                  <p className="text-sm text-muted-foreground">{t.why.items[id].text}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {stats.length > 0 && (
          <Reveal className="section-grid grid grid-cols-2 gap-x-3 gap-y-8 rounded-[2rem] bg-gradient-cta p-5 sm:p-8 text-primary-foreground shadow-glow lg:grid-cols-[repeat(auto-fit,minmax(12rem,1fr))] lg:p-12">
            {stats.map((s) => (
              <div key={s.label.ru} className="text-center max-lg:last:odd:col-span-2">
                <div className="text-3xl font-extrabold tabular-nums sm:text-4xl lg:text-5xl">
                  <Counter to={s.value} suffix={s.suffix} />
                </div>
                <div className="mt-1 text-sm text-primary-foreground/85">{l(s.label)}</div>
              </div>
            ))}
          </Reveal>
        )}
      </div>
    </section>
  );
}
