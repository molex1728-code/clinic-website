import { Link } from "@tanstack/react-router";
import { ArrowRight, CalendarCheck, MapPin } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { IMAGES, CLINIC } from "@/lib/content";
import OpenStatus from "@/components/site/OpenStatus";

export default function Hero() {
  const { c } = useLang();

  return (
    <section className="relative isolate overflow-hidden bg-navy">
      <div className="absolute inset-0" aria-hidden="true">
        {/* The clinic's own exterior photograph. */}
        <img
          src={IMAGES.exterior}
          alt=""
          className="h-full w-full object-cover object-center"
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/92 to-navy/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy/70 via-transparent to-navy/20" />
      </div>

      <div className="container-wide relative z-10 flex min-h-[74vh] flex-col justify-center py-20 sm:py-24 lg:min-h-[80vh] lg:py-28">
        <div className="max-w-3xl">
          <span className="eyebrow text-teal-soft">
            <span className="h-px w-10 bg-gold-sun" aria-hidden="true" />
            <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
            {c.hero.eyebrow}
          </span>

          <h1 className="mt-6 text-balance font-heading text-[2.3rem] font-semibold leading-[1.08] text-white sm:text-[3.25rem] lg:text-[3.9rem]">
            {c.hero.title}
          </h1>

          <p className="mt-6 max-w-2xl text-[1.02rem] leading-relaxed text-white/80 sm:text-lg">
            {c.hero.text}
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link
              to="/services"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/40 px-7 text-sm font-semibold text-white transition-colors hover:bg-white hover:text-navy"
            >
              {c.hero.primary}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              to="/contact"
              hash="appointment"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-teal px-7 text-sm font-semibold text-white shadow-lift transition-colors hover:bg-teal-dark"
            >
              <CalendarCheck className="h-4 w-4" aria-hidden="true" />
              {c.hero.secondary}
            </Link>
          </div>

          <div className="mt-9 flex flex-wrap items-center gap-x-5 gap-y-3 text-xs text-white/65">
            <OpenStatus variant="light" />
            <span>{c.hours.weekdays} · {c.hours.weekdaysTime}</span>
            <a href={CLINIC.tel} className="font-semibold text-white/85 underline-offset-4 hover:underline">
              {CLINIC.phoneDisplay}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}