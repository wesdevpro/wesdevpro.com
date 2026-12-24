// Images with a smaller copy next to them (`home.webp` and `home-800.webp`),
// so phones don't download the desktop size. To add one, save the small copy
// and list the full path here with both widths.
const SMALLER_COPIES: Record<string, { full: number; small: number }> = {
  '/images/work/imagine-land-works/home.webp': { full: 1600, small: 800 },
  '/images/work/imagine-land-works/service-page.webp': { full: 1440, small: 800 },
  '/images/work/imagine-land-works/estimator.webp': { full: 1280, small: 800 },
  '/images/work/imagine-land-works/zip-check.webp': { full: 980, small: 640 },
}

/** `srcset` and `sizes` for an image that has a smaller copy, else nothing.
 *  `sizes` is the width the layout gives it. Bind it before `src`. */
export function responsiveImage(src: string, sizes: string) {
  const copy = SMALLER_COPIES[src]
  if (!copy) return {}
  return {
    srcset: `${src.replace(/(\.\w+)$/, `-${copy.small}$1`)} ${copy.small}w, ${src} ${copy.full}w`,
    sizes,
  }
}
