import { ChevronDown } from "lucide-react";

import { services, type Price } from "@/data/services";
import { formatNumber, useI18n, type Dictionary, type Language } from "@/i18n";

import { Reveal } from "./shared";

function formatPrice(price: Price, t: Dictionary, lang: Language) {
  if (price === null) return t.prices.onRequest;
  const money = (value: number) => `${formatNumber(value, lang)}\u00a0${t.prices.currency}`;
  if (typeof price === "number") return money(price);
  if (price.to === undefined) return t.prices.from.replace("{price}", money(price.from));
  return `${formatNumber(price.from, lang)} – ${money(price.to)}`;
}

/** Прайс-лист: категории — это услуги из src/data/services.ts. */
export function PriceList() {
  const { t, l, lang } = useI18n();
  const categories = services.filter((service) => service.prices.length > 0);
  if (categories.length === 0) return null;

  return (
    <div id="prices" className="price-list mx-auto max-w-4xl">
      <Reveal className="text-center">
        <h3 className="font-display about-title font-bold">{t.prices.title}</h3>
        <p className="mt-3 text-muted-foreground text-balance">{t.prices.text}</p>
      </Reveal>

      <Reveal className="mt-8 divide-y divide-border overflow-hidden rounded-3xl border border-border/60 bg-card shadow-soft">
        {categories.map((category) => (
          <details key={category.icon} open className="group">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-3 bg-muted/50 px-5 py-4 transition-colors hover:bg-muted sm:px-7 [&::-webkit-details-marker]:hidden">
              <h4 className="font-bold">{l(category.title)}</h4>
              <ChevronDown className="h-5 w-5 shrink-0 text-primary transition-transform group-open:rotate-180" />
            </summary>
            <ul className="divide-y divide-border/60 px-5 sm:px-7">
              {category.prices.map((item) => (
                <li
                  key={item.name.ru}
                  className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 py-4"
                >
                  <div className="min-w-0">
                    <div className="font-medium">{l(item.name)}</div>
                    {item.description && (
                      <p className="text-sm text-muted-foreground">{l(item.description)}</p>
                    )}
                    {item.note && (
                      <p className="text-xs text-muted-foreground italic">{l(item.note)}</p>
                    )}
                  </div>
                  <div
                    className={
                      item.price === null
                        ? "text-sm text-muted-foreground"
                        : "font-bold tabular-nums"
                    }
                  >
                    {formatPrice(item.price, t, lang)}
                  </div>
                </li>
              ))}
            </ul>
          </details>
        ))}
      </Reveal>
    </div>
  );
}
