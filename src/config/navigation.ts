/**
 * Пункты меню и их порядок. Названия — в src/locales/*.json, раздел "nav".
 * «reviews» скрывается сам, пока нет отзывов и ссылок на карты.
 */
export const navigation = [
  "about",
  "services",
  "prices",
  "why",
  "team",
  "gallery",
  "reviews",
  "contact",
] as const;

export type NavId = (typeof navigation)[number];
