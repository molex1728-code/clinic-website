import { AlertTriangle } from "lucide-react";
import { useLang } from "@/lib/i18n";
import AppointmentForm from "@/components/site/AppointmentForm";
import ContactDetails from "@/components/site/ContactDetails";
import HoursTable from "@/components/site/HoursTable";
import SectionHeading from "@/components/site/SectionHeading";

export default function ContactSection({ initialService = "", initialDoctor = "", showHeading = true }) {
  const { c } = useLang();

  return (
    <section id="contact" className="bg-surface py-20 sm:py-24">
      <div className="container-wide">
        {showHeading ? (
          <SectionHeading eyebrow={c.contact.eyebrow} title={c.contact.heading} intro={c.contact.intro} />
        ) : null}

        <div className="mt-12 grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:gap-10">
          <div className="space-y-5">
            <ContactDetails compact />

            <div>
              <h3 className="font-heading text-lg font-semibold text-navy">{c.contact.hoursTitle}</h3>
              <p className="mb-3 mt-1 text-sm text-navy/60">{c.contact.hoursIntro}</p>
              <HoursTable />
            </div>

            <p className="flex items-start gap-3 rounded-2xl border border-gold/30 bg-gold-soft p-4 text-xs leading-relaxed text-navy/80">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
              {c.contact.emergency}
            </p>
          </div>

          <div id="appointment" className="scroll-mt-28">
            <h3 className="font-heading text-lg font-semibold text-navy">{c.contact.formTitle}</h3>
            <p className="mb-4 mt-1 text-sm text-navy/60">{c.contact.formIntro}</p>
            <AppointmentForm initialService={initialService} initialDoctor={initialDoctor} />
          </div>
        </div>
      </div>
    </section>
  );
}