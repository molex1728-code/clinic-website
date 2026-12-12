import { Link } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { CLINIC } from "@/lib/content";

export default function LegalPage({ pageKey }) {
  const { c } = useLang();
  const page = c.legal[pageKey];

  return (
    <div className="bg-surface">
      <div className="container-wide max-w-3xl py-12 sm:py-16">
        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-navy/50">
          <Link to="/" className="transition-colors hover:text-navy">
            {c.common.home}
          </Link>
          <ChevronRight className="h-3 w-3" aria-hidden="true" />
          <span className="text-navy/70">{page.title}</span>
        </nav>

        <h1 className="mt-5 font-heading text-3xl font-semibold text-navy sm:text-4xl">{page.title}</h1>
        <p className="mt-2 text-xs text-navy/50">{page.updated}</p>

        <div className="mt-8 space-y-6 rounded-card border border-border/70 bg-white p-6 sm:p-8">
          {page.sections.map((section) => (
            <section key={section.h}>
              <h2 className="font-heading text-base font-semibold text-navy">{section.h}</h2>
              <p className="mt-2 text-sm leading-relaxed text-navy/70">{section.p}</p>
            </section>
          ))}
        </div>

        <p className="mt-6 text-sm text-navy/60">
          {CLINIC.name} · {CLINIC.address} ·{" "}
          <a href={CLINIC.tel} className="font-semibold text-teal hover:text-teal-dark">
            {CLINIC.phoneDisplay}
          </a>
        </p>
      </div>
    </div>
  );
}