import { Factory, HardHat, Landmark, Sprout, Store, Truck, Users } from "lucide-react";
import { Image } from "@/components/ui/image";
import Reveal from "@/components/site/Reveal";
import { useLang } from "@/lib/i18n";
import { LOGO, PARENT_COMPANY } from "@/lib/content";

const ICONS = [Sprout, Factory, HardHat, Store, Truck, Landmark, Users];

export default function CompanySection() {
  const { c } = useLang();
  const company = c.company;

  return (
    <section className="bg-white py-20 sm:py-24" aria-labelledby="company-heading">
      <div className="container-wide">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-stretch">
          <Reveal className="lg:col-span-5">
            <div className="h-full rounded-card bg-navy p-8 text-white sm:p-10">
              <h2 id="company-heading" className="text-2xl text-white sm:text-3xl">
                {PARENT_COMPANY.nameEn}
              </h2>
              <p className="mt-3 font-heading text-sm leading-relaxed text-teal-soft" lang="am">
                {PARENT_COMPANY.nameAm}
              </p>
              <span className="horizon mt-6" aria-hidden="true" />
              <p className="mt-6 text-sm leading-relaxed text-white/80 sm:text-base">
                {company.text}
              </p>
            </div>
          </Reveal>

          <Reveal className="lg:col-span-7" delay={80}>
            <div className="flex h-full flex-col justify-center gap-6 rounded-card border-2 border-teal bg-white p-8 shadow-lift sm:flex-row sm:items-center sm:p-10">
              <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-2xl border border-border bg-white p-2">
                <Image
                  src={LOGO}
                  alt={company.featuredTitle}
                  fittingType="fit"
                  className="h-full w-full object-contain"
                />
              </div>
              <div>
                <h3 className="text-xl text-navy sm:text-2xl">{company.featuredTitle}</h3>
                <p className="mt-2 text-sm font-semibold text-teal-dark">{company.featuredLine}</p>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {company.featuredText}
                </p>
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal className="mt-16" delay={120}>
          <h3 className="text-center font-heading text-xl text-navy sm:text-2xl">
            {company.activitiesTitle}
          </h3>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {company.activities.map((title, index) => {
              const Icon = ICONS[index] ?? Sprout;
              return (
                <li
                  key={title}
                  className="group flex items-center gap-4 rounded-2xl border border-border/70 bg-surface/60 p-5 shadow-soft transition-colors hover:border-teal/60 hover:bg-white"
                >
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-navy text-gold-sun">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <p className="text-sm font-medium leading-snug text-navy">{title}</p>
                </li>
              );
            })}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}