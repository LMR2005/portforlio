import Image from "next/image";
import Reveal from "@/components/ui/Reveal";
import { educationMilestones, educationSection } from "@/data/education";

function StatusBadge({ status, tone }: { status: string; tone: "graduated" | "current" }) {
  const current = tone === "current";
  return (
    <span
      className={[
        "inline-flex items-center gap-2 rounded-full border px-4 py-2 font-mono text-[10px] tracking-[0.16em] uppercase",
        current
          ? "border-[#38bdf8]/30 bg-[#38bdf8]/[0.08] text-[#8edfff] shadow-[0_0_24px_rgba(56,189,248,0.12)]"
          : "border-white/12 bg-white/[0.04] text-[#d7e3f3]",
      ].join(" ")}
    >
      <span
        className={`h-1.5 w-1.5 rounded-full ${current ? "bg-[#38bdf8] shadow-[0_0_10px_rgba(56,189,248,1)]" : "bg-[#93a5bf]"}`}
      />
      {status}
    </span>
  );
}

export default function Education() {
  return (
    <section
      id={educationSection.id}
      aria-labelledby="education-heading"
      className="relative overflow-hidden bg-[#080D18] py-24 sm:py-28 lg:py-32"
    >
      {/* starfield / glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-55"
        style={{
          backgroundImage:
            "radial-gradient(circle at 12% 18%, rgba(191,219,254,0.42) 0 1px, transparent 1px), radial-gradient(circle at 82% 16%, rgba(125,211,252,0.35) 0 1px, transparent 1px), radial-gradient(circle at 24% 72%, rgba(148,163,184,0.28) 0 1px, transparent 1px), radial-gradient(circle at 72% 64%, rgba(96,165,250,0.25) 0 1px, transparent 1px), radial-gradient(circle at 54% 28%, rgba(148,163,184,0.22) 0 1px, transparent 1px)",
          backgroundSize: "100% 100%",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[58%] h-[520px] w-[860px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(37,99,235,0.2),rgba(56,189,248,0.08)_32%,transparent_72%)] blur-3xl"
      />

      <div className="shell relative">
        {/* Header */}
        <div className="max-w-[980px]">
          <Reveal>
            <p className="font-mono text-[12px] tracking-[0.28em] text-[#4da6ff] uppercase sm:text-[13px]">
              {educationSection.eyebrow}
            </p>
          </Reveal>
          <Reveal delay={0.06}>
            <h2
              id="education-heading"
              className="mt-5 font-display text-[clamp(2.2rem,5.4vw,4.2rem)] leading-[1.08] font-bold tracking-[-0.04em] text-[#f1f5f9]"
            >
              {educationSection.headline.join(" ")}
            </h2>
          </Reveal>
        </div>

        {/* Timeline */}
        <div className="relative mt-12 lg:mt-16">
          <div className="relative mx-auto max-w-[1120px]">
            {/* vertical spine */}
            <div
              aria-hidden="true"
              className="absolute top-2 bottom-2 left-[19px] w-px bg-gradient-to-b from-[#38bdf8]/10 via-[#38bdf8]/55 to-[#38bdf8]/10 md:left-1/2 md:-translate-x-1/2"
            />

            <div className="space-y-8 md:space-y-10">
              {educationMilestones.map((item, index) => {
                const left = index % 2 === 0;
                return (
                  <Reveal key={item.id} delay={index * 0.08} y={28}>
                    <div className="relative md:grid md:grid-cols-[1fr_72px_1fr] md:items-start">
                      {/* node */}
                      <div
                        aria-hidden="true"
                        className="absolute left-[19px] top-8 z-10 -translate-x-1/2 md:left-1/2 md:top-10"
                      >
                        <div
                          className={[
                            "relative flex h-10 w-10 items-center justify-center rounded-full border bg-[#08131f]",
                            item.statusTone === "current"
                              ? "border-[#7dd3fc]/80 shadow-[0_0_0_6px_rgba(56,189,248,0.08),0_0_22px_rgba(56,189,248,0.75)]"
                              : "border-[#6aaeff]/45 shadow-[0_0_0_6px_rgba(56,189,248,0.05),0_0_16px_rgba(56,189,248,0.35)]",
                          ].join(" ")}
                        >
                          <span
                            className={`h-2.5 w-2.5 rounded-full ${item.statusTone === "current" ? "bg-[#a5f3fc]" : "bg-[#7dd3fc]"}`}
                          />
                        </div>
                      </div>

                      {/* desktop spacer / card placement */}
                      <div className={left ? "md:col-start-1 md:pr-2" : "md:col-start-3 md:pl-2"}>
                        <article className="group relative ml-14 rounded-[28px] border border-[rgba(148,163,184,0.2)] bg-[linear-gradient(180deg,rgba(17,27,43,0.78),rgba(10,16,29,0.82))] px-6 py-7 shadow-[0_28px_80px_-48px_rgba(0,0,0,0.95),inset_0_1px_0_rgba(255,255,255,0.04)] backdrop-blur-md transition-[border-color,box-shadow] duration-300 hover:border-[#38bdf8]/28 hover:shadow-[0_0_0_1px_rgba(56,189,248,0.08),0_32px_90px_-48px_rgba(37,99,235,0.3)] sm:px-7 md:ml-0">
                          <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-[#38bdf8]/20 to-transparent"
                          />

                          <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
                            <div
                              className={[
                                "relative flex h-24 w-24 shrink-0 items-center justify-center self-start rounded-full border p-3 shadow-[0_0_0_8px_rgba(56,189,248,0.04),0_18px_50px_-20px_rgba(0,0,0,0.9)] sm:h-28 sm:w-28",
                                item.crest.tone === "light"
                                  ? "border-white/30 bg-[radial-gradient(circle_at_35%_30%,#ffffff,#eef4ff_65%,#dbe7f8)]"
                                  : "border-[#6aaeff]/25 bg-[radial-gradient(circle_at_35%_30%,rgba(56,189,248,0.12),rgba(10,20,40,0.9)_62%,rgba(6,12,24,1))]",
                              ].join(" ")}
                            >
                              <div className={`absolute inset-[9px] rounded-full border ${item.crest.tone === "light" ? "border-black/[0.06]" : "border-white/[0.06]"}`} />
                              <Image
                                src={item.crest.src}
                                alt={item.crest.alt}
                                width={96}
                                height={96}
                                className="relative h-full w-full object-contain"
                              />
                            </div>

                            <div className="min-w-0 flex-1">
                              <p className="font-mono text-[11px] tracking-[0.18em] text-[#8fa3bc] uppercase">
                                {item.milestone} — {item.label}
                              </p>
                              <h3 className="mt-3 font-display text-[1.75rem] leading-[1.1] font-semibold tracking-[-0.03em] text-[#f1f5f9] sm:text-[2rem]">
                                {item.institution}
                              </h3>
                              <p className="mt-2 text-[15px] text-[#9aacc2]">{item.field}</p>
                              <div className="mt-5">
                                <StatusBadge status={item.status} tone={item.statusTone} />
                              </div>
                            </div>
                          </div>

                          <p className="mt-6 max-w-[640px] text-[14px] leading-[1.9] text-[#9aacc2] sm:text-[15px]">
                            {item.description}
                          </p>

                          {/* connector arm to spine (desktop) */}
                          <div
                            aria-hidden="true"
                            className={[
                              "pointer-events-none absolute top-[60px] hidden h-px w-8 bg-gradient-to-r from-[#38bdf8]/10 to-[#38bdf8]/60 md:block",
                              left ? "right-[-32px]" : "left-[-32px] rotate-180",
                            ].join(" ")}
                          />
                        </article>
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
