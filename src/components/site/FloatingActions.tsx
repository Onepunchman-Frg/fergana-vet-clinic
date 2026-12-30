import { ArrowUp, Phone } from "lucide-react";
import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import { useI18n } from "@/i18n";
import { primaryPhone, telHref, telegramHref } from "@/lib/links";

import { BrandIcon } from "./BrandIcon";

export function FloatingActions() {
  const { t } = useI18n();
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 600);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {telegramHref && (
        <a
          href={telegramHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={t.common.writeTelegram}
          className="fixed floating-right z-40 grid h-14 w-14 place-items-center rounded-full bg-telegram text-primary-foreground shadow-glow animate-pulse-ring transition-transform hover:scale-110"
        >
          <BrandIcon name="telegram" className="h-7 w-7" />
        </a>
      )}

      {/* Кнопка звонка — только на телефонах */}
      <a
        href={telHref(primaryPhone)}
        aria-label={t.common.call}
        className="fixed floating-left z-40 grid h-14 w-14 place-items-center rounded-full bg-gradient-cta text-primary-foreground shadow-glow md:hidden transition-transform hover:scale-110"
      >
        <Phone className="h-6 w-6" />
      </a>

      <Button
        variant="ghost"
        size="icon"
        aria-label={t.common.toTop}
        onClick={() =>
          window.scrollTo({
            top: 0,
            behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
              ? "instant"
              : "smooth",
          })
        }
        className={`fixed floating-top z-40 h-12 w-12 rounded-full glass text-foreground shadow-soft transition-all hover:scale-110 ${
          showTop ? "" : "invisible scale-75 opacity-0"
        }`}
      >
        <ArrowUp className="size-5!" />
      </Button>
    </>
  );
}
