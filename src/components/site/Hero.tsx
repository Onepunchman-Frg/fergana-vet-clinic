import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import {
  Activity,
  Award,
  Calendar,
  HeartPulse,
  PawPrint,
  Phone,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { useRef } from "react";

import { images } from "@/config/images";
import { useI18n } from "@/i18n";
import { primaryPhone, telHref } from "@/lib/links";

import { Accent } from "./shared";

const badges = [
  { id: "experience", icon: Award },
  { id: "equipment", icon: Activity },
  { id: "care", icon: HeartPulse },
] as const;

/*
 * Первый экран анимируется через CSS, а не через framer-motion:
 * так он виден сразу, не дожидаясь загрузки JavaScript.
 */
export function Hero() {
  const { t, l } = useI18n();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const reducedMotion = useReducedMotion();
  const y = useTransform(scrollYProgress, [0, 1], [0, 50]);

  return (
    <section
      id="top"
      ref={ref}
      className="relative isolate overflow-hidden pt-32 pb-16 sm:pb-20 lg:pt-40 lg:pb-28"
    >
      {/* gradient background */}
      <div className="absolute inset-0 -z-10 bg-gradient-hero" />
      <div className="absolute -top-32 -left-32 -z-10 h-[28rem] w-[28rem] rounded-full bg-hero-mist blur-3xl animate-float-slow" />
      <div className="absolute -bottom-40 -right-20 -z-10 h-[32rem] w-[32rem] rounded-full bg-hero-leaf blur-3xl animate-float-reverse" />
      <div className="absolute top-1/3 right-1/4 -z-10 h-72 w-72 rounded-full bg-hero-sky blur-3xl animate-float-slow" />

      <div className="site-container">
        <div className="grid min-w-0 items-center gap-10 lg:grid-cols-2 lg:gap-12">
          <div className="min-w-0 animate-in slide-in-from-bottom-8 duration-700">
            <span className="inline-flex max-w-full items-center gap-2 rounded-full glass px-3 py-2 text-xs font-medium text-foreground/80">
              <Sparkles className="h-3.5 w-3.5 shrink-0 text-primary" />
              {t.hero.badge}
            </span>

            <h1 className="hero-title mt-6 text-balance font-display font-extrabold">
              <Accent
                text={t.hero.title}
                render={(part) => (
                  <span className="relative">
                    <span className="relative z-10 bg-linear-to-r from-heading-start to-heading-end bg-clip-text text-transparent">
                      {part}
                    </span>
                    <span className="absolute inset-x-0 bottom-1 h-3 -z-0 bg-heading-highlight rounded" />
                  </span>
                )}
              />
            </h1>

            <p className="mt-6 max-w-xl text-lg text-muted-foreground text-balance">
              {t.hero.text}
            </p>

            <div className="hero-actions mt-8 grid gap-3 sm:flex sm:flex-wrap">
              <a
                href={telHref(primaryPhone)}
                className="group inline-flex items-center gap-2 rounded-full bg-gradient-cta px-6 py-3.5 text-sm font-semibold text-primary-foreground shadow-soft transition-all hover:shadow-glow hover:scale-[1.03]"
              >
                <Phone className="h-4 w-4 transition-transform group-hover:rotate-12" />
                {t.hero.call}
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full glass px-6 py-3.5 text-sm font-semibold text-foreground shadow-soft transition-all hover:scale-[1.03]"
              >
                <Calendar className="h-4 w-4" />
                {t.hero.book}
              </a>
            </div>

            <div className="trust-badges mt-10 grid min-w-0 grid-cols-3 gap-2 sm:gap-3 max-w-xl">
              {badges.map(({ id, icon: Icon }) => (
                <div
                  key={id}
                  className="glass min-w-0 rounded-2xl px-1 py-3 sm:px-3 text-center shadow-soft transition-transform hover:-translate-y-1"
                >
                  <Icon className="mx-auto h-5 w-5 text-primary" />
                  <div className="mt-1.5 text-[11px] sm:text-sm font-bold leading-tight">
                    {t.hero.badges[id].title}
                  </div>
                  <div className="text-[11px] text-muted-foreground">{t.hero.badges[id].text}</div>
                </div>
              ))}
            </div>
          </div>

          <motion.div
            style={{ y: reducedMotion ? 0 : y }}
            className="relative mx-auto w-full max-w-2xl lg:max-w-none"
          >
            <div className="relative aspect-[4/3] lg:aspect-[5/6] w-full overflow-hidden rounded-[2rem] shadow-glow">
              <img
                src={images.hero.src}
                alt={l(images.hero.alt)}
                width={1600}
                height={900}
                fetchPriority="high"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-linear-to-t from-image-shade to-transparent" />
            </div>

            <div className="absolute left-3 top-4 glass rounded-2xl p-3 shadow-soft sm:left-4">
              <div className="flex items-center gap-2">
                <div className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-pet-badge">
                  <PawPrint className="h-4 w-4 text-pet-badge-foreground" />
                </div>
                <div>
                  <div className="text-xs text-muted-foreground">{t.hero.petsCard.label}</div>
                  <div className="text-sm font-bold">{t.hero.petsCard.value}</div>
                </div>
              </div>
            </div>

            <div className="absolute right-3 bottom-4 glass rounded-2xl p-3 shadow-soft sm:right-4">
              <div className="flex items-center gap-2">
                <div className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-safety-badge">
                  <ShieldCheck className="h-4 w-4 text-safety-badge-foreground" />
                </div>
                <div>
                  <div className="text-xs text-muted-foreground">{t.hero.safetyCard.label}</div>
                  <div className="text-sm font-bold">{t.hero.safetyCard.value}</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
