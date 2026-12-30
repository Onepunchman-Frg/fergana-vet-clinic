import { ChevronDown } from "lucide-react";

import type { Price, PriceItem, Service } from "@/data/services";
import { formatNumber, useI18n, type Dictionary, type Language } from "@/i18n";

/** Сколько цен видно в карточке сразу. Остальные — под кнопкой «Ещё цены». */
const VISIBLE = 4;

function formatPrice(price: Price, t: Dictionary, lang: Language) {
  if (price === null) return t.prices.onRequest;
  const money = (value: number) => `${formatNumber(value, lang)}\u00a0${t.prices.currency}`;
  if (typeof price === "number") return money(price);
  if (price.to === undefined) return t.prices.from.replace("{price}", money(price.from));
  return `${formatNumber(price.from, lang)} – ${money(price.to)}`;
}

/** Цены внутри карточки услуги. Данные — src/data/services.ts. */
export function ServicePrices({ service }: { service: Service }) {
  const { t, l, lang } = useI18n();
  const { prices } = service;
  if (prices.length === 0) return <div className="mt-auto" />;

  // Одну лишнюю строку не прячем: кнопка заняла бы столько же места.
  const visible = prices.length > VISIBLE + 1 ? prices.slice(0, VISIBLE) : prices;
  const hidden = prices.slice(visible.length);

  const row = (item: PriceItem) => (
    <li
      key={item.name.ru}
      className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5 py-2.5"
    >
      <div className="min-w-0">
        <div className="text-sm">
          {/* «Рентген — Рентген» не повторяем. */}
          {l(item.name) === l(service.title) ? t.prices.cost : l(item.name)}
        </div>
        {item.description && <p className="text-xs text-muted-foreground">{l(item.description)}</p>}
        {item.note && <p className="text-xs text-muted-foreground italic">{l(item.note)}</p>}
      </div>
      <div
        className={item.price === null ? "text-sm text-muted-foreground" : "font-bold tabular-nums"}
      >
        {formatPrice(item.price, t, lang)}
      </div>
    </li>
  );

  return (
    <div className="mt-auto w-full pt-5">
      <ul className="divide-y divide-border/60 border-y border-border/60">{visible.map(row)}</ul>
      {hidden.length > 0 && (
        <details className="group/more">
          <summary className="flex cursor-pointer list-none items-center gap-1.5 py-2.5 text-sm font-semibold text-primary [&::-webkit-details-marker]:hidden">
            {t.prices.more} ({hidden.length})
            <ChevronDown className="h-4 w-4 transition-transform group-open/more:rotate-180" />
          </summary>
          <ul className="divide-y divide-border/60 border-y border-border/60">{hidden.map(row)}</ul>
        </details>
      )}
    </div>
  );
}
