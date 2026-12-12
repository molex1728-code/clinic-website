import { Compass, Gem } from "lucide-react";
import { useLang } from "@/lib/i18n";
import Reveal from "@/components/site/Reveal";
import SectionHeading from "@/components/site/SectionHeading";

export default function MissionVision() {
  const { c } = useLang();

  return (
    <section className="py-20 sm:py-24">
      <div className="container-wide">
        <SectionHeading eyebrow={c.missionVision.eyebrow} title={c.missionVision.heading} />

        <div className="mt-12 grid gap-5 lg:grid-cols-2">
          <Reveal>
            <div className="flex h-full flex-col rounded-card bg-navy p-8 text-white">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-white/10 text-gold-sun">
                <Compass className="h-6 w-6" aria-hidden="true" />
              </span>
              <h3 className="mt-5 font-heading text-xl font-semibold">{c.missionVision.mission.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-white/75">{c.missionVision.mission.text}</p>
            </div>
          </Reveal>

          <Reveal delay={90}>
            <div className="flex h-full flex-col rounded-card border border-teal/20 bg-teal-soft p-8">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-white text-teal">
                <Gem className="h-6 w-6" aria-hidden="true" />
              </span>
              <h3 className="mt-5 font-heading text-xl font-semibold text-navy">{c.missionVision.vision.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-navy/70">{c.missionVision.vision.text}</p>
            </div>
          </Reveal>
        </div>

        <Reveal delay={120} className="mt-8 rounded-card border border-border/70 bg-white p-7">
          <h3 className="font-heading text-base font-semibold text-navy">{c.missionVision.values.title}</h3>
          <ul className="mt-4 flex flex-wrap gap-2">
            {c.missionVision.values.items.map((value) => (
              <li
                key={value}
                className="rounded-full border border-gold/30 bg-gold-soft px-4 py-2 text-xs font-semibold text-navy"
              >
                {value}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}