import Image from "next/image";
import Reveal from "@/components/ui/Reveal";
import { aboutSection } from "@/data/about";

const pillPositions: Record<string, string> = {
  "top-left": "lg:left-[-2%] lg:top-[14%]",
  "mid-right": "lg:right-[-4%] lg:top-[42%]",
  "lower-left": "lg:left-[2%] lg:bottom-[18%]",
};

function FloatingPill({ label, position }: { label: string; position: string }) {
  return (
    <div
      className={[
        "inline-flex items-center gap-2.5 rounded-full border border-[rgba(148,163,184,0.22)] bg-[#0d1526]/72 px-4 py-2.5 shadow-[0_14px_34px_-20px_rgba(0,0,0,0.95),inset_0_1px_0_rgba(255,255,255,0.05)] backdrop-blur-md",
        "lg:absolute lg:z-20",
        pillPositions[position] ?? "",
      ].join(" ")}
    >
      <span className="relative flex h-2 w-2 shrink-0">
        <span className="absolute inline-flex h-full w-full animate-ping-soft rounded-full bg-[#38bdf8]/70 motion-reduce:animate-none" />
        <span className="relative inline-flex h-2 w-2 rounded-full bg-[#38bdf8] shadow-[0_0_10px_rgba(56,189,248,0.95)]" />
      </span>
      <span className="font-mono text-[10px] tracking-[0.18em] text-[#e6effb] uppercase sm:text-[11px]">
        {label}
      </span>
    </div>
  );
}

