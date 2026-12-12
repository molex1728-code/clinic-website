import { cn } from "@/lib/utils";
import Reveal from "@/components/site/Reveal";

export default function SectionHeading({ eyebrow, title, intro, align = "left", tone = "dark", className }) {
  return (
    <Reveal className={cn("max-w-3xl", align === "center" && "mx-auto text-center", className)}>
      {eyebrow ? (
        <span className={cn("eyebrow", tone === "light" && "text-teal-soft")}>
          <span className={cn("h-px w-8", tone === "light" ? "bg-gold-sun" : "bg-gold")} aria-hidden="true" />
          {eyebrow}
        </span>
      ) : null}
      <h2
        className={cn(
          "mt-4 text-3xl font-semibold sm:text-4xl lg:text-[2.7rem]",
          tone === "light" ? "text-white" : "text-navy"
        )}
      >
        {title}
      </h2>
      {intro ? (
        <p
          className={cn(
            "mt-5 text-base leading-relaxed sm:text-[1.05rem]",
            tone === "light" ? "text-white/75" : "text-navy/70"
          )}
        >
          {intro}
        </p>
      ) : null}
    </Reveal>
  );
}