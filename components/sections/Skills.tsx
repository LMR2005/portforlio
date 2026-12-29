import { skillsSection, skillCategories, type SkillCategory } from "@/data/skills";
import { techLabel } from "@/data/tech";
import Reveal from "@/components/ui/Reveal";
import TechIcon from "@/components/icons/TechIcon";
import SkillConnectors from "./SkillConnectors";

function SkillPill({ id, label }: { id: string; label?: string }) {
  const text = label ?? techLabel(id);
  return (
    <li className="inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-[#0b1526]/80 px-3 py-1.5 text-[11.5px] font-medium tracking-[0.01em] text-[#d7e5f8] shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] transition-colors duration-300 hover:border-[#38bdf8]/35 hover:text-white">
      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#38bdf8]/[0.08] text-[#67d4ff] ring-1 ring-[#38bdf8]/15">
        <TechIcon id={id} className="h-3 w-3" />
      </span>
      <span className="whitespace-nowrap">{text}</span>
    </li>
  );
}

function SkillCard({ category, delay }: { category: SkillCategory; delay: number }) {
  return (
    <Reveal delay={delay} y={24} className="h-full">
      <article
        data-skill-card={category.id}
        className="group relative flex h-full flex-col rounded-[18px] border border-[rgba(148,163,184,0.2)] bg-[linear-gradient(180deg,rgba(17,27,43,0.82),rgba(10,16,30,0.76))] p-5 shadow-[0_24px_70px_-45px_rgba(0,0,0,0.95),inset_0_1px_0_rgba(255,255,255,0.05)] backdrop-blur-md transition-[border-color,transform,box-shadow] duration-400 hover:-translate-y-1 hover:border-[#38bdf8]/35 hover:shadow-[0_0_0_1px_rgba(56,189,248,0.1),0_28px_70px_-42px_rgba(56,189,248,0.28)]"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[18px] bg-[radial-gradient(120%_90%_at_10%_0%,rgba(56,189,248,0.1),transparent_55%)] opacity-70"
        />
        <div className="relative flex items-start gap-3">
          <span className="inline-flex min-w-[2.1rem] items-center justify-center rounded-[8px] border border-[#38bdf8]/25 bg-[#38bdf8]/[0.08] px-2 py-1 font-mono text-[11px] font-semibold tracking-[0.12em] text-[#7dd3fc] shadow-[0_0_18px_rgba(56,189,248,0.12)]">
            {category.number}
          </span>
          <div className="min-w-0 pt-0.5">
            <h3 className="font-display text-[13px] font-semibold tracking-[0.16em] text-[#edf4ff] uppercase sm:text-[14px]">
              {category.title}
            </h3>
            <div className="mt-2 h-px w-10 bg-gradient-to-r from-[#38bdf8]/70 to-transparent" aria-hidden="true" />
          </div>
        </div>

        <ul className="relative mt-4 flex flex-wrap gap-2" aria-label={`${category.title} skills`}>
          {category.skills.map((skill) => (
            <SkillPill key={skill.id} id={skill.id} label={skill.label} />
          ))}
        </ul>
      </article>
    </Reveal>
  );
}

