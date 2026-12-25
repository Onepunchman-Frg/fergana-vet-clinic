import { ExternalLink, Quote, Star } from "lucide-react";

import { contacts } from "@/config/contacts";
import { positiveReviews } from "@/data/reviews";
import { useI18n } from "@/i18n";

import { Reveal, SectionTitle } from "./shared";

const businessLinks = [
  { source: "google" as const, href: contacts.googleBusinessUrl },
  { source: "yandex" as const, href: contacts.yandexBusinessUrl },
].filter((link) => link.href);

/** Раздел скрыт, пока нет ни отзывов, ни ссылок на карточки клиники в картах. */
export const hasReviewsSection = positiveReviews.length > 0 || businessLinks.length > 0;

export function Reviews() {
  const { t } = useI18n();
  if (!hasReviewsSection) return null;

  return (
    <section id="reviews" className="relative section-space">
      <div className="site-container">
        <SectionTitle eyebrow={t.reviews.eyebrow} title={t.reviews.title} />

        {positiveReviews.length > 0 && (
          <div className="section-grid grid gap-6 md:grid-cols-2">
            {positiveReviews.map((review, i) => (
              <Reveal key={`${review.author}-${review.date}`} delay={(i % 4) * 0.08}>
                <figure className="relative flex h-full flex-col overflow-hidden rounded-3xl border border-border/60 bg-card p-5 sm:p-7 shadow-soft transition-all hover:-translate-y-1 hover:shadow-glow">
                  <Quote className="absolute right-6 top-6 h-10 w-10 text-primary/15" />
                  <div
                    role="img"
                    aria-label={t.reviews.rating.replace("{rating}", String(review.rating))}
                    className="flex gap-1 text-rating"
                  >
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        className={`h-4 w-4 ${star <= review.rating ? "fill-current" : "opacity-40"}`}
                      />
                    ))}
                  </div>
                  <blockquote
                    lang={review.language}
                    className="mt-4 grow whitespace-pre-line text-foreground/90 leading-relaxed"
                  >
                    {review.text}
                  </blockquote>
                  <figcaption className="mt-6 grid grid-cols-[auto_minmax(0,1fr)] items-center gap-3">
                    <span
                      aria-hidden="true"
                      className="grid h-11 w-11 place-items-center rounded-full bg-gradient-cta text-sm font-bold uppercase text-primary-foreground"
                    >
                      {review.author.slice(0, 1)}
                    </span>
                    <div>
                      <div className="font-semibold">{review.author}</div>
                      <div className="text-xs text-muted-foreground">
                        <time dateTime={review.date}>
                          {review.date.split("-").reverse().join(".")}
                        </time>
                        {" · "}
                        <a
                          href={review.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="underline underline-offset-2 hover:text-foreground"
                        >
                          {t.reviews.source[review.source]}
                        </a>
                      </div>
                    </div>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        )}

        {businessLinks.length > 0 && (
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            {businessLinks.map(({ source, href }) => (
              <a
                key={source}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-6 py-3 text-sm font-semibold shadow-soft transition-all hover:border-primary/40"
              >
                {t.reviews.all[source]}
                <ExternalLink className="h-4 w-4 shrink-0" />
              </a>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
