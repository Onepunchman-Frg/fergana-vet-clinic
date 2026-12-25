import type { Plugin } from "vite";

import { site } from "../src/config/site";
import { defaultLanguage, languagePath, languages } from "../src/i18n/types";
import en from "../src/locales/en.json";
import ru from "../src/locales/ru.json";
import uz from "../src/locales/uz.json";

const locales = { ru, uz, en };

function robots() {
  const lines = ["User-agent: *", "Allow: /"];
  if (site.url) lines.push("", `Sitemap: ${site.url}/sitemap.xml`);
  return lines.join("\n") + "\n";
}

function sitemap() {
  const alternates = [
    ...languages.map((lang) => [lang, languagePath(lang)]),
    ["x-default", languagePath(defaultLanguage)],
  ]
    .map(
      ([lang, path]) =>
        `    <xhtml:link rel="alternate" hreflang="${lang}" href="${site.url}${path}"/>`,
    )
    .join("\n");
  const urls = languages
    .map(
      (lang) => `  <url>\n    <loc>${site.url}${languagePath(lang)}</loc>\n${alternates}\n  </url>`,
    )
    .join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls}
</urlset>
`;
}

function notFoundPage() {
  const blocks = languages
    .map((lang) => {
      const t = locales[lang].errors;
      return `<section lang="${lang}"><h2>${t.notFoundTitle}</h2><a href="${languagePath(lang)}">${t.home}</a></section>`;
    })
    .join("\n");
  return `<!doctype html>
<html lang="${defaultLanguage}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>404 — ${site.shortName}</title>
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<style>
body{margin:0;min-height:100vh;display:grid;place-content:center;gap:1.5rem;padding:1rem;text-align:center;font-family:system-ui,sans-serif;color:#12292b;background:#fdfcf8}
h1{margin:0;font-size:4.5rem}h2{margin:0 0 .5rem;font-size:1.1rem}a{color:#0b6b66}
</style>
</head>
<body>
<h1>404</h1>
${blocks}
</body>
</html>
`;
}

/** Создаёт robots.txt, sitemap.xml и 404.html при сборке из src/config/site.ts. */
export function seoFiles(): Plugin {
  return {
    name: "clinic-seo-files",
    apply: "build",
    buildStart() {
      if (site.url && !/^https:\/\/[^/]+$/.test(site.url)) {
        this.error(
          `site.url в src/config/site.ts должен быть вида https://example.uz: ${site.url}`,
        );
      }
    },
    generateBundle() {
      if (this.environment.name !== "client") return;
      this.emitFile({ type: "asset", fileName: "robots.txt", source: robots() });
      this.emitFile({ type: "asset", fileName: "404.html", source: notFoundPage() });
      if (site.url) {
        this.emitFile({ type: "asset", fileName: "sitemap.xml", source: sitemap() });
      } else {
        this.warn(
          "site.url не заполнен (src/config/site.ts): sitemap.xml, canonical и hreflang пропущены",
        );
      }
    },
  };
}
