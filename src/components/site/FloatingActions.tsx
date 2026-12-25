import { AnimatePresence, motion } from "framer-motion";
import { ArrowUp, Phone } from "lucide-react";
import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import { useI18n } from "@/i18n";
import { primaryPhone, telHref, whatsappHref } from "@/lib/links";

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
      {whatsappHref && (
        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={t.common.writeWhatsapp}
          className="fixed floating-right z-40 grid h-14 w-14 place-items-center rounded-full bg-whatsapp text-primary-foreground shadow-glow animate-pulse-ring transition-transform hover:scale-110"
        >
          <BrandIcon name="whatsapp" className="h-7 w-7" />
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

      <AnimatePresence>
        {showTop && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            className="fixed floating-top z-40 grid h-12 w-12 place-items-center rounded-full glass text-foreground shadow-soft transition-transform hover:scale-110"
          >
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
              className="h-full w-full rounded-full"
            >
              <ArrowUp className="h-5 w-5 shrink-0" />
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
