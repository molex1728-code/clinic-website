import { createFileRoute } from "@tanstack/react-router";
import LegalPage from "@/components/site/LegalPage";

export const Route = createFileRoute("/_site/privacy-policy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy | Amba Dialysis Speciality Clinic" },
      {
        name: "description",
        content: "How Amba Dialysis Speciality Clinic handles the information you share through this website.",
      },
    ],
  }),
  component: () => <LegalPage pageKey="privacy" />,
});