function Hub() {
  return (
    <div className="relative mx-auto flex aspect-square w-[190px] items-center justify-center sm:w-[215px] lg:w-[230px]">
      {/* outer glow */}
      <div
        aria-hidden="true"
        className="absolute inset-[-22%] rounded-full bg-[radial-gradient(circle_at_center,rgba(56,189,248,0.24),rgba(59,130,246,0.12)_32%,rgba(99,102,241,0.06)_48%,transparent_72%)] blur-2xl"
      />

      {/* orbit ring */}
      <div
        aria-hidden="true"
        className="absolute inset-[-4%] rounded-full border border-[#38bdf8]/15"
      />
      <div
        aria-hidden="true"
        className="absolute inset-[-4%] animate-spin-slow rounded-full motion-reduce:animate-none"
      >
        <span className="absolute top-0 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-[#7dd3fc] shadow-[0_0_10px_rgba(125,211,252,0.95)]" />
        <span className="absolute bottom-[12%] left-[8%] h-1 w-1 rounded-full bg-[#818cf8] shadow-[0_0_8px_rgba(129,140,248,0.9)]" />
      </div>

      {/* tilted orbit */}
      <div
        aria-hidden="true"
        className="absolute inset-[6%] rounded-full border border-[#60a5fa]/10 [transform:rotateX(72deg)]"
      />

      {/* globe */}
      <div className="relative h-[78%] w-[78%]">
        <svg viewBox="0 0 200 200" className="h-full w-full" aria-hidden="true">
          <defs>
            <radialGradient id="globe-core" cx="35%" cy="30%" r="75%">
              <stop offset="0%" stopColor="#1b4f8f" stopOpacity="0.55" />
              <stop offset="45%" stopColor="#0d2248" stopOpacity="0.7" />
              <stop offset="100%" stopColor="#050b18" stopOpacity="0.95" />
            </radialGradient>
            <radialGradient id="globe-rim" cx="50%" cy="50%" r="50%">
              <stop offset="82%" stopColor="#38bdf8" stopOpacity="0" />
              <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.55" />
            </radialGradient>
            <clipPath id="globe-clip">
              <circle cx="100" cy="100" r="84" />
            </clipPath>
            <filter id="globe-glow">
              <feGaussianBlur stdDeviation="1.5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* sphere base */}
          <circle cx="100" cy="100" r="84" fill="url(#globe-core)" />
          <circle cx="100" cy="100" r="84" fill="url(#globe-rim)" />

          <g clipPath="url(#globe-clip)">
            {/* latitude lines */}
            {[-56, -34, -14, 0, 14, 34, 56].map((lat) => {
              const y = 100 + lat;
              const rx = Math.cos((lat * Math.PI) / 110) * 84;
              return (
                <ellipse
                  key={`lat-${lat}`}
                  cx="100"
                  cy={y}
                  rx={rx}
                  ry={Math.max(8, rx * 0.28)}
                  fill="none"
                  stroke="#7dd3fc"
                  strokeOpacity={lat === 0 ? 0.28 : 0.14}
                  strokeWidth="0.8"
                />
              );
            })}

            {/* longitude lines */}
            {[0, 30, 60, 90, 120, 150].map((lon) => (
              <ellipse
                key={`lon-${lon}`}
                cx="100"
                cy="100"
                rx={Math.max(6, 84 * Math.cos((lon * Math.PI) / 180))}
                ry="84"
                fill="none"
                stroke="#7dd3fc"
                strokeOpacity="0.13"
                strokeWidth="0.8"
              />
            ))}

            {/* dotted meridian accent */}
            <ellipse cx="100" cy="100" rx="38" ry="84" fill="none" stroke="#38bdf8" strokeOpacity="0.28" strokeWidth="0.9" strokeDasharray="3 4" />
            <ellipse cx="100" cy="100" rx="68" ry="84" fill="none" stroke="#818cf8" strokeOpacity="0.16" strokeWidth="0.8" strokeDasharray="2 5" />

            {/* network nodes / arcs */}
            <g filter="url(#globe-glow)">
              <path d="M 42 78 Q 100 52 158 82" fill="none" stroke="#67e8f9" strokeOpacity="0.35" strokeWidth="0.9" />
              <path d="M 34 118 Q 96 142 166 112" fill="none" stroke="#60a5fa" strokeOpacity="0.28" strokeWidth="0.9" />
              <path d="M 78 28 Q 118 100 74 172" fill="none" stroke="#38bdf8" strokeOpacity="0.2" strokeWidth="0.8" />
              {[
                [62, 68],
                [126, 58],
                [150, 92],
                [132, 132],
                [74, 138],
                [44, 104],
                [100, 86],
                [96, 122],
              ].map(([cx, cy], i) => (
                <g key={i}>
                  <circle cx={cx} cy={cy} r="2" fill="#7dd3fc" fillOpacity="0.9" />
                  <circle cx={cx} cy={cy} r="4.5" fill="#38bdf8" fillOpacity="0.12" />
                </g>
              ))}
            </g>

            {/* sweep highlight */}
            <path d="M 100 16 A 84 84 0 0 1 184 100" fill="none" stroke="#bae6fd" strokeOpacity="0.28" strokeWidth="1.2" strokeLinecap="round" />
          </g>

          {/* outer rim */}
          <circle cx="100" cy="100" r="84" fill="none" stroke="#67d4ff" strokeOpacity="0.45" strokeWidth="1.2" />
          <circle cx="100" cy="100" r="88" fill="none" stroke="#38bdf8" strokeOpacity="0.12" strokeWidth="0.8" />
        </svg>

        {/* center label */}
        <div className="pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center text-center">
          <span className="font-display text-[9px] font-semibold tracking-[0.28em] text-[#dbeafe]/90 uppercase sm:text-[10px]">
            {skillsSection.hubTop}
          </span>
          <span className="mt-1 bg-gradient-to-r from-[#7dd3fc] via-[#60a5fa] to-[#a78bfa] bg-clip-text font-display text-[16px] font-bold tracking-[0.05em] text-transparent uppercase sm:text-[18px]">
            {skillsSection.hubBottom}
          </span>
          <span className="mt-2 h-px w-8 bg-gradient-to-r from-transparent via-[#38bdf8]/80 to-transparent" />
        </div>
      </div>
    </div>
  );
}

