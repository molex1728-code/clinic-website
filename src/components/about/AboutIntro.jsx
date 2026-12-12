import { Link } from "@tanstack/react-router";
import { ArrowRight, CalendarDays, Clock, MapPin, Phone, UserRound } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { CLINIC } from "@/lib/content";
import Reveal from "@/components/site/Reveal";

export default function AboutIntro() {
  const { c } = useLang();

  const facts = [
    { icon: UserRound, label: c.about.founderLabel, value: c.about.founderName },
    { icon: CalendarDays, label: c.about.foundedLabel, value: c.about.foundedValue },
    { icon: MapPin, label: c.about.locationLabel, value: c.about.locationValue },
  ];

  return (
    <section className="border-b border-border bg-white py-16 sm:py-20 lg:py-24">
      <div className="container-wide grid gap-12 lg:grid-cols-[1.3fr_0.85fr] lg:gap-16">
        <Reveal>
          <p className="font-heading text-xl font-medium leading-snug text-navy sm:text-2xl">{c.about.lead}</p>
          <div className="mt-6 space-y-4 text-base leading-relaxed text-navy/70">
            {c.about.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <dl className="mt-10 grid gap-6 border-t border-border pt-8 sm:grid-cols-3">
            {facts.map((fact) => (
              <div key={fact.label}>
                <dt className="flex items-center gap-2 text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-navy/45">
                  <fact.icon className="h-3.5 w-3.5 text-teal" aria-hidden="true" />
                  {fact.label}
                </dt>
                <dd className="mt-2 text-sm font-semibold leading-snug text-navy">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>

        <Reveal delay={90} className="lg:border-l lg:border-border lg:pl-12">
          <div className="border-t-2 border-teal pt-6">
            <p className="text-[0.65rem] font-semibold uppercase tracking-[0.22em] text-teal">
              {c.missionVision.mission.title}
            </p>
            <blockquote className="mt-4 font-heading text-lg leading-relaxed text-navy sm:text-xl">
              {c.missionVision.mission.text}
            </blockquote>
            <p className="mt-4 text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-navy/45">
              {CLINIC.name}
            </p>
          </div>

          <Link
            to="/vision"
            className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-navy transition-colors hover:text-teal"
          >
            {c.aboutPage.visionLink}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>

          <div className="mt-8 space-y-3 border-t border-border pt-6 text-sm text-navy/70">
            <p className="flex items-start gap-2">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-teal" aria-hidden="true" />
              <span>
                {c.hours.weekdays}: {c.hours.weekdaysTime}
              </span>
            </p>
            <a href={CLINIC.tel} className="flex items-center gap-2 transition-colors hover:text-teal">
              <Phone className="h-4 w-4 shrink-0 text-teal" aria-hidden="true" />
              {CLINIC.phoneDisplay}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}