import { useLang } from "@/lib/i18n";
import Gallery from "@/components/site/Gallery";
import SectionHeading from "@/components/site/SectionHeading";

export default function GallerySection() {
  const { c } = useLang();

  return (
    <section id="gallery" className="py-20 sm:py-24">
      <div className="container-wide">
        <SectionHeading eyebrow={c.gallery.eyebrow} title={c.gallery.heading} intro={c.gallery.intro} />
        <div className="mt-12">
          <Gallery />
        </div>
      </div>
    </section>
  );
}