export default function About() {
  return (
    <section
      id={aboutSection.id}
      aria-labelledby="about-heading"
      className="relative overflow-hidden bg-[#080D18] py-24 sm:py-28 lg:py-32"
    >
      {/* Blueprint grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(rgba(148,163,184,0.055) 1px, transparent 1px), linear-gradient(90deg, rgba(148,163,184,0.055) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
        }}
      />
      {/* Top starfield / particle fade */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-56"
        style={{
          backgroundImage:
            "radial-gradient(circle at 15% 25%, rgba(148,163,184,0.45) 0 1px, transparent 1px), radial-gradient(circle at 72% 18%, rgba(125,211,252,0.35) 0 1px, transparent 1px), radial-gradient(circle at 38% 62%, rgba(148,163,184,0.3) 0 1px, transparent 1px), radial-gradient(circle at 84% 48%, rgba(148,163,184,0.28) 0 1px, transparent 1px), radial-gradient(circle at 56% 36%, rgba(96,165,250,0.3) 0 1px, transparent 1px)",
          backgroundSize: "100% 100%",
          maskImage: "linear-gradient(to bottom, rgba(0,0,0,0.8), transparent)",
          WebkitMaskImage: "linear-gradient(to bottom, rgba(0,0,0,0.8), transparent)",
          opacity: 0.6,
        }}
      />
      {/* Center portrait glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[24%] top-[52%] h-[560px] w-[560px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle_at_center,rgba(37,99,235,0.22),rgba(56,189,248,0.1)_28%,transparent_68%)] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_70%_at_28%_50%,transparent_0%,transparent_35%,#080D18_100%)]"
      />

      <div className="shell relative">
        {/* Header */}
        <div className="max-w-[860px]">
          <Reveal>
            <p className="flex items-center gap-3 font-mono text-[11px] tracking-[0.24em] text-[#7dd3fc] uppercase">
              <span
                aria-hidden="true"
                className="h-px w-8 bg-[#38bdf8] shadow-[0_0_12px_rgba(56,189,248,0.95)]"
              />
              {aboutSection.eyebrow}
            </p>
          </Reveal>
          <Reveal delay={0.06}>
            <h2
              id="about-heading"
              className="mt-5 font-display text-[clamp(2.2rem,5.2vw,4.1rem)] leading-[1.02] font-bold tracking-[-0.04em] text-[#f1f5f9]"
            >
              {aboutSection.headingLead}{" "}
              <span className="text-[#3B82F6]">{aboutSection.headingAccent}</span>
            </h2>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="mt-5 max-w-[760px] text-[15px] leading-[1.85] text-[#9fb0c7] sm:text-base">
              {aboutSection.intro}
            </p>
          </Reveal>
        </div>

        {/* Main two-column */}
        <div className="mt-12 grid grid-cols-1 gap-10 lg:mt-14 lg:grid-cols-12 lg:items-end lg:gap-8">
          {/* Left: portrait */}
          <div className="lg:col-span-5">
            <Reveal y={24} className="relative mx-auto max-w-[420px] lg:max-w-none">
              <div className="relative">
                {/* glow behind portrait */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute left-1/2 top-[48%] h-[78%] w-[88%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle_at_center,rgba(37,99,235,0.34),rgba(56,189,248,0.12)_38%,transparent_72%)] blur-2xl"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-[8%] left-1/2 h-[18%] w-[75%] -translate-x-1/2 rounded-full bg-[#38bdf8]/10 blur-2xl"
                />

                {/* portrait */}
                <div className="relative mx-auto aspect-[4/5.2] w-full max-w-[430px]">
                  <Image
                    src={aboutSection.portrait.src}
                    alt={aboutSection.portrait.alt}
                    fill
                    priority={false}
                    sizes="(min-width: 1024px) 34vw, (min-width: 640px) 60vw, 90vw"
                    className="object-contain object-bottom drop-shadow-[0_18px_55px_rgba(37,99,235,0.28)]"
                  />
                  {/* bottom fade into background */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-[-4%] bottom-0 h-[28%] bg-gradient-to-t from-[#080D18] via-[#080D18]/72 to-transparent"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 left-0 w-[14%] bg-gradient-to-r from-[#080D18]/35 to-transparent"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 right-0 w-[14%] bg-gradient-to-l from-[#080D18]/35 to-transparent"
                  />
                </div>

                {/* desktop floating pills */}
                <div className="hidden lg:block">
                  {aboutSection.pills.map((pill) => (
                    <FloatingPill key={pill.label} label={pill.label} position={pill.position} />
                  ))}
                </div>
              </div>

              {/* mobile/tablet pills */}
              <div className="mt-5 flex flex-wrap justify-center gap-3 lg:hidden">
                {aboutSection.pills.map((pill) => (
                  <FloatingPill key={pill.label} label={pill.label} position="mobile" />
                ))}
              </div>
            </Reveal>
          </div>

          {/* Right: bio */}
          <div className="lg:col-span-7">
            <Reveal delay={0.08}>
              <p className="font-mono text-[11px] tracking-[0.2em] text-[#6f86a3] uppercase">
                Get to know me
              </p>
              <h3 className="mt-4 font-display text-[clamp(2rem,4vw,3.3rem)] leading-[1.08] font-bold tracking-[-0.035em] text-[#f1f5f9]">
                {aboutSection.bioHeading}
              </h3>
              <p className="mt-6 max-w-[680px] text-[15px] leading-[1.9] text-[#a8b8cd] sm:text-[16px]">
                {aboutSection.bio}
              </p>
            </Reveal>

            <div className="mt-8 flex flex-col gap-3">
              {aboutSection.highlights.map((item, index) => {
                const Icon = item.icon;
                return (
                  <Reveal key={item.number} delay={0.12 + index * 0.06} y={18}>
                    <div className="group flex items-center gap-4 rounded-[14px] border border-[rgba(148,163,184,0.2)] bg-[#111B2B]/75 px-4 py-4 shadow-[0_16px_40px_-28px_rgba(0,0,0,0.9),inset_0_1px_0_rgba(255,255,255,0.04)] backdrop-blur-sm transition-[border-color,transform,box-shadow] duration-300 hover:-translate-y-0.5 hover:border-[#38bdf8]/35 hover:shadow-[0_0_0_1px_rgba(56,189,248,0.08),0_20px_45px_-28px_rgba(56,189,248,0.2)] sm:px-5">
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[12px] border border-[#38bdf8]/28 bg-[#38bdf8]/[0.08] text-[#5fd4ff] shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] transition-colors duration-300 group-hover:border-[#38bdf8]/45 group-hover:bg-[#38bdf8]/[0.14]">
                        <Icon aria-hidden="true" className="h-[20px] w-[20px]" strokeWidth={1.8} />
                      </span>
                      <div className="min-w-0">
                        <p className="font-mono text-[13px] font-medium tracking-[0.06em] text-[#edf4ff]">
                          <span className="text-[#7dd3fc]">{item.number}</span>
                          <span className="mx-2 text-[#55708f]">—</span>
                          <span className="uppercase">{item.title}</span>
                        </p>
                        <p className="mt-1.5 text-[14px] leading-[1.65] text-[#9aacc2]">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom pillars */}
        <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-3 lg:mt-14">
          {aboutSection.pillars.map((pillar, index) => (
            <Reveal key={pillar.title} delay={index * 0.06} y={20}>
              <article className="group relative h-full overflow-hidden rounded-[16px] border border-[rgba(148,163,184,0.2)] bg-[#0d1526]/72 p-6 shadow-[0_18px_50px_-34px_rgba(0,0,0,0.95),inset_0_1px_0_rgba(255,255,255,0.04)] backdrop-blur-sm transition-[border-color,box-shadow] duration-300 hover:border-[#38bdf8]/30 hover:shadow-[0_0_0_1px_rgba(56,189,248,0.08),0_24px_55px_-34px_rgba(37,99,235,0.28)]">
                {/* HUD corner accents */}
                <span aria-hidden="true" className="absolute left-4 top-4 h-3 w-3 border-l border-t border-[#38bdf8]/45" />
                <span aria-hidden="true" className="absolute right-4 top-4 h-3 w-3 border-r border-t border-[#38bdf8]/20" />
                <span aria-hidden="true" className="absolute bottom-4 left-4 h-3 w-3 border-b border-l border-[#38bdf8]/20" />
                <span aria-hidden="true" className="absolute bottom-4 right-4 h-3 w-3 border-b border-r border-[#38bdf8]/45" />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-[#3B82F6]/10 blur-2xl transition-opacity duration-300 group-hover:opacity-100"
                />

                <div className="relative">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex items-center rounded-full border border-[#38bdf8]/25 bg-[#38bdf8]/[0.08] px-2.5 py-1 font-mono text-[10px] font-semibold tracking-[0.14em] text-[#7dd3fc]">
                      {pillar.number}
                    </span>
                    <span aria-hidden="true" className="h-px flex-1 bg-gradient-to-r from-[#38bdf8]/25 to-transparent" />
                  </div>
                  <h3 className="mt-5 font-display text-[2rem] leading-none font-bold tracking-[-0.03em] text-[#f1f5f9]">
                    {pillar.title}
                  </h3>
                  <p className="mt-4 max-w-[30ch] text-[14px] leading-[1.8] text-[#9aacc2] sm:text-[15px]">
                    {pillar.description}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
