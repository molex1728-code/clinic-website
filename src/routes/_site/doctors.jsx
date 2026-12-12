import { createFileRoute } from "@tanstack/react-router";
import PageHero from "@/components/site/PageHero";
import DoctorCard from "@/components/site/DoctorCard";
import CtaBand from "@/components/site/CtaBand";
import { useLang } from "@/lib/i18n";

export const Route = createFileRoute("/_site/doctors")({
  head: () => ({
    meta: [
      { title: "Our Doctors | Amba Dialysis Speciality Clinic" },
      {
        name: "description",
        content:
          "Meet Dr. Amir Merwan, Consultant Specialist in Internal Medicine, and Dr. Amanuel Zerayacob, General Medical Practitioner and Dialysis Physician.",
      },
    ],
    links: [{ rel: "canonical", href: "https://thoughtful-amba-care-link.base44.app/doctors" }],
  }),
  component: DoctorsPage,
});

function DoctorsPage() {
  const { c } = useLang();

  return (
    <>
      <PageHero eyebrow={c.doctors.eyebrow} title={c.doctors.heading} intro={c.doctors.intro} />

      <section className="py-20 sm:py-24">
        <div className="container-wide">
          <div className="grid gap-6 lg:grid-cols-2">
            {c.doctors.items.map((doctor, index) => (
              <DoctorCard key={doctor.id} doctor={doctor} delay={index * 100} />
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}