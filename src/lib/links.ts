import { contacts } from "@/config/contacts";
import type { Language } from "@/i18n/types";

const digits = (phone: string) => phone.replace(/\D/g, "");

export const telHref = (phone: string) => `tel:+${digits(phone)}`;
export const primaryPhone = contacts.phones[0];
export const telegramHref = contacts.telegram || null;
export const whatsappHref = contacts.whatsapp ? `https://wa.me/${digits(contacts.whatsapp)}` : null;

const point = contacts.coordinates && `${contacts.coordinates.lat},${contacts.coordinates.lng}`;
const query = encodeURIComponent(contacts.mapFallbackQuery);

/** true — указаны координаты, значит, можно строить маршрут до двери клиники. */
export const hasExactLocation = point !== null;

export const googleMapsHref = point
  ? `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(point)}`
  : `https://www.google.com/maps/search/?api=1&query=${query}`;

export const yandexMapsHref = point
  ? `https://yandex.com/maps/?rtext=~${encodeURIComponent(point)}&rtt=auto`
  : `https://yandex.com/maps/?text=${query}`;

export const mapEmbedSrc = (lang: Language) =>
  `https://www.google.com/maps?q=${point ? encodeURIComponent(point) : query}&z=${point ? 17 : 13}&hl=${lang}&output=embed`;

export function fullAddress(lang: Language) {
  return [contacts.street?.[lang], contacts.city[lang]].filter(Boolean).join(", ");
}
