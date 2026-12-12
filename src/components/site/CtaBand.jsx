import { Link } from "@tanstack/react-router";
import { CalendarCheck, Phone } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { CLINIC } from "@/lib/content";
import Reveal from "@/components/site/Reveal";

export default function CtaBand() {
  const { c } = useLang();

  return (
    <section className="pb-4 pt-16">
      <div className="container-wide">
        <Reveal>
          <div className="relative isolate overflow-hidden rounded-card bg-navy px-7 py-10 text-white sm:px-12 sm:py-14">
            <div
              className="absolute inset-0 -z-10"
              aria-hidden="true"
              style={{
                background:
                  "radial-gradient(70% 120% at 100% 0%, rgba(22,166,161,0.35) 0%, rgba(22,166,161,0) 60%)",
              }}
            />
            <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-xl">
                <span className="eyebrow text-teal-soft">
                  <span className="h-px w-8 bg-gold-sun" aria-hidden="true" />
                  {c.ctaBand.eyebrow}
                </span>
                <h2 className="mt-4 text-2xl font-semibold sm:text-3xl">{c.ctaBand.heading}</h2>
                <p className="mt-3 text-sm leading-relaxed text-white/75">{c.ctaBand.text}</p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row lg:shrink-0">
                <a
                  href={CLINIC.tel}
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/35 px-6 text-sm font-semibold text-white transition-colors hover:bg-white hover:text-navy"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  {c.ctaBand.call}
                </a>
                <Link
                  to="/contact"
                  hash="appointment"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-teal px-6 text-sm font-semibold text-white transition-colors hover:bg-teal-dark"
                >
                  <CalendarCheck className="h-4 w-4" aria-hidden="true" />
                  {c.ctaBand.book}
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}