import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { useLang } from "@/lib/i18n";
import Reveal from "@/components/site/Reveal";

export default function AboutMoreInfo() {
  const { c } = useLang();
  const page = c.aboutPage;

  return (
    <section className="bg-surface py-16 sm:py-20">
      <div className="container-wide">
        <Reveal className="max-w-2xl">
          <h2 className="text-2xl font-semibold text-navy sm:text-3xl">{page.moreTitle}</h2>
          <p className="mt-3 text-base leading-relaxed text-navy/70">{page.moreIntro}</p>
        </Reveal>

        <div className="mt-8 grid gap-8 sm:grid-cols-2 sm:gap-5">
          {page.more.map((item, index) => (
            <Reveal key={item.to} delay={index * 80}>
              <Link
                to={item.to}
                className="group flex h-full flex-col justify-between border border-border bg-white p-7 transition-colors hover:border-teal"
              >
                <div>
                  <h3 className="font-heading text-lg font-semibold text-navy">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-navy/65">{item.text}</p>
                </div>
                <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-teal">
                  {item.label}
                  <ArrowRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}