import { useEffect } from "react";

/**
 * Плавное появление блоков <Reveal> при прокрутке.
 * Прячет только то, что ниже экрана, и только после загрузки скрипта:
 * без JavaScript страница видна целиком.
 */
export function useReveal() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver((entries) => {
      for (const { isIntersecting, target } of entries) {
        if (!isIntersecting) continue;
        observer.unobserve(target);
        target.removeAttribute("data-hidden");
      }
    });
    for (const element of document.querySelectorAll("[data-reveal]")) {
      if (element.getBoundingClientRect().top < window.innerHeight) continue;
      element.setAttribute("data-hidden", "");
      observer.observe(element);
    }
    return () => {
      observer.disconnect();
      document
        .querySelectorAll("[data-hidden]")
        .forEach((element) => element.removeAttribute("data-hidden"));
    };
  }, []);
}
