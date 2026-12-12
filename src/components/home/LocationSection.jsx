import { Clock, ExternalLink, MapPin, Navigation, Phone } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { CLINIC } from "@/lib/content";
import Reveal from "@/components/site/Reveal";

const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${CLINIC.lat},${CLINIC.lng}`;

export default function LocationSection() {
  const { c } = useLang();

  const details = [
    { icon: MapPin, value: CLINIC.address },
    { icon: Clock, value: `${c.hours.weekdays}: ${c.hours.weekdaysTime}` },
    { icon: Phone, value: CLINIC.phoneDisplay, href: CLINIC.tel },
  ];

  return (
    <section id="find-us" className="border-t border-border bg-white py-16 sm:py-20">
      <div className="container-wide grid items-center gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-12">
        <Reveal>
          <span className="eyebrow">{c.contact.visitTitle}</span>
          <h2 className="mt-3 text-3xl font-semibold text-navy sm:text-4xl">{c.contact.mapTitle}</h2>
          <p className="mt-4 text-base leading-relaxed text-navy/70">{c.contact.mapText}</p>

          <ul className="mt-6 space-y-3 border-t border-border pt-6 text-sm text-navy/75">
            {details.map((detail) => (
              <li key={detail.value} className="flex items-start gap-3">
                <detail.icon className="mt-0.5 h-4 w-4 shrink-0 text-teal" aria-hidden="true" />
                {detail.href ? (
                  <a href={detail.href} className="transition-colors hover:text-teal">
                    {detail.value}
                  </a>
                ) : (
                  <span>{detail.value}</span>
                )}
              </li>
            ))}
          </ul>

          <div className="mt-7 flex flex-col gap-2 sm:flex-row">
            <a
              href={directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-navy px-6 text-sm font-semibold text-white transition-colors hover:bg-navy-deep"
            >
              <Navigation className="h-4 w-4" aria-hidden="true" />
              {c.contact.directions}
            </a>
            <a
              href={CLINIC.maps}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-navy/20 px-6 text-sm font-semibold text-navy transition-colors hover:border-teal hover:text-teal"
            >
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
              {c.contact.mapLink}
            </a>
          </div>
        </Reveal>

        <Reveal delay={90}>
          <div className="overflow-hidden rounded-card border border-border shadow-soft">
            <iframe
              src={CLINIC.mapEmbed}
              width="100%"
              height="400"
              style={{ border: 0 }}
              loading="lazy"
              allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin"
              title={`${CLINIC.name} location`}
              className="block h-[300px] w-full sm:h-[400px]"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}