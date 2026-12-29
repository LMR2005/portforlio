import type { ReactNode } from "react";
import Reveal from "@/components/ui/Reveal";

type SectionHeadingProps = {
  label: string;
  title: ReactNode;
  description?: ReactNode;
  /** Used to label the heading for assistive tech. */
  id?: string;
  align?: "split" | "center";
  className?: string;
};

/**
 * Shared editorial section header: mono index label, large Space Grotesk
 * heading and an optional supporting paragraph.
 */
export default function SectionHeading({
  label,
  title,
  description,
  id,
  align = "split",
  className = "",
}: SectionHeadingProps) {
  const centered = align === "center";

  return (
    <div
      className={[
        "grid gap-6 lg:gap-12",
        centered ? "justify-items-center text-center" : "lg:grid-cols-[1.15fr_0.85fr] lg:items-end",
        className,
      ].join(" ")}
    >
      <div className={centered ? "flex flex-col items-center" : ""}>
        <Reveal>
          <div className={`flex items-center gap-3 ${centered ? "justify-center" : ""}`}>
            <span aria-hidden className="h-px w-7 bg-gradient-to-r from-accent to-sky" />
            <span className="text-label text-sky/90">{label}</span>
          </div>
        </Reveal>
        <Reveal delay={0.07}>
          <h2
            id={id}
            className="mt-5 font-display text-[clamp(2.15rem,4.9vw,4rem)] leading-[0.98] font-semibold tracking-[-0.042em] text-ink"
          >
            {title}
          </h2>
        </Reveal>
      </div>

      {description ? (
        <Reveal delay={0.14} className={centered ? "max-w-2xl" : "lg:pb-1.5"}>
          <p
            className={[
              "text-[15px] leading-[1.8] text-muted sm:text-base",
              centered ? "" : "max-w-xl lg:border-l lg:border-line/70 lg:pl-7",
            ].join(" ")}
          >
            {description}
          </p>
        </Reveal>
      ) : null}
    </div>
  );
}
