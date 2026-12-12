import {
  Activity,
  FlaskConical,
  HeartHandshake,
  HeartPulse,
  ShieldCheck,
  Stethoscope,
  TrendingUp,
} from "lucide-react";
import { useLang } from "@/lib/i18n";
import Reveal from "@/components/site/Reveal";
import SectionHeading from "@/components/site/SectionHeading";

const ICONS = [HeartHandshake, Activity, Stethoscope, FlaskConical, HeartPulse, ShieldCheck, TrendingUp];

export default function WhySection() {
  const { c } = useLang();

  return (
    <section className="bg-surface py-20 sm:py-24">
      <div className="container-wide">
        <SectionHeading eyebrow={c.why.eyebrow} title={c.why.heading} intro={c.why.intro} />

        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {c.why.items.map((item, index) => {
            const Icon = ICONS[index] ?? ShieldCheck;
            return (
              <Reveal as="li" key={item.title} delay={index * 60}>
                <div className="flex h-full flex-col rounded-card border border-border/70 bg-white p-6 transition-shadow hover:shadow-soft">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-teal-soft text-teal">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 font-heading text-base font-semibold text-navy">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-navy/65">{item.text}</p>
                </div>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}