import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { gallery, type GalleryImage } from "@/config/images";
import { useI18n } from "@/i18n";

import { Reveal, SectionTitle } from "./shared";

const spans = { large: "md:col-span-2 md:row-span-2", wide: "md:col-span-2" };

export function Gallery() {
  const { t, l } = useI18n();
  const [open, setOpen] = useState<GalleryImage | null>(null);

  return (
    <section id="gallery" className="relative section-space bg-muted/40">
      <div className="site-container">
        <SectionTitle
          eyebrow={t.gallery.eyebrow}
          title={t.gallery.title}
          subtitle={t.gallery.text}
        />

        <div className="section-grid grid grid-cols-2 gap-3 md:grid-cols-4 md:auto-rows-[160px] lg:auto-rows-[180px]">
          {gallery.map((img, i) => (
            <Reveal
              key={img.src}
              delay={i * 0.06}
              className={`group relative min-w-0 aspect-square md:aspect-auto overflow-hidden rounded-2xl shadow-soft ${img.size ? spans[img.size] : ""}`}
            >
              <Button
                variant="ghost"
                onClick={() => setOpen(img)}
                aria-label={`${t.common.enlarge}: ${l(img.alt)}`}
                className="absolute inset-0 h-full w-full overflow-hidden rounded-2xl p-0 whitespace-normal"
              >
                <img
                  src={img.src}
                  alt={l(img.alt)}
                  width={1024}
                  height={1024}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <span className="absolute inset-0 bg-linear-to-t from-foreground/50 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                <span className="absolute bottom-3 left-3 right-3 translate-y-3 text-left text-xs sm:text-sm font-semibold text-primary-foreground opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                  {l(img.alt)}
                </span>
              </Button>
            </Reveal>
          ))}
        </div>
      </div>

      <Dialog
        open={open !== null}
        onOpenChange={(isOpen) => {
          if (!isOpen) setOpen(null);
        }}
      >
        <DialogContent
          closeLabel={t.common.close}
          aria-describedby={undefined}
          className="gallery-lightbox border-0 bg-popover p-2 pt-12 shadow-glow"
        >
          <DialogTitle className="sr-only">{open ? l(open.alt) : t.gallery.eyebrow}</DialogTitle>
          {open && <img src={open.src} alt={l(open.alt)} className="lightbox-image rounded-xl" />}
        </DialogContent>
      </Dialog>
    </section>
  );
}
