export type SocialNetwork = "instagram" | "telegram" | "facebook" | "youtube";

/**
 * ⚠️ ЗАПОЛНИТЬ: полные ссылки, начиная с https://
 * Пустая строка = иконка не показывается. WhatsApp настраивается в contacts.ts.
 */
export const socialLinks: Record<SocialNetwork, string> = {
  instagram: "https://www.instagram.com/vetdrabdulaziz",
  telegram: "https://t.me/veterinaryclinicdrabdulaziz",
  facebook: "https://www.facebook.com/Vetdrabdulaziz",
  youtube: "",
};
