import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { IMAGES } from "@/lib/content";
import { Image } from "@/components/ui/image";
import Reveal from "@/components/site/Reveal";

export default function Welcome() {
  const { c } = useLang();

  return (
    <section className="py-20 sm:py-24">
      <div className="container-wide grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <Reveal className="order-2 lg:order-1">
          <figure className="relative overflow-hidden rounded-card bg-surface">
            {/* The clinic's own photograph of the building and entrance. */}
            <Image
              src={IMAGES.coveredEntrance}
              alt={c.welcome.caption}
              className="aspect-[4/3] w-full object-cover"
              loading="lazy"
            />
            <figcaption className="absolute inset-x-4 bottom-4 rounded-xl bg-white/95 px-4 py-3 text-xs font-semibold text-navy shadow-soft backdrop-blur">
              {c.welcome.caption}
            </figcaption>
          </figure>
        </Reveal>

        <Reveal delay={80} className="order-1 lg:order-2">
          <span className="eyebrow">
            <span className="h-px w-8 bg-gold" aria-hidden="true" />
            {c.welcome.eyebrow}
          </span>
          <h2 className="mt-4 text-3xl font-semibold text-navy sm:text-4xl">{c.welcome.heading}</h2>
          <p className="mt-5 text-base leading-relaxed text-navy/70">{c.welcome.text}</p>
          <p className="mt-4 text-base leading-relaxed text-navy/70">{c.welcome.secondary}</p>
          <Link
            to="/about"
            className="mt-8 inline-flex min-h-12 items-center gap-2 rounded-full border border-navy/20 px-6 text-sm font-semibold text-navy transition-colors hover:border-teal hover:text-teal"
          >
            {c.welcome.cta}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}