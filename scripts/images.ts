import { createHash } from "node:crypto";
import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";
import type { Plugin } from "vite";

import { gallery, images as siteImagePaths } from "../src/config/images";
import { site } from "../src/config/site";
import { staff } from "../src/data/staff";

const VIRTUAL_ID = "virtual:site-images";
const ROOT = path.resolve("public/images");
const WIDTHS = [400, 800, 1200, 1600];

export interface ImageInfo {
  width: number;
  height: number;
  /** Уменьшенные копии: ширина → адрес. В режиме разработки пусто. */
  sizes: [width: number, url: string][];
}

interface SourceImage extends ImageInfo {
  data: Buffer;
}

async function readImages(withSizes: boolean) {
  const files = await readdir(ROOT, { recursive: true });
  const images = new Map<string, SourceImage>();

  for (const file of files.map((name) => name.split(path.sep).join("/")).sort()) {
    if (/\.hei[cf]$/i.test(file)) {
      throw new Error(`public/images/${file}: формат HEIC не поддерживается, сохраните как JPG`);
    }
    if (!/\.(jpe?g|png|webp|avif)$/i.test(file)) continue;

    const data = await readFile(path.join(ROOT, file));
    const { autoOrient } = await sharp(data).metadata();
    const hash = createHash("sha256").update(data).digest("hex").slice(0, 8);
    const name = file.replace(/\.[^.]+$/, "").replace(/[^\w-]+/g, "-");
    const widths = WIDTHS.filter((width) => width < autoOrient.width);
    if (widths.length < WIDTHS.length) widths.push(autoOrient.width);

    images.set(`/images/${file}`, {
      ...autoOrient,
      data,
      sizes: withSizes
        ? widths.map((width) => [width, `/assets/img/${name}-${hash}-${width}.webp`])
        : [],
    });
  }
  return images;
}

/** Все фото, указанные в настройках: опечатка в пути должна остановить сборку. */
const usedPaths = [
  siteImagePaths.hero.src,
  siteImagePaths.about.src,
  siteImagePaths.socialPreview,
  site.logo,
  ...gallery.map((image) => image.src),
  ...staff.filter((member) => member.published).map((member) => member.photo),
];

/**
 * Сжимает фото из public/images при сборке: WebP в нескольких размерах.
 * Поэтому на GitHub можно загружать обычные фото с телефона, не уменьшая их вручную.
 */
export function siteImages(): Plugin {
  let isBuild = false;
  let images: ReturnType<typeof readImages> | undefined;

  return {
    name: "clinic-site-images",
    configResolved(config) {
      isBuild = config.command === "build";
    },
    async buildStart() {
      if (!isBuild) return;
      const files = new Set(
        (await readdir("public", { recursive: true })).map(
          (file) => `/${file.split(path.sep).join("/")}`,
        ),
      );
      for (const src of usedPaths) {
        if (src?.startsWith("/") && !files.has(src)) {
          this.error(`Нет файла public${src}. Проверьте имя, расширение и регистр букв.`);
        }
      }
    },
    resolveId(id) {
      return id === VIRTUAL_ID ? `\0${VIRTUAL_ID}` : undefined;
    },
    async load(id) {
      if (id !== `\0${VIRTUAL_ID}`) return;
      images ??= readImages(isBuild);
      const manifest = Object.fromEntries(
        [...(await images)].map(([src, { width, height, sizes }]) => [
          src,
          { width, height, sizes },
        ]),
      );
      return `export default ${JSON.stringify(manifest)}`;
    },
    async generateBundle() {
      if (this.environment.name !== "client" || !images) return;
      for (const { data, sizes } of (await images).values()) {
        for (const [width, url] of sizes) {
          const source = await sharp(data)
            .autoOrient()
            .resize({ width })
            .webp({ quality: 76 })
            .toBuffer();
          this.emitFile({ type: "asset", fileName: url.slice(1), source });
        }
      }
    },
  };
}
