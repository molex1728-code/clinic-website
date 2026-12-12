import { Outlet, createFileRoute } from "@tanstack/react-router";
import { LanguageProvider, useLang } from "@/lib/i18n";
import Header from "@/components/site/Header";
import Footer from "@/components/site/Footer";
import MobileActionBar from "@/components/site/MobileActionBar";
import FloatingWhatsApp from "@/components/site/FloatingWhatsApp";
import { CLINIC, IMAGES } from "@/lib/content";

export const Route = createFileRoute("/_site")({
  component: SiteLayout,
});

const SCHEMA = {
  "@context": "https://schema.org",
  "@type": "MedicalClinic",
  name: CLINIC.name,
  url: "https://thoughtful-amba-care-link.base44.app",
  telephone: "+251911244505",
  email: CLINIC.email,
  description:
    "Dialysis and internal medicine clinic in Addis Ababa, Ethiopia, offering renal care, laboratory and ultrasound services.",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Addis Ababa",
    addressCountry: "ET",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: CLINIC.lat,
    longitude: CLINIC.lng,
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "07:00",
      closes: "18:00",
    },
  ],
  founder: { "@type": "Person", name: CLINIC.founder },
  foundingDate: CLINIC.founded,
  medicalSpecialty: ["Nephrology", "InternalMedicine"],
  image: IMAGES.exterior,
  sameAs: [CLINIC.maps],
};

function SiteLayout() {
  return (
    <LanguageProvider>
      <SiteChrome />
    </LanguageProvider>
  );
}

function SiteChrome() {
  const { c } = useLang();

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[80] focus:rounded-lg focus:bg-navy focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        {c.nav.skip}
      </a>
      <Header />
      <main id="main" className="flex-1 pb-16 md:pb-0">
        <Outlet />
      </main>
      <Footer />
      <MobileActionBar />
      <FloatingWhatsApp />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(SCHEMA) }} />
    </div>
  );
}