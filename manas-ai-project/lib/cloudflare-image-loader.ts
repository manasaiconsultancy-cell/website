/**
 * Cloudflare Image Loader for next/image
 *
 * Uses Cloudflare's image resizing service (cdn-cgi/image).
 * Requires Cloudflare Pro plan or higher for image resizing,
 * OR you can use Cloudflare Images (separate product).
 *
 * If on the free plan, fall back to unoptimized images by
 * setting `images: { unoptimized: true }` in next.config.mjs instead.
 */

type ImageLoaderParams = {
  src: string;
  width: number;
  quality?: number;
};

export default function cloudflareLoader({
  src,
  width,
  quality,
}: ImageLoaderParams): string {
  const params = [`width=${width}`, `quality=${quality || 75}`, "format=auto"];
  return `/cdn-cgi/image/${params.join(",")}/${src}`;
}
