import { useLang } from "@/lib/i18n";
import Reveal from "@/components/site/Reveal";
import SectionHeading from "@/components/site/SectionHeading";

export default function Journey() {
  const { c } = useLang();

  return (
    <section className="bg-surface py-20 sm:py-24">
      <div className="container-wide grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <SectionHeading eyebrow={c.journey.eyebrow} title={c.journey.heading} intro={c.journey.intro} />

        <ol className="relative border-l border-gold/40 pl-6 sm:pl-8">
          {c.journey.items.map((item, index) => (
            <Reveal as="li" key={item.title} delay={index * 70} className="relative pb-9 last:pb-0">
              <span
                className="absolute -left-[31px] top-1.5 h-3 w-3 rounded-full border-2 border-surface bg-gold sm:-left-[39px]"
                aria-hidden="true"
              />
              <h3 className="font-heading text-base font-semibold text-navy">{item.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-navy/65">{item.text}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}