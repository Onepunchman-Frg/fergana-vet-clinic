import { createContext, useContext, type ReactNode } from "react";

import { site } from "@/config/site";
import en from "@/locales/en.json";
import ru from "@/locales/ru.json";
import uz from "@/locales/uz.json";

import { defaultLanguage, type Language, type Localized } from "./types";

export * from "./types";

/** Русский файл задаёт структуру: пропущенный ключ в uz/en — ошибка `bun run typecheck`. */
export type Dictionary = typeof ru;

/** 2000 → «2 000» (en: «2,000»). Без Intl, чтобы сервер и браузер совпадали. */
export function formatNumber(value: number, lang: Language) {
  return String(value).replace(/\B(?=(\d{3})+$)/g, lang === "en" ? "," : "\u00a0");
}

/** Подставляет общие значения из config/site.ts вместо {clinic}, {years} и {pets}. */
export function fillPlaceholders(text: string, lang: Language) {
  return text
    .replaceAll("{clinic}", site.name[lang])
    .replaceAll("{years}", String(site.yearsOfExperience))
    .replaceAll("{pets}", formatNumber(site.petsPerYear, lang));
}

function prepare<T>(node: T, lang: Language): T {
  if (typeof node === "string") return fillPlaceholders(node, lang) as T;
  if (node === null || typeof node !== "object") return node;
  return Object.fromEntries(
    Object.entries(node).map(([key, value]) => [key, prepare(value, lang)]),
  ) as T;
}

export const dictionaries: Record<Language, Dictionary> = {
  ru: prepare(ru, "ru"),
  uz: prepare(uz, "uz"),
  en: prepare(en, "en"),
};

const LanguageContext = createContext<Language>(defaultLanguage);

export function LanguageProvider({ lang, children }: { lang: Language; children: ReactNode }) {
  return <LanguageContext.Provider value={lang}>{children}</LanguageContext.Provider>;
}

/** t — тексты интерфейса, l — выбор языка для записей из src/data и src/config. */
export function useI18n() {
  const lang = useContext(LanguageContext);
  return {
    lang,
    t: dictionaries[lang],
    l: (text: Localized) => fillPlaceholders(text[lang], lang),
  };
}
