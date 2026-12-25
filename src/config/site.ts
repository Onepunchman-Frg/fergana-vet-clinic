import type { Localized } from "@/i18n/types";

/** Главные настройки сайта. Править можно свободно, структуру (ключи) — не менять. */
export const site = {
  /**
   * ⚠️ ЗАПОЛНИТЬ ПОСЛЕ ПОКУПКИ ДОМЕНА, например "https://example.uz" (без слэша в конце).
   * Пока пусто, в сборку не попадают canonical, hreflang, sitemap.xml и og:image.
   */
  url: "",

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

  /** ⚠️ ПРОВЕРИТЬ: питомцев в год (перенесено со старой версии). В переводах — {pets}. */
  petsPerYear: 2000,
};
