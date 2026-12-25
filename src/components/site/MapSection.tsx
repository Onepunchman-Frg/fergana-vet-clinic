import { MapPin, Navigation } from "lucide-react";

import { site } from "@/config/site";
import { useI18n } from "@/i18n";
import {
  fullAddress,
  googleMapsHref,
  hasExactLocation,
  mapEmbedSrc,
  yandexMapsHref,
} from "@/lib/links";

import { Reveal } from "./shared";

export function MapSection() {
  const { t, lang } = useI18n();
  const buttons = [
    {
      href: googleMapsHref,
      label: hasExactLocation ? t.map.directionsGoogle : t.map.openGoogle,
      className: "bg-gradient-cta text-primary-foreground",
    },
    {
      href: yandexMapsHref,
      label: hasExactLocation ? t.map.directionsYandex : t.map.openYandex,
      className: "border border-border bg-card text-foreground",
    },
  ];

  return (
    <section id="map" aria-label={t.map.title} className="relative map-space">
      <div className="site-container">
        <Reveal className="overflow-hidden rounded-[2rem] border border-border/60 bg-card shadow-soft">
          <iframe
            title={`${t.map.title}: ${site.name[lang]}`}
            src={mapEmbedSrc(lang)}
            width="100%"
            height="450"
            loading="lazy"
            allowFullScreen
            referrerPolicy="no-referrer-when-downgrade"
            className="map-frame block w-full bg-muted grayscale-[20%] transition-all hover:grayscale-0"
          />
          <div className="grid gap-5 p-5 sm:p-6 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center">
            <div className="flex min-w-0 items-center gap-3">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-gradient-cta text-primary-foreground shadow-soft">
                <MapPin className="h-6 w-6" />
              </span>
              <div className="min-w-0">
                <div className="font-bold">{site.name[lang]}</div>
                <div className="text-sm text-muted-foreground">
                  {fullAddress(lang)}
                  {!hasExactLocation && <>. {t.map.addressByPhone}</>}
                </div>
              </div>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {buttons.map((button) => (
                <a
                  key={button.href}
                  href={button.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-5 py-3 text-center text-sm font-semibold shadow-soft transition-all hover:shadow-glow ${button.className}`}
                >
                  <Navigation className="h-4 w-4 shrink-0" /> {button.label}
                </a>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
