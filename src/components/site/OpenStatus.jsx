import { useEffect, useState } from "react";
import { useLang } from "@/lib/i18n";
import { getOpenStatus } from "@/lib/hours";
import { cn } from "@/lib/utils";

export default function OpenStatus({ variant = "dark", className }) {
  const { c } = useLang();
  const [status, setStatus] = useState(null);

  useEffect(() => {
    setStatus(getOpenStatus());
  }, []);

  if (!status) {
    return (
      <span
        className={cn(
          "inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-semibold",
          variant === "light" ? "border-white/20 text-white/60" : "border-border text-navy/50",
          className
        )}
      >
        <span className="h-2 w-2 rounded-full bg-current opacity-40" aria-hidden="true" />
        {c.hours.note}
      </span>
    );
  }

  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-semibold",
        status.open
          ? variant === "light"
            ? "bg-teal/20 text-teal-soft"
            : "bg-teal-soft text-teal-dark"
          : variant === "light"
            ? "bg-white/10 text-white/70"
            : "bg-surface-deep text-navy/60",
        className
      )}
    >
      <span
        className={cn(
          "h-2 w-2 rounded-full",
          status.open ? "bg-teal pulse-ring" : "bg-navy/40"
        )}
        aria-hidden="true"
      />
      {status.open ? c.hours.openNow : c.hours.closedNow}
    </span>
  );
}