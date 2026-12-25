import type { Localized } from "@/i18n/types";

export interface SiteImage {
  /** Путь от папки public, например "/images/gallery/clinic.webp". */
  src: string;
  alt: Localized;
}

/**
 * ⚠️ Все фото сейчас — иллюстрации, а не снимки клиники. Замените на настоящие:
 * положите файл в public/images/… и укажите здесь путь и описание.
 * Рекомендуемый размер: до 1600 px по длинной стороне, до 200 КБ, формат webp или jpg.
 */
export const images = {
  hero: {
    src: "/images/general/hero.webp",
    alt: {
      ru: "Ветеринар держит щенка и кошку",
      uz: "Veterinar kuchukcha va mushukni ushlab turibdi",
      en: "Veterinarian holding a puppy and a cat",
    },
  } satisfies SiteImage,

  about: {
    src: "/images/gallery/care.webp",
    alt: {
      ru: "Ветеринар обнимает собаку",
      uz: "Veterinar itni quchoqlab turibdi",
      en: "Veterinarian hugging a dog",
    },
  } satisfies SiteImage,

  /** Картинка для превью ссылки в мессенджерах: ровно 1200×630, только jpg или png. */
  socialPreview: "/images/general/og.jpg",
};

export interface GalleryImage extends SiteImage {
  /** "large" — плитка 2×2, "wide" — 2×1, без поля — обычная. */
  size?: "large" | "wide";
}

export const gallery: GalleryImage[] = [
  {
    src: "/images/gallery/clinic.webp",
    size: "large",
    alt: { ru: "Интерьер клиники", uz: "Klinika interyeri", en: "Clinic interior" },
  },
  {
    src: "/images/gallery/exam.webp",
    alt: { ru: "Осмотр питомца", uz: "Hayvonni ko‘rikdan o‘tkazish", en: "Pet examination" },
  },
  {
    src: "/images/gallery/pets.webp",
    alt: { ru: "Счастливые питомцы", uz: "Baxtli uy hayvonlari", en: "Happy pets" },
  },
  {
    src: "/images/gallery/diagnostic.webp",
    size: "wide",
    alt: {
      ru: "Диагностическое оборудование",
      uz: "Diagnostika uskunalari",
      en: "Diagnostic equipment",
    },
  },
  {
    src: "/images/gallery/care.webp",
    size: "wide",
    alt: { ru: "Забота о питомце", uz: "Hayvonga g‘amxo‘rlik", en: "Caring for a pet" },
  },
  {
    src: "/images/gallery/small-pets.webp",
    size: "wide",
    alt: { ru: "Маленькие питомцы", uz: "Kichik uy hayvonlari", en: "Small pets" },
  },
];
