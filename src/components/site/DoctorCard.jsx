import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, CalendarCheck, Check, X } from "lucide-react";
import { useLang } from "@/lib/i18n";
import Reveal from "@/components/site/Reveal";

export default function DoctorCard({ doctor, delay = 0 }) {
  const { c } = useLang();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <Reveal as="article" id={doctor.id} delay={delay} className="h-full scroll-mt-28">
      <div className="flex h-full flex-col rounded-card border border-border/70 bg-white p-7 shadow-soft transition-shadow hover:shadow-lift">
        <div className="flex items-center gap-4">
          <span
            aria-hidden="true"
            className="grid h-16 w-16 shrink-0 place-items-center rounded-full bg-gradient-to-br from-navy via-navy-mid to-teal font-heading text-lg font-semibold text-white"
          >
            {doctor.initials}
          </span>
          <div className="min-w-0">
            <h3 className="font-heading text-lg font-semibold leading-snug text-navy">{doctor.name}</h3>
            <p className="mt-1 text-sm leading-snug text-teal-dark">{doctor.role}</p>
          </div>
        </div>

        <p className="mt-5 text-xs font-semibold uppercase tracking-[0.16em] text-navy/40">
          {c.doctors.expertise}
        </p>
        <ul className="mt-3 space-y-2">
          {doctor.expertise.slice(0, 4).map((item) => (
            <li key={item} className="flex items-start gap-2 text-sm leading-snug text-navy/70">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-teal" aria-hidden="true" />
              {item}
            </li>
          ))}
        </ul>

        <div className="mt-auto flex flex-col gap-2 pt-6 sm:flex-row">
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="inline-flex min-h-11 flex-1 items-center justify-center gap-1.5 rounded-full border border-navy/15 px-4 text-xs font-semibold text-navy transition-colors hover:border-teal hover:text-teal"
          >
            {c.doctors.viewProfile}
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
          <Link
            to="/contact"
            hash="appointment"
            search={{ doctor: doctor.name }}
            className="inline-flex min-h-11 flex-1 flex-col items-center justify-center rounded-full bg-teal px-4 text-[0.7rem] font-semibold leading-tight text-white transition-colors hover:bg-teal-dark"
          >
            <span className="uppercase tracking-[0.1em] text-white/80">{c.doctors.bookWith}</span>
            <span className="flex items-center gap-1.5 text-xs">
              <CalendarCheck className="h-3.5 w-3.5" aria-hidden="true" />
              {doctor.name}
            </span>
          </Link>
        </div>
      </div>
      </Reveal>

      {open ? (
        <div className="fixed inset-0 z-[72] flex justify-end" role="dialog" aria-modal="true" aria-label={doctor.name}>
          <button
            type="button"
            aria-label={c.doctors.close}
            onClick={() => setOpen(false)}
            className="absolute inset-0 bg-navy-deep/60 backdrop-blur-sm"
          />
          <div className="fade-in relative flex h-full w-full max-w-md flex-col overflow-y-auto bg-white shadow-lift">
            <div className="sticky top-0 flex items-start justify-between gap-4 border-b border-border bg-white/95 p-6 backdrop-blur">
              <div className="flex items-center gap-4">
                <span
                  aria-hidden="true"
                  className="grid h-14 w-14 place-items-center rounded-full bg-gradient-to-br from-navy to-teal font-heading text-base font-semibold text-white"
                >
                  {doctor.initials}
                </span>
                <div>
                  <h3 className="font-heading text-lg font-semibold text-navy">{doctor.name}</h3>
                  <p className="mt-1 text-xs text-teal-dark">{doctor.role}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label={c.doctors.close}
                className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-border text-navy/60 transition-colors hover:text-navy"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="flex-1 p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-navy/40">
                {c.doctors.aboutDoctor}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-navy/70">{doctor.bio}</p>

              <p className="mt-7 text-xs font-semibold uppercase tracking-[0.16em] text-navy/40">
                {c.doctors.expertise}
              </p>
              <ul className="mt-3 space-y-2.5">
                {doctor.expertise.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm leading-snug text-navy/70">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-teal" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="sticky bottom-0 border-t border-border bg-white p-5">
              <Link
                to="/contact"
                hash="appointment"
                search={{ doctor: doctor.name }}
                onClick={() => setOpen(false)}
                className="flex min-h-12 items-center justify-center gap-2 rounded-full bg-teal text-sm font-semibold text-white transition-colors hover:bg-teal-dark"
              >
                <CalendarCheck className="h-4 w-4" aria-hidden="true" />
                {c.doctors.bookWith} {doctor.name}
              </Link>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}