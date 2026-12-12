import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import PageHero from "@/components/site/PageHero";
import CtaBand from "@/components/site/CtaBand";
import Reveal from "@/components/site/Reveal";
import { SERVICE_IMAGE } from "@/lib/content";
import { useLang } from "@/lib/i18n";
import { Image } from "@/components/ui/image";

export const Route = createFileRoute("/_site/departments")({
  head: () => ({
    meta: [
      { title: "Departments | Amba Dialysis Speciality Clinic" },
      {
        name: "description",
        content:
          "Explore the dialysis unit, internal medicine, laboratory and ultrasound departments at Amba Dialysis Speciality Clinic in Addis Ababa.",
      },
    ],
    links: [{ rel: "canonical", href: "https://thoughtful-amba-care-link.base44.app/departments" }],
  }),
  component: DepartmentsPage,
});

function DepartmentsPage() {
  const { c } = useLang();

  return (
    <>
      <PageHero eyebrow={c.departments.eyebrow} title={c.departments.heading} intro={c.departments.intro} />

      <section className="py-20 sm:py-24">
        <div className="container-wide">
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {c.services.items.map((department, index) => (
              <Reveal as="li" key={department.slug} id={department.slug} delay={index * 60} className="scroll-mt-28">
                <div className="flex h-full flex-col overflow-hidden rounded-card border border-border/70 bg-white shadow-soft">
                  <div className="relative">
                    {/* PLACEHOLDER: replace with the clinic's own photograph */}
                    <Image
                      src={SERVICE_IMAGE[department.slug]}
                      alt={department.name}
                      className="aspect-[16/10] w-full object-cover"
                      loading="lazy"
                    />
                    {department.badge ? (
                      <span className="absolute left-3 top-3 rounded-full bg-gold px-2.5 py-1 text-[0.6rem] font-semibold uppercase tracking-[0.12em] text-white">
                        {c.services[department.badge]}
                      </span>
                    ) : null}
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="font-heading text-base font-semibold text-navy">{department.name}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-navy/65">{department.description}</p>
                    <Link
                      to="/services"
                      hash={department.slug}
                      className="mt-auto inline-flex min-h-11 items-center gap-1.5 pt-4 text-xs font-semibold text-teal transition-colors hover:text-teal-dark"
                    >
                      {c.services.learnMore}
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand />
    </>
  );
}