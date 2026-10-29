import { site } from "@/content/site";
import { HelixGallery } from "@/components/HelixGallery";

/** The original's property photos on a helix, staged on charcoal so the photographs glow. */
export function GallerySection() {
  if (site.gallery.length === 0) return null;
  return (
    <section aria-labelledby="gallery-title" className="on-dark overflow-x-clip bg-charcoal py-24 text-paper md:py-32">
      <div className="container-x">
        <h2 id="gallery-title" className="t-h2">
          {site.galleryHeading}
        </h2>
      </div>
      <div className="mt-8 md:mt-10">
        <HelixGallery photos={site.gallery} label={site.galleryHeading} tone="dark" />
      </div>
    </section>
  );
}
