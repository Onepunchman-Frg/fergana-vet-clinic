import {
  Activity,
  FlaskConical,
  HeartPulse,
  Scan,
  Stethoscope,
  Syringe,
  type LucideIcon,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { services, type ServiceIcon } from "@/data/services";
import { useI18n } from "@/i18n";

import { PriceList } from "./PriceList";
import { Reveal, SectionTitle } from "./shared";

export const serviceIcons: Record<ServiceIcon, LucideIcon> = {
  treatment: Stethoscope,
  vaccine: Syringe,
  surgery: HeartPulse,
  lab: FlaskConical,
  xray: Scan,
  ultrasound: Activity,
};

export function Services() {
  const { t, l } = useI18n();
  return (
    <section id="services" className="relative section-space bg-gradient-soft">
      <div className="site-container">
        <SectionTitle
          eyebrow={t.services.eyebrow}
          title={t.services.title}
          subtitle={t.services.text}
        />

        <div className="section-grid grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => {
            const Icon = serviceIcons[service.icon];
            return (
              <Reveal key={service.icon} delay={i * 0.06} className="h-full">
                <div className="group relative h-full overflow-hidden rounded-3xl border border-border/60 bg-card p-5 sm:p-7 shadow-soft transition-all duration-500 hover:-translate-y-2 hover:shadow-glow hover:border-primary/40">
                  <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-gradient-cta opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-30" />
                  <div className="relative">
                    <div className="grid h-14 w-14 place-items-center rounded-2xl bg-gradient-cta text-primary-foreground shadow-soft transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6">
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="mt-5 text-xl font-bold">{l(service.title)}</h3>
                    <p className="mt-2 text-muted-foreground">{l(service.description)}</p>
                    <Button
                      asChild
                      variant="link"
                      className="mt-5 h-auto justify-start p-0 font-semibold text-primary [@media(hover:hover)]:opacity-0 transition-opacity group-hover:opacity-100 group-focus-within:opacity-100"
                    >
                      <a href="#contact">
                        {t.common.book}{" "}
                        <span
                          aria-hidden="true"
                          className="transition-transform group-hover:translate-x-1"
                        >
                          →
                        </span>
                      </a>
                    </Button>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>

        <PriceList />
      </div>
    </section>
  );
}
