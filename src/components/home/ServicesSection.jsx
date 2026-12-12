import { Link } from "@tanstack/react-router";
import { ArrowRight, Check } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { SERVICE_IMAGE } from "@/lib/content";
import { SERVICE_ICON } from "@/components/site/icons";
import { Image } from "@/components/ui/image";
import Reveal from "@/components/site/Reveal";
import SectionHeading from "@/components/site/SectionHeading";
import { cn } from "@/lib/utils";

export default function ServicesSection() {
  const { c } = useLang();

  return (
    <section id="services" className="py-20 sm:py-24">
      <div className="container-wide">
        <SectionHeading eyebrow={c.services.eyebrow} title={c.services.heading} intro={c.services.intro} />

        <div className="mt-14 space-y-14 lg:space-y-16">
          {c.services.items.map((service, index) => {
            const Icon = SERVICE_ICON[service.slug];
            const reversed = index % 2 === 1;
            return (
              <Reveal
                key={service.slug}
                as="article"
                id={service.slug}
                className="grid scroll-mt-28 items-center gap-8 lg:grid-cols-2 lg:gap-14"
              >
                <figure className={cn("relative overflow-hidden rounded-card bg-surface", reversed && "lg:order-2")}>
                  {/* Renal care uses the clinic's own photograph; lab, ultrasound and X-ray are still placeholders. */}
                  <Image
                    src={SERVICE_IMAGE[service.slug]}
                    alt={service.name}
                    className="aspect-[16/11] w-full object-cover"
                    loading="lazy"
                  />
                  {service.badge ? (
                    <span className="absolute left-4 top-4 rounded-full bg-gold px-3 py-1.5 text-[0.65rem] font-semibold uppercase tracking-[0.12em] text-white">
                      {c.services[service.badge]}
                    </span>
                  ) : null}
                </figure>

                <div>
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-teal-soft text-teal">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 text-2xl font-semibold text-navy sm:text-[1.7rem]">{service.name}</h3>
                  <p className="mt-3 text-base leading-relaxed text-navy/70">{service.description}</p>
                  <ul className="mt-5 space-y-2.5">
                    {service.points.map((point) => (
                      <li key={point} className="flex items-start gap-2.5 text-sm leading-relaxed text-navy/70">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-teal" aria-hidden="true" />
                        {point}
                      </li>
                    ))}
                  </ul>
                  <Link
                    to="/services"
                    hash={service.slug}
                    className="mt-6 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-teal transition-colors hover:text-teal-dark"
                  >
                    {c.services.learnMore}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}