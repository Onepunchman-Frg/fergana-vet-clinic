import { CalendarCheck, HandHeart, Medal, Microscope, Stethoscope } from "lucide-react";

import { images } from "@/config/images";
import { site } from "@/config/site";
import { useI18n } from "@/i18n";

import { CardPrints } from "./AnimalPrint";
import { Eyebrow, Reveal } from "./shared";
import { SiteImage } from "./SiteImage";

const features = [
  { id: "care", icon: HandHeart },
  { id: "experience", icon: Medal },
  { id: "technology", icon: Microscope },
  { id: "speed", icon: CalendarCheck },
] as const;

export function About() {
  const { t, l } = useI18n();
  return (
    <section id="about" className="relative section-space">
      <div className="site-container">
        <div className="grid min-w-0 items-center gap-10 lg:grid-cols-2 lg:gap-12">
          <Reveal className="relative">
            <div className="relative aspect-square sm:aspect-[4/3] lg:aspect-square w-full overflow-hidden rounded-[2rem] shadow-soft">
              <SiteImage
                src={images.about.src}
                alt={l(images.about.alt)}
                sizes="(min-width: 1280px) 584px, (min-width: 1024px) 48vw, 100vw"
                className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>
            <div className="absolute bottom-4 right-4 glass rounded-2xl p-4 sm:p-5 shadow-glow max-w-[220px]">
              <div className="text-4xl font-extrabold bg-linear-to-br from-heading-start to-heading-end bg-clip-text text-transparent">
                {site.yearsOfExperience}+
              </div>
              <div className="text-sm text-muted-foreground">{t.about.experience}</div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <Eyebrow icon={Stethoscope} text={t.about.eyebrow} />
            <h2 className="mt-4 font-display about-title font-bold">{t.about.title}</h2>
            <p className="mt-4 text-lg text-muted-foreground">{t.about.lead}</p>
            <p className="mt-4 text-muted-foreground leading-relaxed">{t.about.text}</p>

            <div className="mt-8 grid gap-4 min-[390px]:grid-cols-2">
              {features.map(({ id, icon: Icon }, i) => (
                <div
                  key={id}
                  className="group relative overflow-hidden rounded-2xl border border-border/60 bg-card p-4 shadow-soft transition-all hover:-translate-y-1 hover:border-primary/40"
                >
                  <CardPrints index={i} single />
                  <Icon
                    className="relative h-6 w-6 text-primary transition-transform group-hover:scale-110"
                    strokeWidth={1.75}
                  />
                  <h3 className="relative mt-2 font-semibold">{t.about.features[id].title}</h3>
                  <p className="relative text-sm text-muted-foreground">
                    {t.about.features[id].text}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
