import { useLang } from "@/lib/i18n";
import Reveal from "@/components/site/Reveal";
import SectionHeading from "@/components/site/SectionHeading";

export default function Roadmap() {
  const { c } = useLang();

  return (
    <section className="relative isolate overflow-hidden bg-navy py-20 text-white sm:py-24">
      <div
        className="absolute inset-0 -z-10"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(60% 55% at 15% 10%, rgba(22,166,161,0.35) 0%, rgba(22,166,161,0) 60%), radial-gradient(55% 50% at 85% 85%, rgba(240,176,0,0.18) 0%, rgba(240,176,0,0) 65%)",
        }}
      />
      <div className="container-wide">
        <SectionHeading
          eyebrow={c.roadmap.eyebrow}
          title={c.roadmap.heading}
          intro={c.roadmap.intro}
          tone="light"
        />

        <ol className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {c.roadmap.items.map((item, index) => (
            <Reveal as="li" key={item.title} delay={(index % 3) * 80}>
              <div className="flex h-full gap-4 rounded-card border border-white/10 bg-white/[0.06] p-5 backdrop-blur-sm transition-colors hover:border-teal/40 hover:bg-white/[0.1]">
                <span className="font-heading text-2xl font-semibold leading-none text-gold-sun/80">
                  {`${index + 1}`.padStart(2, "0")}
                </span>
                <div>
                  <h3 className="font-heading text-[0.98rem] font-semibold leading-snug text-white">{item.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-white/65">{item.text}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}