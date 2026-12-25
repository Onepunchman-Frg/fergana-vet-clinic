import { contacts, type Weekday } from "@/config/contacts";
import { images } from "@/config/images";
import { site } from "@/config/site";
import { socialLinks } from "@/config/social-links";
import { defaultLanguage, dictionaries, languagePath, languages, type Language } from "@/i18n";

const ogLocales: Record<Language, string> = { ru: "ru_RU", uz: "uz_UZ", en: "en_US" };

const weekdays: [Weekday, string][] = [
  ["Mo", "Monday"],
  ["Tu", "Tuesday"],
  ["We", "Wednesday"],
  ["Th", "Thursday"],
  ["Fr", "Friday"],
  ["Sa", "Saturday"],
  ["Su", "Sunday"],
];

function daysBetween(from: Weekday, to: Weekday) {
  const start = weekdays.findIndex(([day]) => day === from);
  const end = weekdays.findIndex(([day]) => day === to);
  return weekdays.slice(start, end + 1).map(([, name]) => name);
}

/** JSON-LD. Незаполненные в конфигах поля не попадают в разметку. */
function structuredData(lang: Language) {
  const sameAs = [
    ...Object.values(socialLinks),
    contacts.googleBusinessUrl,
    contacts.yandexBusinessUrl,
  ].filter(Boolean);

  return {
    "@context": "https://schema.org",
    "@type": "VeterinaryCare",
    name: site.name[lang],
    description: dictionaries[lang].seo.description,
    telephone: contacts.phones,
    address: {
      "@type": "PostalAddress",
      addressLocality: contacts.city[lang].split(",")[0],
      addressCountry: "UZ",
      ...(contacts.street && { streetAddress: contacts.street[lang] }),
    },
    ...(site.url && {
      "@id": `${site.url}/#clinic`,
      url: site.url + languagePath(lang),
      image: site.url + images.socialPreview,
    }),
    ...(site.url && site.logo && { logo: site.url + site.logo }),
    ...(contacts.email && { email: contacts.email }),
    ...(contacts.coordinates && {
      geo: {
        "@type": "GeoCoordinates",
        latitude: contacts.coordinates.lat,
        longitude: contacts.coordinates.lng,
      },
    }),
    ...(contacts.hours.length > 0 && {
      openingHoursSpecification: contacts.hours.map((hours) => ({
        "@type": "OpeningHoursSpecification",
        dayOfWeek: daysBetween(hours.from, hours.to),
        opens: hours.opens,
        closes: hours.closes,
      })),
    }),
    ...(sameAs.length > 0 && { sameAs }),
  };
}

export function pageHead(lang: Language) {
  const { title, description } = dictionaries[lang].seo;
  const pageUrl = site.url + languagePath(lang);

  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: site.name[lang] },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:locale", content: ogLocales[lang] },
      { name: "twitter:card", content: "summary_large_image" },
      ...(site.url
        ? [
            { property: "og:url", content: pageUrl },
            { property: "og:image", content: site.url + images.socialPreview },
            { property: "og:image:width", content: "1200" },
            { property: "og:image:height", content: "630" },
          ]
        : []),
      { "script:ld+json": structuredData(lang) },
    ],
    links: site.url
      ? [
          { rel: "canonical", href: pageUrl },
          ...languages.map((code) => ({
            rel: "alternate",
            hrefLang: code,
            href: site.url + languagePath(code),
          })),
          {
            rel: "alternate",
            hrefLang: "x-default",
            href: site.url + languagePath(defaultLanguage),
          },
        ]
      : [],
  };
}
