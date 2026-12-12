import { Link } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { IMAGES } from "@/lib/content";

export default function PageHero({ eyebrow, title, intro, image = IMAGES.exterior, children }) {
  const { c } = useLang();

  return (
    <section className="relative isolate overflow-hidden bg-navy">
      <div className="absolute inset-0" aria-hidden="true">
        <img src={image} alt="" className="h-full w-full object-cover object-center opacity-70" />
        <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/90 to-navy/55" />
      </div>

      <div className="container-wide relative z-10 py-14 sm:py-20">
        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-white/60">
          <Link to="/" className="transition-colors hover:text-white">
            {c.common.home}
          </Link>
          <ChevronRight className="h-3 w-3" aria-hidden="true" />
          <span className="text-white/85">{title}</span>
        </nav>

        <span className="eyebrow mt-6 text-teal-soft">
          <span className="h-px w-8 bg-gold-sun" aria-hidden="true" />
          {eyebrow}
        </span>
        <h1 className="mt-4 max-w-3xl text-balance font-heading text-3xl font-semibold leading-[1.1] text-white sm:text-4xl lg:text-[3rem]">
          {title}
        </h1>
        {intro ? <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/75">{intro}</p> : null}
        {children}
      </div>
    </section>
  );
}