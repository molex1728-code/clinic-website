import { ExternalLink, Navigation } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { CLINIC, IMAGES } from "@/lib/content";
import { Image } from "@/components/ui/image";

export default function MapPanel() {
  const { c } = useLang();

  return (
    <div className="overflow-hidden rounded-card border border-border/70 bg-white shadow-soft">
      <div className="relative">
        <iframe
          src={CLINIC.mapEmbed}
          width="100%"
          height="380"
          style={{ border: 0 }}
          loading="lazy"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
          title="Amba Dialysis Speciality Clinic location"
          className="block h-[320px] w-full sm:h-[380px]"
        />
      </div>

      <div className="grid gap-0 border-t border-border/70 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]">
        <figure className="order-2 sm:order-1">
          {/* The clinic's own street-approach photograph. */}
          <Image
            src={IMAGES.streetApproach}
            alt={c.contact.streetCaption}
            className="h-full min-h-[190px] w-full object-cover"
            loading="lazy"
          />
          <figcaption className="bg-surface px-4 py-2.5 text-[0.7rem] font-medium text-navy/60">
            {c.contact.streetCaption}
          </figcaption>
        </figure>

        <div className="order-1 flex flex-col justify-center gap-4 p-5 sm:order-2 sm:p-6">
          <h3 className="font-heading text-lg font-semibold text-navy">{c.contact.mapTitle}</h3>
          <p className="text-sm leading-relaxed text-navy/65">{c.contact.mapText}</p>
          <div className="flex flex-col gap-2 sm:flex-row">
            <a
              href={CLINIC.maps}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-navy px-5 text-sm font-semibold text-white transition-colors hover:bg-navy-deep"
            >
              <Navigation className="h-4 w-4" aria-hidden="true" />
              {c.contact.directions}
            </a>
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${CLINIC.lat},${CLINIC.lng}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-navy/20 px-5 text-sm font-semibold text-navy transition-colors hover:border-teal hover:text-teal"
            >
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
              {c.contact.mapLink}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}