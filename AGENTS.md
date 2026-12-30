# Project conventions

- Keep the clinic experience as a single page per language (`/`, `/uz/`, `/en/`), with section components in `src/components/site` and anchor navigation; this preserves working navigation and avoids an unnecessary rebuild.
- Keep shared responsive sizing and visual tokens in `src/styles.css`; this makes consistent adjustments straightforward in local editing and GitHub.
- Use the existing Button and Dialog controls for updated interactive elements; this keeps focus behavior and accessible interactions consistent.
- Keep all content in `src/config`, `src/data` and `src/locales`, never inside components; the owner edits those files directly.
- Render photos with `SiteImage`; list any newly used `components/ui` file in the `@source` lines of `src/styles.css`.
- Keep the build fully static (`dist/client`); the site is deployed to ordinary shared hosting without Node.js.
- Never add invented reviews, prices, staff or contact details; leave the ⚠️ placeholders.
