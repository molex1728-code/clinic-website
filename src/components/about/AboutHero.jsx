import { Link } from "@tanstack/react-router";
import { ChevronRight, Phone } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { CLINIC, IMAGES } from "@/lib/content";
import { Image } from "@/components/ui/image";

export default function AboutHero() {
  const { c } = useLang();
  const page = c.aboutPage;

  return (
    <section className="relative isolate overflow-hidden bg-navy-deep">
      <div className="absolute inset-0" aria-hidden="true">
        <Image src={IMAGES.exterior} alt="" className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-deep/95 via-navy-deep/85 to-navy-deep/30" />
      </div>

      <div className="container-wide relative z-10 pb-16 pt-20 sm:pb-20 sm:pt-24 lg:pb-24 lg:pt-28">
        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-white/60">
          <Link to="/" className="transition-colors hover:text-white">
            {c.common.home}
          </Link>
          <ChevronRight className="h-3 w-3" aria-hidden="true" />
          <span className="text-white/85">{c.nav.about}</span>
        </nav>

        <p className="mt-8 text-[0.7rem] font-semibold uppercase tracking-[0.24em] text-gold-sun">{page.eyebrow}</p>
        <h1 className="mt-4 max-w-4xl text-balance font-heading text-4xl font-bold leading-[1.05] text-white sm:text-5xl lg:text-[3.5rem]">
          {page.title}
        </h1>
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">{page.intro}</p>

        <div className="mt-9 flex flex-wrap items-center gap-3">
          <Link
            to="/contact"
            className="inline-flex min-h-12 items-center rounded-full bg-teal px-6 text-sm font-semibold text-white transition-colors hover:bg-teal-dark"
          >
            {c.nav.book}
          </Link>
          <a
            href={CLINIC.tel}
            className="inline-flex min-h-12 items-center gap-2 rounded-full border border-white/30 px-6 text-sm font-semibold text-white transition-colors hover:border-white hover:bg-white/10"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            {c.utility.call}
          </a>
        </div>

        <p className="mt-10 border-t border-white/15 pt-5 text-xs text-white/60">{page.heroNote}</p>
      </div>
    </section>
  );
}