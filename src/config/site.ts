import type { Localized } from "@/i18n/types";

/** Главные настройки сайта. Править можно свободно, структуру (ключи) — не менять. */
export const site = {
  /**
   * Адрес сайта без слэша в конце. Используется в canonical, hreflang, sitemap.xml и og:image.
   * Если оставить пустым, они не попадут в сборку.
   */
  url: "https://vet-dr-abdulaziz.uz",

  /** Полное название: заголовок «О клинике», футер, поисковики. В переводах — {clinic}. */
  name: {
    ru: "Ветеринарная клиника Доктора Абдулазиза",
    uz: "Doktor Abdulaziz veterinariya klinikasi",
    en: "Dr. Abdulaziz Veterinary Clinic",
  } satisfies Localized,

  /** Короткое название рядом с логотипом в шапке. */
  shortName: "Dr. Abdulaziz",

  /** Картинка логотипа, например "/images/logo/logo.svg". null = значок лапки. */
  logo: null as string | null,

  /** Стаж в годах. В переводах подставляется вместо {years}. */
  yearsOfExperience: 10,

  /** Питомцев в год. В переводах подставляется вместо {pets}. */
  petsPerYear: 2000,
};