export default function Skills() {
  const left = skillCategories.filter((c) => c.side === "left").sort((a, b) => a.order - b.order);
  const right = skillCategories.filter((c) => c.side === "right").sort((a, b) => a.order - b.order);
  const byNumber = [...skillCategories].sort((a, b) => a.number.localeCompare(b.number));

  return (
    <section
      id={skillsSection.id}
      aria-labelledby="skills-heading"
      className="relative overflow-hidden bg-[#080D18] py-24 sm:py-28 lg:py-32"
    >
      {/* Blueprint grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(rgba(148,163,184,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(148,163,184,0.08) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />
      {/* Radial glow behind hub */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[52%] h-[720px] w-[720px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle_at_center,rgba(56,189,248,0.16),rgba(59,130,246,0.1)_28%,rgba(99,102,241,0.06)_42%,transparent_70%)] blur-3xl"
      />
      {/* Edge fades */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_85%_75%_at_50%_45%,transparent_30%,#080D18_100%)]" />

      <div className="shell relative">
        {/* Header */}
        <div className="max-w-[760px]">
          <Reveal>
            <p className="flex items-center gap-3 font-mono text-[11px] tracking-[0.24em] text-[#7dd3fc] uppercase">
              <span
                aria-hidden="true"
                className="h-px w-8 bg-[#38bdf8] shadow-[0_0_12px_rgba(56,189,248,0.95)]"
              />
              {skillsSection.label}
            </p>
          </Reveal>
          <Reveal delay={0.06}>
            <h2
              id="skills-heading"
              className="mt-5 font-display text-[clamp(2.2rem,5vw,4rem)] leading-[1.02] font-bold tracking-[-0.04em] text-[#f1f5f9]"
            >
              {skillsSection.headingLead}{" "}
              <span className="bg-gradient-to-r from-[#38bdf8] via-[#60a5fa] to-[#a78bfa] bg-clip-text text-transparent">
                {skillsSection.headingAccent}
              </span>
            </h2>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="mt-5 max-w-[700px] text-[15px] leading-[1.85] text-[#9fb0c7] sm:text-base">
              {skillsSection.description}
            </p>
          </Reveal>
        </div>

        {/* Mobile / tablet: hub badge + grid */}
        <div className="mt-12 lg:hidden">
          <Reveal className="mb-8 flex justify-center">
            <Hub />
          </Reveal>
          <div className="grid gap-4 sm:grid-cols-2 sm:gap-5">
            {byNumber.map((category, index) => (
              <SkillCard key={category.id} category={category} delay={index * 0.05} />
            ))}
          </div>
        </div>

        {/* Desktop: hub-and-spoke */}
        <div className="relative mt-14 hidden lg:block" data-skill-desktop>
          <SkillConnectors />
          <div className="relative grid grid-cols-[minmax(0,1fr)_280px_minmax(0,1fr)] items-center gap-x-8 xl:grid-cols-[minmax(0,1fr)_320px_minmax(0,1fr)] xl:gap-x-10">
            {/* Left column */}
            <div className="flex flex-col gap-6">
              {left.map((category, index) => (
                <SkillCard key={category.id} category={category} delay={index * 0.06} />
              ))}
            </div>

            {/* Hub */}
            <Reveal delay={0.1} className="relative z-10 flex items-center justify-center py-8">
              <div data-skill-hub>
                <Hub />
              </div>
            </Reveal>

            {/* Right column */}
            <div className="flex flex-col gap-6">
              {right.map((category, index) => (
                <SkillCard key={category.id} category={category} delay={0.08 + index * 0.06} />
              ))}
            </div>
          </div>
        </div>

        {/* Bottom status strip */}
        <Reveal delay={0.12} y={18} className="mt-10 sm:mt-12">
          <div className="relative overflow-hidden rounded-[16px] border border-[rgba(148,163,184,0.18)] bg-[linear-gradient(180deg,rgba(15,23,42,0.78),rgba(10,16,30,0.72))] px-5 py-5 shadow-[0_20px_60px_-40px_rgba(0,0,0,0.9),inset_0_1px_0_rgba(255,255,255,0.04)] backdrop-blur-md sm:px-7">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 w-40 bg-[radial-gradient(ellipse_80%_120%_at_0%_50%,rgba(56,189,248,0.12),transparent_70%)]"
            />
            <div className="relative flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
              <div className="max-w-xl">
                <p className="font-mono text-[11px] font-semibold tracking-[0.26em] text-[#e2e8f0] uppercase">
                  {skillsSection.statusLabel}
                </p>
                <p className="mt-2 text-[13px] leading-[1.75] text-[#93a5bf] sm:text-[14px]">
                  {skillsSection.statusText}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
                {skillsSection.statusPills.map((pill) => (
                  <span
                    key={pill}
                    className="inline-flex items-center gap-2 rounded-full border border-[#38bdf8]/20 bg-[#081425]/70 px-3.5 py-2 font-mono text-[10px] tracking-[0.18em] text-[#d7e7fb] uppercase"
                  >
                    <span className="relative flex h-1.5 w-1.5">
                      <span className="absolute inline-flex h-full w-full animate-ping-soft rounded-full bg-[#38bdf8]/70 motion-reduce:animate-none" />
                      <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#38bdf8] shadow-[0_0_8px_rgba(56,189,248,0.95)]" />
                    </span>
                    {pill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
