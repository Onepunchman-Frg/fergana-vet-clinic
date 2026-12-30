// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - tanstackStart, viteReact, tailwindcss, tsConfigPaths,
//     componentTagger (dev-only), VITE_* env injection, @ path alias, React/TanStack dedupe,
//     error logger plugins, and sandbox detection (port/host/strictPort).
// You can pass additional config via defineConfig({ vite: { ... } }) if needed.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

import { languages } from "./src/i18n/types";
import { siteImages } from "./scripts/images";
import { seoFiles } from "./scripts/seo-files";

// Сайт собирается в готовые HTML-файлы (dist/client): серверная часть не нужна,
// поэтому он работает и на обычном хостинге, и на Vercel.
export default defineConfig({
  nitro: false,
  plugins: [siteImages(), seoFiles()],
  tanstackStart: {
    server: { entry: "server", build: { inlineCss: true } },
    pages: languages.map((lang) => ({ path: lang === "ru" ? "/" : `/${lang}` })),
    prerender: { enabled: true, crawlLinks: false, failOnError: true },
  },
});
