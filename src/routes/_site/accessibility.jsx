import { createFileRoute } from "@tanstack/react-router";
import LegalPage from "@/components/site/LegalPage";

export const Route = createFileRoute("/_site/accessibility")({
  head: () => ({
    meta: [
      { title: "Accessibility | Amba Dialysis Speciality Clinic" },
      {
        name: "description",
        content: "How this website is built for accessibility, and how to reach us if something is hard to use.",
      },
    ],
  }),
  component: () => <LegalPage pageKey="accessibility" />,
});