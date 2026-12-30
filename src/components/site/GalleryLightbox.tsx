import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useRef } from "react";

import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { gallery } from "@/config/images";
import { useI18n } from "@/i18n";

import { SiteImage } from "./SiteImage";

const SWIPE_DISTANCE = 40;

/** Просмотр галереи: кнопки, стрелки на клавиатуре и свайп. */
export default function GalleryLightbox({
  index,
  onChange,
  onClose,
}: {
  index: number;
  onChange: (index: number) => void;
  onClose: () => void;
}) {
  const { t, l } = useI18n();
  const touch = useRef<{ x: number; y: number } | null>(null);
  // Плитка, по которой нажали: после закрытия фокус вернётся на неё.
  const opener = useRef(document.activeElement);
  const image = gallery[index];
  const many = gallery.length > 1;
  const show = (step: number) => onChange((index + step + gallery.length) % gallery.length);

  useEffect(() => {
    if (!many) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowLeft") show(-1);
      if (event.key === "ArrowRight") show(1);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  });

  return (
    <Dialog open onOpenChange={(open) => !open && onClose()}>
      <DialogContent
        closeLabel={t.common.close}
        aria-describedby={undefined}
        onCloseAutoFocus={(event) => {
          event.preventDefault();
          if (opener.current instanceof HTMLElement) opener.current.focus();
        }}
        className="gallery-lightbox gap-0 border-0 bg-popover p-2 pt-12 shadow-glow"
        onTouchStart={(event) => {
          // Два пальца — это увеличение, а не перелистывание.
          const point = event.touches[0];
          touch.current = event.touches.length > 1 ? null : { x: point.clientX, y: point.clientY };
        }}
        onTouchEnd={(event) => {
          const start = touch.current;
          touch.current = null;
          if (!start || !many) return;
          const dx = event.changedTouches[0].clientX - start.x;
          const dy = event.changedTouches[0].clientY - start.y;
          if (Math.abs(dx) > SWIPE_DISTANCE && Math.abs(dx) > Math.abs(dy)) show(dx > 0 ? -1 : 1);
        }}
      >
        <div className="relative min-w-0">
          <div key={image.src} className="animate-in fade-in duration-300">
            <SiteImage
              src={image.src}
              alt={l(image.alt)}
              sizes="(min-width: 1152px) 1104px, 96vw"
              priority
              className="lightbox-image rounded-xl"
            />
          </div>
          {many &&
            [
              { step: -1, label: t.gallery.previous, icon: ChevronLeft, side: "left-2" },
              { step: 1, label: t.gallery.next, icon: ChevronRight, side: "right-2" },
            ].map(({ step, label, icon: Icon, side }) => (
              <Button
                key={step}
                variant="ghost"
                size="icon"
                aria-label={label}
                onClick={() => show(step)}
                className={`absolute top-1/2 h-11 w-11 -translate-y-1/2 rounded-full glass text-foreground shadow-soft ${side}`}
              >
                <Icon className="size-6!" />
              </Button>
            ))}
        </div>
        <div className="flex items-baseline justify-between gap-4 px-2 pt-3 pb-1 text-sm">
          <DialogTitle className="text-sm font-semibold tracking-normal">
            {l(image.alt)}
          </DialogTitle>
          {many && (
            <span aria-live="polite" className="shrink-0 tabular-nums text-muted-foreground">
              {index + 1} / {gallery.length}
            </span>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
