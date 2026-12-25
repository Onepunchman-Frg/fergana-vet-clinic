import { Activity, Award, Clock, HeartPulse, Stethoscope } from "lucide-react";

import { images } from "@/config/images";
import { site } from "@/config/site";
import { useI18n } from "@/i18n";

import { Eyebrow, Reveal } from "./shared";

const features = [
  { id: "care", icon: HeartPulse },
  { id: "experience", icon: Award },
  { id: "technology", icon: Activity },
  { id: "speed", icon: Clock },
] as const;

export function About() {
  const { t, l } = useI18n();
  return (
    <section id="about" className="relative section-space">
      <div className="site-container">
        <div className="grid min-w-0 items-center gap-10 lg:grid-cols-2 lg:gap-12">
          <Reveal x={-30} className="relative">
            <div className="relative aspect-square sm:aspect-[4/3] lg:aspect-square w-full overflow-hidden rounded-[2rem] shadow-soft">
              <img
                src={images.about.src}
                alt={l(images.about.alt)}
                width={1024}
                height={1024}
                loading="lazy"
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

          <Reveal x={30}>
            <Eyebrow icon={Stethoscope} text={t.about.eyebrow} />
            <h2 className="mt-4 font-display about-title font-bold">{t.about.title}</h2>
            <p className="mt-4 text-lg text-muted-foreground">{t.about.lead}</p>
            <p className="mt-4 text-muted-foreground leading-relaxed">{t.about.text}</p>

            <div className="mt-8 grid gap-4 min-[390px]:grid-cols-2">
              {features.map(({ id, icon: Icon }) => (
                <div
                  key={id}
                  className="group rounded-2xl border border-border/60 bg-card p-4 shadow-soft transition-all hover:-translate-y-1 hover:border-primary/40"
                >
                  <Icon className="h-5 w-5 text-primary transition-transform group-hover:scale-110" />
                  <h3 className="mt-2 font-semibold">{t.about.features[id].title}</h3>
                  <p className="text-sm text-muted-foreground">{t.about.features[id].text}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
