import { createFileRoute } from "@tanstack/react-router";
import PageHero from "@/components/site/PageHero";
import ServicesSection from "@/components/home/ServicesSection";
import FirstVisit from "@/components/home/FirstVisit";
import CtaBand from "@/components/site/CtaBand";

export const Route = createFileRoute("/_site/services")({
  head: () => ({
    meta: [
      { title: "Medical Services | Amba Dialysis Speciality Clinic" },
      {
        name: "description",
        content:
          "Renal care and dialysis, internal medicine, laboratory and ultrasound services in Addis Ababa. X-ray services are part of our planned expansion.",
      },
      { property: "og:title", content: "Medical Services | Amba Dialysis Speciality Clinic" },
    ],
    links: [{ rel: "canonical", href: "https://thoughtful-amba-care-link.base44.app/services" }],
  }),
  component: ServicesPage,
});

function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Our medical services"
        title="Five services, one coordinated team"
        intro="Renal care and dialysis, internal medicine, laboratory and ultrasound services under one roof, with X-ray planned as we grow."
      />
      <ServicesSection />
      <FirstVisit />
      <CtaBand />
    </>
  );
}