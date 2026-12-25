import { ChevronDown } from "lucide-react";

import { faq } from "@/data/faq";
import { useI18n } from "@/i18n";

import { Reveal, SectionTitle } from "./shared";

export function Faq() {
  const { t, l } = useI18n();
  if (faq.length === 0) return null;

  return (
    <section id="faq" className="relative section-space pb-0!">
      <div className="site-container">
        <SectionTitle eyebrow={t.faq.eyebrow} title={t.faq.title} />
        <Reveal className="section-grid mx-auto max-w-3xl space-y-3">
          {faq.map((item) => (
            <details
              key={item.question.ru}
              className="group rounded-2xl border border-border/60 bg-card shadow-soft"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-3 p-5 [&::-webkit-details-marker]:hidden">
                <h3 className="font-semibold">{l(item.question)}</h3>
                <ChevronDown className="h-5 w-5 shrink-0 text-primary transition-transform group-open:rotate-180" />
              </summary>
              <p className="px-5 pb-5 text-muted-foreground">{l(item.answer)}</p>
            </details>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
