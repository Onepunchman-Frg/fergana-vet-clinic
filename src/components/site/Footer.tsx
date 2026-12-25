import { contacts } from "@/config/contacts";
import { site } from "@/config/site";
import { socialLinks, type SocialNetwork } from "@/config/social-links";
import { useI18n } from "@/i18n";
import { fullAddress, telHref, whatsappHref } from "@/lib/links";

import { BrandIcon, type Brand } from "./BrandIcon";
import { Logo } from "./shared";

const brandNames: Record<Brand, string> = {
  instagram: "Instagram",
  telegram: "Telegram",
  facebook: "Facebook",
  youtube: "YouTube",
  whatsapp: "WhatsApp",
};

const links: { name: Brand; href: string }[] = [
  ...(Object.keys(socialLinks) as SocialNetwork[]).map((name) => ({
    name,
    href: socialLinks[name],
  })),
  { name: "whatsapp" as const, href: whatsappHref ?? "" },
].filter((link) => link.href);

export function Footer() {
  const { t, lang } = useI18n();
  return (
    <footer className="border-t border-border/60 bg-card/50 pt-10 pb-28 md:pb-10">
      <div className="site-container">
        <div className="grid min-w-0 gap-6 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center">
          <div>
            <div className="flex min-w-0 items-center gap-3">
              <Logo className="h-10 w-10" />
              <div>
                <div className="font-bold">{site.name[lang]}</div>
                <div className="text-xs text-muted-foreground italic">{t.footer.slogan}</div>
              </div>
            </div>
            {links.length > 0 && (
              <ul aria-label={t.footer.social} className="mt-5 flex flex-wrap gap-2">
                {links.map(({ name, href }) => (
                  <li key={name}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={brandNames[name]}
                      className="grid h-11 w-11 place-items-center rounded-xl bg-secondary text-secondary-foreground transition-colors hover:bg-primary hover:text-primary-foreground"
                    >
                      <BrandIcon name={name} className="h-5 w-5" />
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <address className="flex flex-col items-start gap-2 text-sm text-muted-foreground not-italic sm:items-end">
            <span>{fullAddress(lang)}</span>
            {contacts.phones.map((phone) => (
              <a
                key={phone}
                href={telHref(phone)}
                className="hover:text-foreground transition-colors"
              >
                {phone}
              </a>
            ))}
            {contacts.email && (
              <a
                href={`mailto:${contacts.email}`}
                className="hover:text-foreground transition-colors"
              >
                {contacts.email}
              </a>
            )}
          </address>
        </div>

        <div className="mt-8 border-t border-border/60 pt-6 text-center text-xs text-muted-foreground">
          © <span suppressHydrationWarning>{new Date().getFullYear()}</span> {site.name[lang]}.{" "}
          {t.footer.rights}
        </div>
      </div>
    </footer>
  );
}
