import { languagePath, languages, useI18n } from "@/i18n";

const names = { ru: "Русский", uz: "O‘zbekcha", en: "English" };

/** Обычные ссылки на /, /uz/ и /en/: работают без JavaScript и видны поисковикам. */
export function LanguageSwitcher() {
  const { lang, t } = useI18n();
  return (
    <nav aria-label={t.common.language} className="flex shrink-0 rounded-full bg-muted p-0.5">
      {languages.map((code) => (
        <a
          key={code}
          href={languagePath(code)}
          hrefLang={code}
          lang={code}
          aria-label={names[code]}
          aria-current={code === lang ? "true" : undefined}
          onClick={(event) => {
            // Остаёмся в том же разделе после смены языка.
            event.currentTarget.href = languagePath(code) + window.location.hash;
          }}
          className={`grid h-8 min-w-7 place-items-center rounded-full px-1 min-[360px]:min-w-8 min-[360px]:px-1.5 text-xs font-bold uppercase transition-colors ${
            code === lang
              ? "bg-card text-foreground shadow-soft"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          {code}
        </a>
      ))}
    </nav>
  );
}
