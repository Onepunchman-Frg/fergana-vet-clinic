export const languages = ["ru", "uz", "en"] as const;
export type Language = (typeof languages)[number];
export const defaultLanguage: Language = "ru";

/** Текст на всех языках сайта. */
export type Localized = Record<Language, string>;

/** Адрес главной страницы на нужном языке: /, /uz/, /en/. */
export function languagePath(lang: Language) {
  return lang === defaultLanguage ? "/" : `/${lang}/`;
}

export function languageFromPath(pathname: string): Language {
  const segment = pathname.split("/")[1];
  return languages.find((lang) => lang === segment) ?? defaultLanguage;
}
