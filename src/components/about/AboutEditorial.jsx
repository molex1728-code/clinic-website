import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { IMAGES } from "@/lib/content";
import { Image } from "@/components/ui/image";
import Reveal from "@/components/site/Reveal";
import { cn } from "@/lib/utils";

export default function AboutEditorial({ section, index }) {
  const flipped = index % 2 === 1;

  return (
    <section className="border-b border-border bg-white py-16 sm:py-20">
      <div className="container-wide grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <Reveal className={cn(flipped && "lg:order-2")}>
          <span className="text-[0.65rem] font-semibold uppercase tracking-[0.22em] text-teal">
            {section.eyebrow}
          </span>
          <h2 className="mt-4 text-3xl font-semibold text-navy sm:text-4xl">{section.heading}</h2>
          <div className="mt-5 space-y-4 text-base leading-relaxed text-navy/70">
            {section.body.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <Link
            to={section.to}
            className="mt-7 inline-flex items-center gap-2 border-b-2 border-gold pb-1 text-sm font-semibold text-navy transition-colors hover:border-teal hover:text-teal"
          >
            {section.linkLabel}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </Reveal>

        <Reveal delay={90} className={cn(flipped && "lg:order-1")}>
          <figure className="overflow-hidden border border-border bg-surface">
            <Image
              src={IMAGES[section.image]}
              alt={section.imageAlt}
              className="aspect-[4/3] w-full object-cover"
              loading="lazy"
            />
          </figure>
        </Reveal>
      </div>
    </section>
  );
}