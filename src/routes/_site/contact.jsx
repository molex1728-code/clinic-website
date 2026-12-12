import { createFileRoute } from "@tanstack/react-router";
import PageHero from "@/components/site/PageHero";
import ContactSection from "@/components/home/ContactSection";
import MapPanel from "@/components/site/MapPanel";
import FaqList from "@/components/site/FaqList";
import SectionHeading from "@/components/site/SectionHeading";
import { useLang } from "@/lib/i18n";
import { IMAGES } from "@/lib/content";

export const Route = createFileRoute("/_site/contact")({
  validateSearch: (search) => {
    const result = {};
    if (typeof search.service === "string") result.service = search.service;
    if (typeof search.doctor === "string") result.doctor = search.doctor;
    return result;
  },
  head: () => ({
    meta: [
      { title: "Contact & Appointments | Amba Dialysis Speciality Clinic" },
      {
        name: "description",
        content:
          "Call 0911 244 505, message us on WhatsApp, or request an appointment online. Addis Ababa, Ethiopia. Open Monday to Saturday, 7:00 AM to 6:00 PM.",
      },
      { property: "og:title", content: "Contact & Appointments | Amba Dialysis Speciality Clinic" },
    ],
    links: [{ rel: "canonical", href: "https://thoughtful-amba-care-link.base44.app/contact" }],
  }),
  component: ContactPage,
});

function ContactPage() {
  const { c } = useLang();
  const { service, doctor } = Route.useSearch();

  return (
    <>
      <PageHero
        eyebrow={c.contact.eyebrow}
        title={c.contact.heading}
        intro={c.contact.intro}
        image={IMAGES.courtyard}
      />

      <ContactSection initialService={service ?? ""} initialDoctor={doctor ?? ""} showHeading={false} />

      <section className="py-16 sm:py-20">
        <div className="container-wide">
          <SectionHeading eyebrow={c.contact.eyebrow} title={c.contact.mapTitle} intro={c.contact.mapText} />
          <div className="mt-8">
            <MapPanel />
          </div>
        </div>
      </section>

      <section id="faqs" className="scroll-mt-28 bg-surface py-16 sm:py-20">
        <div className="container-wide grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-12">
          <SectionHeading
            eyebrow={c.contact.faqTitle}
            title={c.contact.faqTitle}
            intro={c.contact.faqIntro}
          />
          <FaqList />
        </div>
      </section>
    </>
  );
}