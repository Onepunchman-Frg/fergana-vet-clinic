import { AnimatePresence, motion } from "framer-motion";
import { Menu, Phone, X } from "lucide-react";
import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import { navigation } from "@/config/navigation";
import { site } from "@/config/site";
import { useI18n } from "@/i18n";
import { primaryPhone, telHref } from "@/lib/links";

import { LanguageSwitcher } from "./LanguageSwitcher";
import { hasReviewsSection } from "./Reviews";
import { Logo } from "./shared";

const navIds = navigation.filter((id) => id !== "reviews" || hasReviewsSection);

export function Header() {
  const { t } = useI18n();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1280px)");
    const closeOnDesktop = () => {
      if (desktop.matches) setMenuOpen(false);
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    desktop.addEventListener("change", closeOnDesktop);
    window.addEventListener("keydown", closeOnEscape);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      desktop.removeEventListener("change", closeOnDesktop);
      window.removeEventListener("keydown", closeOnEscape);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "py-2" : "py-4"
      }`}
    >
      <div className="site-container">
        <div
          className={`glass flex items-center justify-between gap-2 rounded-2xl px-3 py-3 sm:gap-3 sm:px-4 transition-all ${
            scrolled ? "shadow-soft" : ""
          }`}
        >
          <a href="#top" className="flex min-w-0 items-center gap-2 group">
            <Logo />
            <div className="min-w-0 leading-tight">
              <div className="text-sm font-bold max-[359px]:text-xs">{site.shortName}</div>
              <div className="text-[11px] text-muted-foreground max-[359px]:hidden">
                {t.common.tagline}
              </div>
            </div>
          </a>

          <nav
            aria-label={t.common.mainNavigation}
            className="hidden xl:flex items-center gap-5 2xl:gap-7"
          >
            {navIds.map((id) => (
              <a
                key={id}
                href={`#${id}`}
                className="relative whitespace-nowrap text-sm font-medium text-foreground/80 transition-colors hover:text-foreground after:absolute after:left-0 after:-bottom-1 after:h-0.5 after:w-0 after:bg-primary after:transition-all hover:after:w-full"
              >
                {t.nav[id]}
              </a>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-1 min-[360px]:gap-2">
            <LanguageSwitcher />
            <a
              href={telHref(primaryPhone)}
              className="hidden xl:inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-gradient-cta px-4 py-2 text-sm font-semibold text-primary-foreground shadow-soft transition-all hover:shadow-glow hover:scale-[1.03]"
            >
              <Phone className="h-4 w-4" /> {t.common.call}
            </a>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setMenuOpen(!menuOpen)}
              className="xl:hidden grid h-10 w-10 shrink-0 place-items-center rounded-xl glass"
              aria-label={menuOpen ? t.common.closeMenu : t.common.openMenu}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
            >
              {menuOpen ? (
                <X className="h-5 w-5 shrink-0" />
              ) : (
                <Menu className="h-5 w-5 shrink-0" />
              )}
            </Button>
          </div>
        </div>

        <AnimatePresence>
          {menuOpen && (
            <motion.nav
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              id="mobile-navigation"
              aria-label={t.common.mainNavigation}
              className="mobile-navigation xl:hidden mt-2 rounded-2xl border border-border/60 bg-card p-4 shadow-soft"
            >
              <div className="flex flex-col gap-1">
                {navIds.map((id) => (
                  <a
                    key={id}
                    href={`#${id}`}
                    onClick={() => setMenuOpen(false)}
                    className="rounded-xl px-3 py-2.5 text-sm font-medium hover:bg-muted transition-colors"
                  >
                    {t.nav[id]}
                  </a>
                ))}
                <a
                  href={telHref(primaryPhone)}
                  className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-cta px-4 py-3 text-sm font-semibold text-primary-foreground"
                >
                  <Phone className="h-4 w-4" /> {primaryPhone}
                </a>
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
