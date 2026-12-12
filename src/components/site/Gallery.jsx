import { useCallback, useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { GALLERY } from "@/lib/content";
import { Image } from "@/components/ui/image";
import { cn } from "@/lib/utils";

export default function Gallery() {
  const { c } = useLang();
  const [openIndex, setOpenIndex] = useState(null);

  const close = useCallback(() => setOpenIndex(null), []);

  useEffect(() => {
    if (openIndex === null) return;
    const onKeyDown = (event) => {
      if (event.key === "Escape") close();
      if (event.key === "ArrowRight") setOpenIndex((current) => (current + 1) % GALLERY.length);
      if (event.key === "ArrowLeft") setOpenIndex((current) => (current - 1 + GALLERY.length) % GALLERY.length);
    };
    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [openIndex, close]);

  return (
    <>
      <ul className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        {GALLERY.map((item, index) => {
          const caption = c.gallery.captions[item.captionIndex];
          return (
            <li
              key={item.src}
              className={cn(
                index === 0 && "col-span-2 row-span-2 lg:col-span-2 lg:row-span-2",
                index === 3 && "col-span-2 lg:col-span-1"
              )}
            >
              <button
                type="button"
                onClick={() => setOpenIndex(index)}
                aria-label={`${c.gallery.open}: ${caption}`}
                className="group relative block h-full w-full overflow-hidden rounded-2xl bg-surface"
              >
                {/* The clinic's own photographs. */}
                <Image
                  src={item.src}
                  alt={caption}
                  className={cn(
                    "w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]",
                    index === 0 ? "aspect-[4/3] lg:aspect-[16/11]" : "aspect-[4/3]"
                  )}
                  loading="lazy"
                />
                <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy/80 to-transparent px-4 pb-3 pt-10 text-left text-xs font-medium text-white">
                  {caption}
                </span>
              </button>
            </li>
          );
        })}
      </ul>

      {openIndex !== null ? (
        <div className="fixed inset-0 z-[75] flex flex-col bg-navy-deep/95 p-4 sm:p-8" role="dialog" aria-modal="true">
          <div className="flex items-center justify-between gap-4 text-white">
            <p className="text-sm font-medium">
              {c.gallery.captions[GALLERY[openIndex].captionIndex]}
              <span className="ml-2 text-white/50">
                {openIndex + 1} / {GALLERY.length}
              </span>
            </p>
            <button
              type="button"
              onClick={close}
              aria-label={c.gallery.close}
              className="grid h-11 w-11 place-items-center rounded-full bg-white/10 transition-colors hover:bg-white/20"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <div className="relative mt-4 flex flex-1 items-center justify-center">
            <button
              type="button"
              onClick={() => setOpenIndex((current) => (current - 1 + GALLERY.length) % GALLERY.length)}
              aria-label={c.gallery.prev}
              className="absolute left-0 z-10 grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 sm:left-4"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <Image
              src={GALLERY[openIndex].src}
              alt={c.gallery.captions[GALLERY[openIndex].captionIndex]}
              fittingType="fit"
              className="max-h-[74vh] w-auto max-w-full rounded-2xl object-contain"
            />
            <button
              type="button"
              onClick={() => setOpenIndex((current) => (current + 1) % GALLERY.length)}
              aria-label={c.gallery.next}
              className="absolute right-0 z-10 grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 sm:right-4"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      ) : null}
    </>
  );
}