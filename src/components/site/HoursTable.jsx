import { useEffect, useState } from "react";
import { useLang } from "@/lib/i18n";
import { getOpenStatus } from "@/lib/hours";
import { cn } from "@/lib/utils";

const ROWS = [
  { key: "weekdays", days: [1, 2, 3, 4, 5, 6] },
  { key: "sunday", days: [0] },
];

export default function HoursTable({ className }) {
  const { c } = useLang();
  const [today, setToday] = useState(null);

  useEffect(() => {
    setToday(getOpenStatus().day);
  }, []);

  return (
    <div className={cn("overflow-hidden rounded-2xl border border-border bg-white", className)}>
      <table className="w-full border-collapse text-sm">
        <caption className="sr-only">{c.contact.hoursTitle}</caption>
        <tbody>
          {ROWS.map((row) => {
            const isToday = today !== null && row.days.includes(today);
            return (
              <tr
                key={row.key}
                className={cn(
                  "border-b border-border/70 last:border-b-0",
                  isToday && "bg-teal-soft/70"
                )}
              >
                <th scope="row" className="px-5 py-4 text-left font-medium text-navy">
                  <span className="flex items-center gap-2">
                    {c.hours[row.key]}
                    {isToday ? (
                      <span className="rounded-full bg-teal px-2 py-0.5 text-[0.6rem] font-semibold uppercase tracking-wide text-white">
                        {c.hours.today}
                      </span>
                    ) : null}
                  </span>
                </th>
                <td className="px-5 py-4 text-right text-navy/70">
                  {row.key === "weekdays" ? c.hours.weekdaysTime : c.hours.closed}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
      <p className="border-t border-border/70 bg-surface px-5 py-3 text-[0.7rem] leading-relaxed text-navy/55">
        {c.hours.note}
      </p>
    </div>
  );
}