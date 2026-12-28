import type { Localized } from "@/i18n/types";

export interface StaffMember {
  /** false = карточка не видна на сайте. */
  published: boolean;
  name: Localized;
  position: Localized;
  /** Путь к фото, например "/images/staff/abdulaziz.jpg". null = значок вместо фото. */
  photo: string | null;
  bio: Localized;
  /** Опыт работы. Можно использовать {years} из config/site.ts. */
  experience?: Localized;
  /** Дипломы, курсы, специализации. */
  qualifications?: Localized[];
}

export const staff: StaffMember[] = [
  {
    published: true,
    // ⚠️ УТОЧНИТЬ: полное имя, фото, биографию и дипломы
    name: { ru: "Доктор Абдулазиз", uz: "Doktor Abdulaziz", en: "Dr. Abdulaziz" },
    position: { ru: "Ветеринарный врач", uz: "Veterinar shifokor", en: "Veterinarian" },
    photo: null,
    bio: {
      ru: "Относится к каждому питомцу как к члену семьи.",
      uz: "Har bir hayvonga oila a’zosidek munosabatda bo‘ladi.",
      en: "Treats every pet as a member of the family.",
    },
    experience: {
      ru: "Опыт работы более {years} лет",
      uz: "{years} yildan ortiq ish tajribasi",
      en: "More than {years} years of experience",
    },
    qualifications: [],
  },
  {
    // ⚠️ ШАБЛОН: скопируйте блок, заполните и поставьте published: true
    published: false,
    name: { ru: "[Имя Фамилия]", uz: "[Ism Familiya]", en: "[Full name]" },
    position: { ru: "[Должность]", uz: "[Lavozim]", en: "[Position]" },
    photo: null,
    bio: { ru: "[О сотруднике]", uz: "[Xodim haqida]", en: "[Short bio]" },
    experience: { ru: "[Опыт]", uz: "[Tajriba]", en: "[Experience]" },
    qualifications: [{ ru: "[Диплом]", uz: "[Diplom]", en: "[Qualification]" }],
  },
  {
    published: true,
    // ⚠️ УТОЧНИТЬ: полное имя, фото, биографию и дипломы
    name: { ru: "Доктор Тамара", uz: "Doktor Tamara", en: "Dr. Tamara" },
    position: { ru: "Ветеринарный врач", uz: "Veterinar shifokor", en: "Veterinarian" },
    photo: null,
    bio: {
      ru: "Относится к каждому питомцу как к члену семьи.",
      uz: "Har bir hayvonga oila a’zosidek munosabatda bo‘ladi.",
      en: "Treats every pet as a member of the family.",
    },
    experience: {
      ru: "Опыт работы более {years} лет",
      uz: "{years} yildan ortiq ish tajribasi",
      en: "More than {years} years of experience",
    },
    qualifications: [],
  },
  {
    // ⚠️ ШАБЛОН: скопируйте блок, заполните и поставьте published: true
    published: false,
    name: { ru: "[Имя Фамилия]", uz: "[Ism Familiya]", en: "[Full name]" },
    position: { ru: "[Должность]", uz: "[Lavozim]", en: "[Position]" },
    photo: null,
    bio: { ru: "[О сотруднике]", uz: "[Xodim haqida]", en: "[Short bio]" },
    experience: { ru: "[Опыт]", uz: "[Tajriba]", en: "[Experience]" },
    qualifications: [{ ru: "[Диплом]", uz: "[Diplom]", en: "[Qualification]" }],
  },
];

export const publishedStaff = staff.filter((member) => member.published);
