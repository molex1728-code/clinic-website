import { Link } from "@tanstack/react-router";
import { ArrowUp, Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import Logo from "@/components/site/Logo";
import OpenStatus from "@/components/site/OpenStatus";
import { useLang } from "@/lib/i18n";
import { CLINIC, WHATSAPP_URL } from "@/lib/content";

const QUICK = [
  { key: "about", to: "/about" },
  { key: "services", to: "/services" },
  { key: "departments", to: "/departments" },
  { key: "doctors", to: "/doctors" },
  { key: "vision", to: "/vision" },
  { key: "contact", to: "/contact" },
];

const LEGAL = [
  { key: "privacy", to: "/privacy-policy" },
  { key: "terms", to: "/terms-of-use" },
  { key: "accessibility", to: "/accessibility" },
  { key: "disclaimer", to: "/medical-disclaimer" },
];

export default function Footer() {
  const { c } = useLang();

  return (
    <footer className="mt-24 bg-navy text-white">
      <div className="container-wide grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo variant="light" />
          <p className="mt-6 max-w-sm text-sm leading-relaxed text-white/70">{c.footer.mission}</p>
          <div className="mt-6">
            <OpenStatus variant="light" />
          </div>
        </div>

        <div>
          <h3 className="font-heading text-sm font-semibold uppercase tracking-[0.18em] text-teal-soft">
            {c.footer.quickTitle}
          </h3>
          <ul className="mt-5 space-y-3 text-sm">
            {QUICK.map((item) => (
              <li key={item.key}>
                <Link to={item.to} className="text-white/75 transition-colors hover:text-white">
                  {c.nav[item.key]}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-heading text-sm font-semibold uppercase tracking-[0.18em] text-teal-soft">
            {c.footer.contactTitle}
          </h3>
          <ul className="mt-5 space-y-4 text-sm">
            <li>
              <a href={CLINIC.tel} className="flex items-start gap-3 text-white/75 transition-colors hover:text-white">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold-sun" aria-hidden="true" />
                {CLINIC.phoneDisplay}
              </a>
            </li>
            <li>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3 text-white/75 transition-colors hover:text-white"
              >
                <MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-gold-sun" aria-hidden="true" />
                {c.utility.whatsapp}
              </a>
            </li>
            <li>
              <a
                href={`mailto:${CLINIC.email}`}
                className="flex items-start gap-3 break-all text-white/75 transition-colors hover:text-white"
              >
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-gold-sun" aria-hidden="true" />
                {CLINIC.email}
              </a>
            </li>
            <li>
              <a
                href={CLINIC.maps}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3 text-white/75 transition-colors hover:text-white"
              >
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-sun" aria-hidden="true" />
                {CLINIC.address}
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="font-heading text-sm font-semibold uppercase tracking-[0.18em] text-teal-soft">
            {c.footer.hoursTitle}
          </h3>
          <div className="mt-5 space-y-2 text-sm text-white/75">
            <p className="flex items-center gap-2">
              <Clock className="h-4 w-4 text-gold-sun" aria-hidden="true" />
              {c.hours.weekdays}
            </p>
            <p className="pl-6 text-white/90">{c.hours.weekdaysTime}</p>
            <p className="pl-6">{c.hours.sunday}: {c.hours.closed}</p>
          </div>
          <p className="mt-6 text-xs leading-relaxed text-white/50">{c.footer.socialNote}</p>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-wide flex flex-col gap-6 py-7 text-xs text-white/60 lg:flex-row lg:items-center lg:justify-between">
          <div className="space-y-1">
            <p className="text-white/45">{c.footer.operatingUnder}</p>
            <p>{c.footer.copyright}</p>
          </div>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {LEGAL.map((item) => (
              <Link key={item.key} to={item.to} className="transition-colors hover:text-white">
                {c.footer[item.key]}
              </Link>
            ))}
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/25 px-3 py-1.5 font-semibold text-white/80 transition-colors hover:border-white/60 hover:text-white"
            >
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
              {c.common.backToTop}
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}