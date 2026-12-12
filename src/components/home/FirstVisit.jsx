import { Link } from "@tanstack/react-router";
import { MessageCircle, Phone } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { CLINIC, WHATSAPP_URL } from "@/lib/content";
import Reveal from "@/components/site/Reveal";

export default function FirstVisit() {
  const { c } = useLang();

  return (
    <section className="bg-navy py-20 text-white sm:py-24">
      <div className="container-wide grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <Reveal>
          <span className="eyebrow text-teal-soft">
            <span className="h-px w-8 bg-gold-sun" aria-hidden="true" />
            {c.firstVisit.eyebrow}
          </span>
          <h2 className="mt-4 text-3xl font-semibold leading-tight sm:text-4xl">{c.firstVisit.heading}</h2>
          <p className="mt-5 text-base leading-relaxed text-white/75">{c.firstVisit.intro}</p>

          <p className="mt-6 rounded-2xl border border-white/15 bg-white/5 p-5 text-sm leading-relaxed text-white/75">
            {c.firstVisit.note}
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <a
              href={CLINIC.tel}
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-teal px-6 text-sm font-semibold text-white transition-colors hover:bg-teal-dark"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              {CLINIC.phoneDisplay}
            </a>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/35 px-6 text-sm font-semibold text-white transition-colors hover:bg-white hover:text-navy"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              {c.firstVisit.cta}
            </a>
          </div>
        </Reveal>

        <ol className="relative space-y-4">
          {c.firstVisit.steps.map((step, index) => (
            <Reveal as="li" key={step.title} delay={index * 80}>
              <div className="flex gap-4 rounded-2xl border border-white/10 bg-white/[0.06] p-5 transition-colors hover:bg-white/[0.1]">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-gold-sun font-heading text-sm font-semibold text-navy-deep">
                  {index + 1}
                </span>
                <div>
                  <h3 className="font-heading text-base font-semibold text-white">{step.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-white/70">{step.text}</p>
                </div>
              </div>
            </Reveal>
          ))}
          <Reveal as="li" delay={340}>
            <Link
              to="/contact"
              hash="faqs"
              className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-teal-soft transition-colors hover:text-white"
            >
              {c.contact.faqTitle}
            </Link>
          </Reveal>
        </ol>
      </div>
    </section>
  );
}