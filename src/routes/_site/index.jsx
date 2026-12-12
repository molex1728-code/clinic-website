import { createFileRoute } from "@tanstack/react-router";
import Hero from "@/components/home/Hero";
import QuickActions from "@/components/home/QuickActions";
import Welcome from "@/components/home/Welcome";
import AboutSection from "@/components/home/AboutSection";
import ServicesSection from "@/components/home/ServicesSection";
import FirstVisit from "@/components/home/FirstVisit";
import DoctorsSection from "@/components/home/DoctorsSection";
import WhySection from "@/components/home/WhySection";
import MissionVision from "@/components/home/MissionVision";
import Journey from "@/components/home/Journey";
import Roadmap from "@/components/home/Roadmap";
import GallerySection from "@/components/home/GallerySection";
import LocationSection from "@/components/home/LocationSection";
import CompanySection from "@/components/site/CompanySection";
import ContactSection from "@/components/home/ContactSection";
import { IMAGES } from "@/lib/content";

export const Route = createFileRoute("/_site/")({
  head: () => ({
    meta: [
      { title: "Amba Dialysis Speciality Clinic | Dialysis & Internal Medicine in Addis Ababa" },
      {
        name: "description",
        content:
          "Amba Dialysis Speciality Clinic in Addis Ababa provides renal care and dialysis, internal medicine, laboratory and ultrasound services. Open Monday to Saturday, 7:00 AM to 6:00 PM.",
      },
      { property: "og:title", content: "Amba Dialysis Speciality Clinic | Addis Ababa" },
      {
        property: "og:description",
        content:
          "Quality healthcare and compassionate care in Addis Ababa: dialysis, internal medicine, laboratory and ultrasound services.",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: IMAGES.exterior },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: IMAGES.exterior },
      { name: "twitter:title", content: "Amba Dialysis Speciality Clinic | Addis Ababa" },
    ],
    links: [
      { rel: "canonical", href: "https://thoughtful-amba-care-link.base44.app/" },
      { rel: "alternate", hrefLang: "en", href: "https://thoughtful-amba-care-link.base44.app/" },
      { rel: "alternate", hrefLang: "am", href: "https://thoughtful-amba-care-link.base44.app/" },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  return (
    <>
      <Hero />
      <QuickActions />
      <Welcome />
      <AboutSection />
      <ServicesSection />
      <FirstVisit />
      <DoctorsSection />
      <WhySection />
      <MissionVision />
      <Journey />
      <Roadmap />
      <GallerySection />
      <LocationSection />
      <CompanySection />
      <ContactSection />
    </>
  );
}