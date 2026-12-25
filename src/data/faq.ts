import type { Localized } from "@/i18n/types";

export interface FaqItem {
  question: Localized;
  answer: Localized;
}

/** Вопросы и ответы. Пустой список скрывает раздел. */
export const faq: FaqItem[] = [
  {
    question: {
      ru: "Как записаться на приём?",
      uz: "Qabulga qanday yozilish mumkin?",
      en: "How do I book an appointment?",
    },
    answer: {
      ru: "Позвоните нам или напишите в WhatsApp — поможем выбрать удобное время.",
      uz: "Bizga qo‘ng‘iroq qiling yoki WhatsApp orqali yozing — qulay vaqtni tanlashga yordam beramiz.",
      en: "Call us or write on WhatsApp and we will help you choose a convenient time.",
    },
  },
  {
    question: {
      ru: "Каких животных вы лечите?",
      uz: "Qanday hayvonlarni davolaysiz?",
      en: "Which animals do you treat?",
    },
    answer: {
      ru: "Животных всех видов и возрастов.",
      uz: "Barcha turdagi va yoshdagi hayvonlarni.",
      en: "Animals of all species and ages.",
    },
  },
  {
    question: {
      ru: "Какую диагностику можно пройти в клинике?",
      uz: "Klinikada qanday diagnostikadan o‘tish mumkin?",
      en: "What diagnostics are available at the clinic?",
    },
    answer: {
      ru: "Лабораторные анализы, цифровой рентген и УЗИ.",
      uz: "Laboratoriya tahlillari, raqamli rentgen va ultratovush tekshiruvi.",
      en: "Laboratory tests, digital X-ray and ultrasound.",
    },
  },
];
