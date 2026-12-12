import { ChevronDown } from "lucide-react";
import { useLang } from "@/lib/i18n";

export default function FaqList() {
  const { c } = useLang();

  return (
    <ul className="divide-y divide-border overflow-hidden rounded-card border border-border/70 bg-white">
      {c.faqs.map((faq, index) => (
        <li key={faq.q}>
          <details className="group" open={index === 0}>
            <summary className="flex cursor-pointer list-none items-start justify-between gap-4 px-5 py-4 text-sm font-semibold text-navy transition-colors hover:bg-surface/60 [&::-webkit-details-marker]:hidden">
              {faq.q}
              <ChevronDown
                className="mt-0.5 h-4 w-4 shrink-0 text-teal transition-transform group-open:rotate-180"
                aria-hidden="true"
              />
            </summary>
            <p className="px-5 pb-5 text-sm leading-relaxed text-navy/65">{faq.a}</p>
          </details>
        </li>
      ))}
    </ul>
  );
}