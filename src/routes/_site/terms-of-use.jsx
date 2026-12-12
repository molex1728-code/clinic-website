import { createFileRoute } from "@tanstack/react-router";
import LegalPage from "@/components/site/LegalPage";

export const Route = createFileRoute("/_site/terms-of-use")({
  head: () => ({
    meta: [
      { title: "Terms of Use | Amba Dialysis Speciality Clinic" },
      {
        name: "description",
        content: "The terms that apply when you use the Amba Dialysis Speciality Clinic website.",
      },
    ],
  }),
  component: () => <LegalPage pageKey="terms" />,
});