import { site } from "@/config/site";
import type { Localized } from "@/i18n/types";

export interface Stat {
  value: number;
  suffix: string;
  label: Localized;
}

/** ⚠️ ПРОВЕРИТЬ: цифры перенесены со старой версии сайта. Неподтверждённые удалите. */
export const stats: Stat[] = [
  {
    value: site.yearsOfExperience,
    suffix: "+",
    label: { ru: "лет практики", uz: "yillik amaliyot", en: "years of practice" },
  },
  {
    value: site.petsPerYear,
    suffix: "+",
    label: { ru: "питомцев в год", uz: "hayvon har yili", en: "pets a year" },
  },
  {
    value: 98,
    suffix: "%",
    label: { ru: "довольных клиентов", uz: "mamnun mijozlar", en: "satisfied clients" },
  },
  {
    value: 24,
    suffix: "/7",
    label: {
      ru: "поддержка по телефону",
      uz: "telefon orqali yordam",
      en: "phone support",
    },
  },
];
