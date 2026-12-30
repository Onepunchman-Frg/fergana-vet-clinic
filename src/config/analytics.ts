/**
 * Счётчики посещений. Пустое значение отключает счётчик.
 * Работают только на домене из config/site.ts, чтобы не считать локальные просмотры.
 */
export const analytics = {
  /** Номер счётчика Яндекс Метрики. */
  yandexMetrikaId: "116452227",

  /** Контейнер Google Tag Manager. */
  googleTagManagerId: "GTM-NXDKPBV4",
};
