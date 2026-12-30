import type { Localized } from "@/i18n/types";

export type ServiceIcon = "treatment" | "vaccine" | "surgery" | "lab" | "xray" | "ultrasound";

/**
 * Цена в сумах:
 *   null                       → «Цена по запросу»
 *   100000                     → «100 000 сум»
 *   { from: 100000 }           → «от 100 000 сум»
 *   { from: 100000, to: 200000 } → «100 000 – 200 000 сум»
 */
export type Price = null | number | { from: number; to?: number };

export interface PriceItem {
  name: Localized;
  description?: Localized;
  price: Price;
  /** Примечание мелким шрифтом, например «без учёта анализов». */
  note?: Localized;
}

export interface Service {
  icon: ServiceIcon;
  title: Localized;
  description: Localized;
  /** Цены внутри карточки. Пустой список = карточка без цен. Больше пяти — часть свернётся. */
  prices: PriceItem[];
}

/**
 * Услуги и цены в одном месте: цены показываются в карточке услуги.
 * ⚠️ ЗАПОЛНИТЬ: где стоит null («Цена по запросу»), впишите настоящую цену.
 */
export const services: Service[] = [
  {
    icon: "treatment",
    title: { ru: "Лечение", uz: "Davolash", en: "Treatment" },
    description: {
      ru: "Терапия заболеваний у животных всех видов и возрастов.",
      uz: "Barcha turdagi va yoshdagi hayvonlar kasalliklarini davolash.",
      en: "Medical treatment for animals of all species and ages.",
    },
    prices: [
      {
        name: {
          ru: "Терапия заболеваний",
          uz: "Kasalliklarni davolash",
          en: "Medical treatment",
        },
        price: null,
      },
    ],
  },
  {
    icon: "vaccine",
    title: { ru: "Вакцинация", uz: "Emlash", en: "Vaccination" },
    description: {
      ru: "Полный спектр прививок по индивидуальному графику.",
      uz: "Individual jadval asosida barcha turdagi emlashlar.",
      en: "A full range of vaccinations on an individual schedule.",
    },
    prices: [
      {
        name: { ru: "Прививка", uz: "Emlash", en: "Vaccination" },
        price: { from: 180000, to: 280000 },
      },
    ],
  },
  {
    icon: "surgery",
    title: { ru: "Хирургия", uz: "Jarrohlik", en: "Surgery" },
    description: {
      ru: "Плановые и срочные операции в стерильных условиях.",
      uz: "Steril sharoitda rejali va shoshilinch operatsiyalar.",
      en: "Planned and urgent operations in sterile conditions.",
    },
    prices: [
      {
        name: { ru: "Плановая операция", uz: "Rejali operatsiya", en: "Planned operation" },
        price: null,
      },
      {
        name: { ru: "Срочная операция", uz: "Shoshilinch operatsiya", en: "Urgent operation" },
        price: null,
      },
    ],
  },
  {
    icon: "lab",
    title: {
      ru: "Лабораторная диагностика",
      uz: "Laboratoriya diagnostikasi",
      en: "Laboratory diagnostics",
    },
    description: {
      ru: "Анализы крови, мочи и других показателей.",
      uz: "Qon, siydik va boshqa ko‘rsatkichlar tahlili.",
      en: "Blood, urine and other tests.",
    },
    prices: [
      { name: { ru: "Анализ крови", uz: "Qon tahlili", en: "Blood test" }, price: null },
      { name: { ru: "Анализ мочи", uz: "Siydik tahlili", en: "Urine test" }, price: null },
    ],
  },
  {
    icon: "xray",
    title: { ru: "Рентген", uz: "Rentgen", en: "X-ray" },
    description: {
      ru: "Цифровой рентген для точной визуализации.",
      uz: "Aniq tasvir uchun raqamli rentgen.",
      en: "Digital X-ray for precise imaging.",
    },
    prices: [{ name: { ru: "Рентген", uz: "Rentgen", en: "X-ray" }, price: { from: 100000 } }],
  },
  {
    icon: "ultrasound",
    title: { ru: "УЗИ", uz: "UTT (ultratovush tekshiruvi)", en: "Ultrasound" },
    description: {
      ru: "Безболезненная и точная ультразвуковая диагностика.",
      uz: "Og‘riqsiz va aniq ultratovush diagnostikasi.",
      en: "Painless and accurate ultrasound diagnostics.",
    },
    prices: [
      {
        name: { ru: "УЗИ", uz: "Ultratovush tekshiruvi", en: "Ultrasound examination" },
        price: { from: 100000 },
      },
    ],
  },
];
