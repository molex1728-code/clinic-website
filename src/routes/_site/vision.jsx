import { createFileRoute } from "@tanstack/react-router";
import PageHero from "@/components/site/PageHero";
import MissionVision from "@/components/home/MissionVision";
import Journey from "@/components/home/Journey";
import Roadmap from "@/components/home/Roadmap";
import CtaBand from "@/components/site/CtaBand";

export const Route = createFileRoute("/_site/vision")({
  head: () => ({
    meta: [
      { title: "Our Vision, Mission & Journey | Amba Dialysis Speciality Clinic" },
      {
        name: "description",
        content:
          "Our mission, vision and values, and the journey of Amba Dialysis Speciality Clinic in Addis Ababa since July 2024.",
      },
    ],
    links: [{ rel: "canonical", href: "https://thoughtful-amba-care-link.base44.app/vision" }],
  }),
  component: VisionPage,
});

function VisionPage() {
  return (
    <>
      <PageHero
        eyebrow="Our vision"
        title="Building the future of healthcare in Ethiopia"
        intro="To become a leading hospital-level medical center in Ethiopia, providing comprehensive healthcare services and multiple medical specialties."
      />
      <MissionVision />
      <Journey />
      <Roadmap />
      <CtaBand />
    </>
  );
}