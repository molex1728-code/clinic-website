import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { ArrowRight, Search } from "lucide-react";
import { useLang } from "@/lib/i18n";

function buildIndex(c) {
  const items = [];
  c.services.items.forEach((service) => {
    items.push({
      id: `service-${service.slug}`,
      label: service.name,
      hint: service.short,
      to: "/services",
      hash: service.slug,
      search: `${service.name} ${service.short} ${service.description}`.toLowerCase(),
    });
  });
  c.doctors.items.forEach((doctor) => {
    items.push({
      id: `doctor-${doctor.id}`,
      label: doctor.name,
      hint: doctor.role,
      to: "/doctors",
      hash: doctor.id,
      search: `${doctor.name} ${doctor.role} ${doctor.expertise.join(" ")}`.toLowerCase(),
    });
  });
  c.faqs.forEach((faq, index) => {
    items.push({
      id: `faq-${index}`,
      label: faq.q,
      hint: faq.a,
      to: "/contact",
      hash: "faqs",
      search: `${faq.q} ${faq.a}`.toLowerCase(),
    });
  });
  [
    { label: c.nav.about, to: "/about", hint: c.about.heading },
    { label: c.nav.vision, to: "/vision", hint: c.missionVision.vision.title },
    { label: c.nav.contact, to: "/contact", hint: c.contact.heading },
    { label: c.nav.departments, to: "/departments", hint: c.departments.heading },
  ].forEach((page, index) => {
    items.push({
      id: `page-${index}`,
      label: page.label,
      hint: page.hint,
      to: page.to,
      search: `${page.label} ${page.hint}`.toLowerCase(),
    });
  });
  return items;
}

export default function SiteSearch({ open, onClose }) {
  const { c } = useLang();
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const inputRef = useRef(null);
  const index = useMemo(() => buildIndex(c), [c]);

  useEffect(() => {
    if (!open) return;
    setQuery("");
    const timer = window.setTimeout(() => inputRef.current?.focus(), 40);
    const onKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  if (!open) return null;

  const term = query.trim().toLowerCase();
  const results = term
    ? index.filter((item) => item.search.includes(term)).slice(0, 8)
    : [];

  const go = (item) => {
    onClose();
    navigate({ to: item.to, hash: item.hash });
  };

  return (
    <div className="fixed inset-0 z-[70] flex items-start justify-center px-4 pt-24 sm:pt-32" role="dialog" aria-modal="true" aria-label={c.nav.search}>
      <button
        type="button"
        aria-label={c.nav.close}
        onClick={onClose}
        className="absolute inset-0 bg-navy-deep/60 backdrop-blur-sm"
      />
      <div className="fade-in relative w-full max-w-2xl overflow-hidden rounded-card bg-white shadow-lift">
        <div className="flex items-center gap-3 border-b border-border px-5 py-4">
          <Search className="h-5 w-5 shrink-0 text-teal" aria-hidden="true" />
          <input
            ref={inputRef}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={c.nav.searchPlaceholder}
            aria-label={c.nav.searchPlaceholder}
            className="min-h-11 w-full bg-transparent text-base text-navy outline-none placeholder:text-navy/40"
          />
          <button
            type="button"
            onClick={onClose}
            className="rounded-full border border-border px-3 py-1.5 text-xs font-semibold text-navy/60 transition-colors hover:border-navy/30 hover:text-navy"
          >
            Esc
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto p-2">
          {!term ? (
            <p className="px-4 py-6 text-sm text-navy/60">{c.nav.searchHint}</p>
          ) : results.length === 0 ? (
            <p className="px-4 py-6 text-sm text-navy/60">{c.nav.noResults}</p>
          ) : (
            <ul className="space-y-1">
              {results.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => go(item)}
                    className="flex w-full items-start gap-3 rounded-xl px-4 py-3 text-left transition-colors hover:bg-surface focus-visible:bg-surface"
                  >
                    <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-full bg-teal-soft text-teal">
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-sm font-semibold text-navy">{item.label}</span>
                      <span className="mt-0.5 line-clamp-1 block text-xs text-navy/55">{item.hint}</span>
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}