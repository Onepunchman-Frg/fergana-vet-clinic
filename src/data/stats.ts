import { site } from "@/config/site";
import type { Localized } from "@/i18n/types";

export interface Stat {
  value: number;
  suffix: string;
  label: Localized;
}

/** Цифры на зелёной плашке. Указывайте только то, что можете подтвердить. */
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
    value: 7,
    suffix: "/7",
    label: { ru: "без выходных", uz: "dam olish kunlarisiz", en: "open every day" },
  },
];
