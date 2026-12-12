import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { CLINIC, WHATSAPP_URL } from "@/lib/content";

export default function ContactDetails({ compact = false }) {
  const { c } = useLang();

  const items = [
    {
      icon: Phone,
      label: c.contact.callTitle,
      value: CLINIC.phoneDisplay,
      href: CLINIC.tel,
      external: false,
    },
    {
      icon: MessageCircle,
      label: c.contact.whatsappTitle,
      value: c.contact.whatsappText,
      href: WHATSAPP_URL,
      external: true,
    },
    {
      icon: Mail,
      label: c.contact.emailTitle,
      value: CLINIC.email,
      href: `mailto:${CLINIC.email}`,
      external: false,
    },
    {
      icon: MapPin,
      label: c.contact.visitTitle,
      value: CLINIC.address,
      href: CLINIC.maps,
      external: true,
    },
  ];

  return (
    <ul className={compact ? "grid gap-3 sm:grid-cols-2" : "grid gap-4 sm:grid-cols-2"}>
      {items.map((item) => (
        <li key={item.label}>
          <a
            href={item.href}
            {...(item.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            className="group flex h-full items-start gap-4 rounded-2xl border border-border/70 bg-white p-5 transition-colors hover:border-teal/40"
          >
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-teal-soft text-teal transition-colors group-hover:bg-teal group-hover:text-white">
              <item.icon className="h-5 w-5" aria-hidden="true" />
            </span>
            <span className="min-w-0">
              <span className="block text-xs font-semibold uppercase tracking-[0.14em] text-navy/45">
                {item.label}
              </span>
              <span className="mt-1 block break-words text-sm font-semibold text-navy">{item.value}</span>
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}