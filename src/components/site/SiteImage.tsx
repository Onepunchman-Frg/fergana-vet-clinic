import siteImages from "virtual:site-images";

/**
 * Фото из public/images. Браузер сам выбирает копию подходящего размера.
 * sizes — сколько места фото занимает на экране.
 */
export function SiteImage({
  src,
  alt,
  sizes,
  priority = false,
  className,
}: {
  src: string;
  alt: string;
  sizes: string;
  /** true — для фото на первом экране: загружается сразу. */
  priority?: boolean;
  className?: string;
}) {
  const image = siteImages[src];
  return (
    <img
      src={image?.sizes.at(-1)?.[1] ?? src}
      srcSet={image?.sizes.map(([width, url]) => `${url} ${width}w`).join(", ") || undefined}
      sizes={sizes}
      alt={alt}
      width={image?.width}
      height={image?.height}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : undefined}
      decoding="async"
      className={className}
    />
  );
}
