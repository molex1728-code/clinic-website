import { Link } from "@tanstack/react-router";
import { ArrowRight, Building2, CalendarDays, MapPin, UserRound } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { IMAGES } from "@/lib/content";
import { Image } from "@/components/ui/image";
import Reveal from "@/components/site/Reveal";

export default function AboutSection() {
  const { c } = useLang();

  const facts = [
    { icon: UserRound, label: c.about.founderLabel, value: c.about.founderName },
    { icon: CalendarDays, label: c.about.foundedLabel, value: c.about.foundedValue },
    { icon: MapPin, label: c.about.locationLabel, value: c.about.locationValue },
  ];

  return (
    <section className="bg-surface py-20 sm:py-24">
      <div className="container-wide grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <Reveal>
          <span className="eyebrow">
            <span className="h-px w-8 bg-gold" aria-hidden="true" />
            {c.about.eyebrow}
          </span>
          <h2 className="mt-4 text-3xl font-semibold text-navy sm:text-4xl">{c.about.heading}</h2>
          <p className="mt-5 text-base leading-relaxed text-navy/75">{c.about.lead}</p>
          {c.about.paragraphs.map((paragraph) => (
            <p key={paragraph} className="mt-4 text-base leading-relaxed text-navy/70">
              {paragraph}
            </p>
          ))}

          <dl className="mt-8 grid gap-3 sm:grid-cols-3">
            {facts.map((fact) => (
              <div key={fact.label} className="rounded-2xl border border-border/70 bg-white p-4">
                <dt className="flex items-center gap-1.5 text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-navy/45">
                  <fact.icon className="h-3.5 w-3.5 text-teal" aria-hidden="true" />
                  {fact.label}
                </dt>
                <dd className="mt-2 text-sm font-semibold leading-snug text-navy">{fact.value}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to="/doctors"
              className="inline-flex min-h-12 items-center gap-2 rounded-full bg-navy px-6 text-sm font-semibold text-white transition-colors hover:bg-navy-deep"
            >
              {c.about.cta}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              to="/vision"
              className="inline-flex min-h-12 items-center gap-2 rounded-full border border-navy/20 px-6 text-sm font-semibold text-navy transition-colors hover:border-teal hover:text-teal"
            >
              <Building2 className="h-4 w-4" aria-hidden="true" />
              {c.about.secondaryCta}
            </Link>
          </div>
        </Reveal>

        <Reveal delay={100}>
          <figure className="overflow-hidden rounded-card bg-white shadow-soft">
            {/* The clinic's own exterior photograph. */}
            <Image
              src={IMAGES.exterior}
              alt={`${c.about.heading} — ${c.about.locationValue}`}
              className="aspect-[4/3] w-full object-cover"
              loading="lazy"
            />
          </figure>
        </Reveal>
      </div>
    </section>
  );
}