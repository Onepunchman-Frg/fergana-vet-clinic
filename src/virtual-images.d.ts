declare module "virtual:site-images" {
  const images: Record<
    string,
    { width: number; height: number; sizes: [width: number, url: string][] } | undefined
  >;
  export default images;
}
