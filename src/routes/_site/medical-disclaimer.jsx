import { createFileRoute } from "@tanstack/react-router";
import LegalPage from "@/components/site/LegalPage";

export const Route = createFileRoute("/_site/medical-disclaimer")({
  head: () => ({
    meta: [
      { title: "Medical Disclaimer | Amba Dialysis Speciality Clinic" },
      {
        name: "description",
        content: "Information on this website is general information, not medical advice.",
      },
    ],
  }),
  component: () => <LegalPage pageKey="disclaimer" />,
});