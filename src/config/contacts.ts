import type { Localized } from "@/i18n/types";

export type Weekday = "Mo" | "Tu" | "We" | "Th" | "Fr" | "Sa" | "Su";

export interface WorkingHours {
  from: Weekday;
  /** Последний день диапазона. Для одного дня укажите то же, что в from. */
  to: Weekday;
  /** Время в формате "09:00". */
  opens: string;
  closes: string;
}

export const contacts = {
  /** Первый номер — основной: он на всех кнопках «Позвонить». */
  phones: ["+998 95 336 66 36", "+998 90 336 66 36"],

  /**
   * Telegram для переписки: круглая кнопка и кнопка в «Контактах».
   * Сейчас это открытая группа: сообщения видят все участники. Для личной переписки
   * укажите ссылку на аккаунт или бота: https://t.me/имя. Пустая строка скрывает кнопки.
   */
  telegram: "https://t.me/veterinaryclinicdrabdulaziz",

  /** Номер WhatsApp для иконки в футере. Пустая строка скрывает её. */
  whatsapp: "+998 95 336 66 36",

  /** ⚠️ ЗАПОЛНИТЬ при наличии. Пустая строка = не показывать. */
  email: "",

  /** Город — показывается всегда. */
  city: {
    ru: "Фергана, Узбекистан",
    uz: "Farg‘ona, O‘zbekiston",
    en: "Fergana, Uzbekistan",
  } satisfies Localized,

  /**
   * ⚠️ ЗАПОЛНИТЬ: улица и дом. null = показывать только город.
   * Пример: { ru: "ул. …, 1", uz: "… ko‘chasi, 1", en: "1 … Street" }
   */
  street: {
    ru: "ул. Сахибкирана Тимура, 53",
    uz: "Sohibqiron Temur ko‘chasi, 53",
    en: "53 Sahibqiran Timur Street",
  } satisfies Localized | null,

  /**
   * ⚠️ ЗАПОЛНИТЬ: график работы. Пустой список = не показывать.
   * Пример: [{ from: "Mo", to: "Fr", opens: "09:00", closes: "18:00" }]
   */
  hours: [
    { from: "Mo", to: "Sa", opens: "10:00", closes: "23:00" },
    { from: "Su", to: "Su", opens: "11:00", closes: "18:00" },
  ] as WorkingHours[],

  /**
   * ⚠️ ЗАПОЛНИТЬ: точные координаты клиники. null = на карте только город.
   * Как узнать: правый клик по зданию в Google Maps → первая строка меню.
   * Пример формата: { lat: 40.123456, lng: 71.123456 }
   */
  coordinates: { lat: 40.37531, lng: 71.78432 } as { lat: number; lng: number } | null,

  /** Что искать на картах, пока координаты не указаны. */
  mapFallbackQuery: "Fergana, Uzbekistan",

  /** Ссылки на карточку клиники в картах («Поделиться»). Кнопки «Все отзывы». */
  googleBusinessUrl: "https://maps.app.goo.gl/HVoQWKZHSzJjzMSK9",
  yandexBusinessUrl: "https://yandex.uz/maps/-/CXxh6AkV",
};
