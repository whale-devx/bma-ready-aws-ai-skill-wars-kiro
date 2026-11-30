// Root typecheck only. In apps/web, Next's own image types describe these imports.
// Bun's test runner resolves an image import to a path string; Next resolves it to an object.
declare module "*.png" {
  const image: string | { src: string; width: number; height: number };
  export default image;
}
