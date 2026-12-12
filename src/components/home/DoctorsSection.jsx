import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { useLang } from "@/lib/i18n";
import DoctorCard from "@/components/site/DoctorCard";
import SectionHeading from "@/components/site/SectionHeading";

export default function DoctorsSection() {
  const { c } = useLang();

  return (
    <section id="doctors" className="py-20 sm:py-24">
      <div className="container-wide">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading eyebrow={c.doctors.eyebrow} title={c.doctors.heading} intro={c.doctors.intro} />
          <Link
            to="/doctors"
            className="inline-flex min-h-11 shrink-0 items-center gap-2 self-start rounded-full border border-navy/20 px-5 text-sm font-semibold text-navy transition-colors hover:border-teal hover:text-teal lg:self-auto"
          >
            {c.common.allDoctors}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {c.doctors.items.map((doctor, index) => (
            <DoctorCard key={doctor.id} doctor={doctor} delay={index * 100} />
          ))}
        </div>
      </div>
    </section>
  );
}