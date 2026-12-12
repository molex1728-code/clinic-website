import { Link } from "@tanstack/react-router";
import { ArrowRight, CalendarCheck, MessageCircle, Stethoscope, UserRoundPlus } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { WHATSAPP_URL } from "@/lib/content";

const ICONS = {
  book: CalendarCheck,
  doctors: Stethoscope,
  refer: UserRoundPlus,
  call: MessageCircle,
};

export default function QuickActions() {
  const { c } = useLang();

  return (
    <section aria-label={c.quick.heading} className="relative z-20 -mt-14 lg:-mt-20">
      <div className="container-wide">
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {c.quick.items.map((item) => {
            const Icon = ICONS[item.key] ?? CalendarCheck;
            const inner = (
              <>
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-teal-soft text-teal transition-colors group-hover:bg-teal group-hover:text-white">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <span className="mt-5 flex items-start justify-between gap-3">
                  <span className="font-heading text-[1.02rem] font-semibold leading-snug text-navy">
                    {item.title}
                  </span>
                  <ArrowRight
                    className="mt-1 h-4 w-4 shrink-0 text-navy/30 transition-all group-hover:translate-x-1 group-hover:text-teal"
                    aria-hidden="true"
                  />
                </span>
                <span className="mt-2 block text-sm leading-relaxed text-navy/60">{item.text}</span>
              </>
            );

            const className =
              "group flex h-full flex-col rounded-card border border-border/70 bg-white p-6 shadow-soft transition-all hover:-translate-y-1 hover:border-teal/30 hover:shadow-lift";

            return (
              <li key={item.key} className="h-full">
                {item.href === "whatsapp" || item.key === "call" ? (
                  <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className={className}>
                    {inner}
                  </a>
                ) : item.service ? (
                  <Link to={item.to} hash="appointment" search={{ service: item.service }} className={className}>
                    {inner}
                  </Link>
                ) : (
                  <Link to={item.to} className={className}>
                    {inner}
                  </Link>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}