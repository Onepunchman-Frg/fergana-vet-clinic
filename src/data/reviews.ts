export interface Review {
  /** Имя автора — как в оригинале. */
  author: string;
  rating: 1 | 2 | 3 | 4 | 5;
  /** Текст дословно, на языке оригинала. Не переводить и не исправлять. */
  text: string;
  /** Язык оригинала. */
  language: "ru" | "uz" | "en";
  source: "google" | "yandex";
  /** Ссылка на отзыв или на карточку клиники. */
  url: string;
  /** Дата публикации: "ГГГГ-ММ-ДД". */
  date: string;
}

/**
 * Только настоящие отзывы из Google Maps и Яндекс Карт.
 * ⚠️ ЗАПОЛНИТЬ: пока список пуст и нет ссылок на карточки в config/contacts.ts,
 * раздел «Отзывы» и пункт меню скрыты.
 *
 * Шаблон:
 * {
 *   author: "Имя автора",
 *   rating: 5,
 *   text: "Текст отзыва дословно",
 *   language: "ru",
 *   source: "google",
 *   url: "https://maps.app.goo.gl/…",
 *   date: "2026-01-31",
 * },
 */
export const reviews: Review[] = [];

/** На сайт попадают только оценки 4 и 5. */
export const positiveReviews = reviews.filter((review) => review.rating >= 4);
