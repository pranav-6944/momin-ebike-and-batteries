/**
 * All 10 publicly accessible photos retrieved directly from the
 * Momin E-bike and Batteries Google Maps listing and bundled locally
 * under public/images/gallery/ so links never expire.
 *
 * (Google Maps gated the remaining 8 of 18 photos behind sign-in.)
 */
export const GALLERY_PHOTOS = Array.from({ length: 10 }, (_, idx) => {
  const num = String(idx + 1).padStart(2, '0');
  return {
    id: `map-${num}`,
    src: `./images/gallery/map-${num}.jpg`,
    fullSrc: `./images/gallery/map-${num}.jpg`,
    label: `Store Photo ${num}`,
    alt: `Momin E-bike and Batteries Google Maps photo ${num}`,
  };
});
