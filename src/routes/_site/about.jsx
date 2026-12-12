import { createFileRoute } from "@tanstack/react-router";
import { useLang } from "@/lib/i18n";
import AboutHero from "@/components/about/AboutHero";
import AboutIntro from "@/components/about/AboutIntro";
import AboutEditorial from "@/components/about/AboutEditorial";
import AboutMoreInfo from "@/components/about/AboutMoreInfo";
import MissionVision from "@/components/home/MissionVision";
import Journey from "@/components/home/Journey";
import DoctorsSection from "@/components/home/DoctorsSection";
import GallerySection from "@/components/home/GallerySection";
import CtaBand from "@/components/site/CtaBand";
import CompanySection from "@/components/site/CompanySection";

export const Route = createFileRoute("/_site/about")({
  head: () => ({
    meta: [
      { title: "About Our Clinic | Amba Dialysis Speciality Clinic" },
      {
        name: "description",
        content:
          "Founded in July 2024 by Dr. Ambachew Adebabay, Amba Dialysis Speciality Clinic provides dialysis and internal medicine services in Addis Ababa, Ethiopia.",
      },
      { property: "og:title", content: "About Amba Dialysis Speciality Clinic" },
    ],
    links: [{ rel: "canonical", href: "https://thoughtful-amba-care-link.base44.app/about" }],
  }),
  component: AboutPage,
});

function AboutPage() {
  const { c } = useLang();

  return (
    <>
      <AboutHero />
      <AboutIntro />
      {c.aboutPage.sections.map((section, index) => (
        <AboutEditorial key={section.heading} section={section} index={index} />
      ))}
      <MissionVision />
      <Journey />
      <DoctorsSection />
      <GallerySection />
      <AboutMoreInfo />
      <CompanySection />
      <CtaBand />
    </>
  );
}