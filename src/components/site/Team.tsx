import { GraduationCap } from "lucide-react";

import { publishedStaff } from "@/data/staff";
import { useI18n } from "@/i18n";

import { AnimalPrint } from "./AnimalPrint";
import { Reveal, SectionTitle } from "./shared";
import { SiteImage } from "./SiteImage";

export function Team() {
  const { t, l } = useI18n();
  if (publishedStaff.length === 0) return null;

  return (
    <section id="team" className="relative section-space bg-gradient-soft">
      <div className="site-container">
        <SectionTitle eyebrow={t.team.eyebrow} title={t.team.title} />

        <div className="section-grid flex flex-wrap justify-center gap-6">
          {publishedStaff.map((member, i) => (
            <Reveal
              key={member.name.ru}
              delay={i * 0.06}
              className="w-full max-w-sm sm:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)]"
            >
              <article className="flex h-full flex-col overflow-hidden rounded-3xl border border-border/60 bg-card shadow-soft transition-all duration-500 hover:-translate-y-1 hover:shadow-glow">
                <div className="aspect-[4/3] w-full shrink-0 overflow-hidden bg-gradient-hero">
                  {member.photo ? (
                    <SiteImage
                      src={member.photo}
                      alt={`${l(member.name)} — ${l(member.position)}`}
                      sizes="(min-width: 1280px) 384px, (min-width: 640px) 50vw, 100vw"
                      className="h-full w-full object-cover object-top"
                    />
                  ) : (
                    <div className="grid h-full w-full place-items-center">
                      <AnimalPrint animal="cat" className="h-20 w-20 text-primary/35" />
                    </div>
                  )}
                </div>
                <div className="p-5 sm:p-6">
                  <h3 className="text-xl font-bold">{l(member.name)}</h3>
                  <p className="mt-1 text-sm font-semibold text-contact-link">
                    {l(member.position)}
                  </p>
                  <p className="mt-3 text-muted-foreground">{l(member.bio)}</p>
                  {member.experience && (
                    <p className="mt-3 text-sm font-medium">{l(member.experience)}</p>
                  )}
                  {member.qualifications && member.qualifications.length > 0 && (
                    <div className="mt-4 border-t border-border/60 pt-4">
                      <h4 className="flex items-center gap-2 text-sm font-semibold">
                        <GraduationCap className="h-4 w-4 shrink-0 text-primary" />
                        {t.team.qualifications}
                      </h4>
                      <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-muted-foreground">
                        {member.qualifications.map((item) => (
                          <li key={item.ru}>{l(item)}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
