import { cn } from "@/lib/utils";
import { LOGO } from "@/lib/content";

/**
 * The clinic's own logo file, shown on a white tile so it stays legible on both
 * the white header and the navy footer. Never recoloured or stretched.
 */
export function LogoMark({ className }) {
  return (
    <img
      src={LOGO}
      alt=""
      aria-hidden="true"
      className={cn("h-11 w-11 shrink-0 rounded-md bg-white object-contain", className)}
    />
  );
}

export default function Logo({ className, variant = "dark", compact = false }) {
  return (
    <span className={cn("flex items-center gap-3", className)}>
      <LogoMark className={compact ? "h-10 w-10" : "h-12 w-12"} />
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-heading text-[1.02rem] font-semibold tracking-tight sm:text-[1.12rem]",
            variant === "light" ? "text-white" : "text-navy"
          )}
        >
          Amba Dialysis
        </span>
        <span
          className={cn(
            "mt-1 text-[0.6rem] font-semibold uppercase tracking-[0.24em]",
            variant === "light" ? "text-white/70" : "text-teal"
          )}
        >
          Speciality Clinic
        </span>
      </span>
    </span>
  );
}