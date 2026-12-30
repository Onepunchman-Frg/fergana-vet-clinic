import { lazy, Suspense, useState } from "react";

import { Button } from "@/components/ui/button";
import { gallery } from "@/config/images";
import { useI18n } from "@/i18n";

import { Reveal, SectionTitle } from "./shared";
import { SiteImage } from "./SiteImage";

const loadLightbox = () => import("./GalleryLightbox");
const GalleryLightbox = lazy(loadLightbox);

const tiles = {
  normal: { span: "", sizes: "(min-width: 1280px) 304px, (min-width: 768px) 25vw, 50vw" },
  wide: {
    span: "md:col-span-2",
    sizes: "(min-width: 1280px) 608px, 50vw",
  },
  large: {
    span: "md:col-span-2 md:row-span-2",
    sizes: "(min-width: 1280px) 608px, 50vw",
  },
};

export function Gallery() {
  const { t, l } = useI18n();
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section id="gallery" className="relative section-space bg-muted/40">
      <div className="site-container">
        <SectionTitle
          eyebrow={t.gallery.eyebrow}
          title={t.gallery.title}
          subtitle={t.gallery.text}
        />

        <div className="section-grid grid grid-cols-2 gap-3 md:grid-cols-4 md:auto-rows-[160px] lg:auto-rows-[180px]">
          {gallery.map((img, i) => {
            const tile = tiles[img.size ?? "normal"];
            return (
              <Reveal
                key={img.src}
                delay={i * 0.06}
                className={`group relative min-w-0 aspect-square md:aspect-auto overflow-hidden rounded-2xl shadow-soft ${tile.span}`}
              >
                <Button
                  variant="ghost"
                  onClick={() => setOpen(i)}
                  onPointerEnter={loadLightbox}
                  onFocus={loadLightbox}
                  className="absolute inset-0 h-full w-full overflow-hidden rounded-2xl p-0 whitespace-normal"
                >
                  <span className="sr-only">{t.common.enlarge}:</span>
                  <SiteImage
                    src={img.src}
                    alt={l(img.alt)}
                    sizes={tile.sizes}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <span className="absolute inset-0 bg-linear-to-t from-foreground/50 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                  <span
                    aria-hidden="true"
                    className="absolute bottom-3 left-3 right-3 translate-y-3 text-left text-xs sm:text-sm font-semibold text-primary-foreground opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100"
                  >
                    {l(img.alt)}
                  </span>
                </Button>
              </Reveal>
            );
          })}
        </div>
      </div>

      {open !== null && (
        <Suspense>
          <GalleryLightbox index={open} onChange={setOpen} onClose={() => setOpen(null)} />
        </Suspense>
      )}
    </section>
  );
}
