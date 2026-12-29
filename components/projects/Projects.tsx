"use client";

import { AnimatePresence } from "motion/react";
import { useCallback, useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import type { Project } from "@/data/projects";
import Reveal from "@/components/ui/Reveal";
import FeaturedDeepDive from "./FeaturedDeepDive";
import ProjectCard from "./ProjectCard";
import ProjectModal from "./ProjectModal";

/** Short editorial headline for the featured deep-dive dock, keyed by project id. */
const DEEP_DIVE_HEADLINES: Record<string, string> = {
  "olive-table": "Interactive floor plan & payments",
};

export default function Projects({ projects }: { projects: Project[] }) {
  const [activeId, setActiveId] = useState<string | null>(null);

  const activeIndex = useMemo(() => projects.findIndex((project) => project.id === activeId), [projects, activeId]);
  const activeProject = activeIndex >= 0 ? projects[activeIndex] : null;
  const nextProject = activeIndex >= 0 ? projects[(activeIndex + 1) % projects.length] : null;

  // Featured deep dive = first project with a walkthrough video (falls back to the first project).
  const featuredProject = useMemo(
    () => projects.find((project) => project.media.some((item) => item.type === "video")) ?? projects[0],
    [projects],
  );

  const openProject = useCallback((id: string) => setActiveId(id), []);
  const closeProject = useCallback(() => setActiveId(null), []);

  // Close with Escape at the grid level too, as a safety net when focus is
  // still on the card that opened the modal.
  useEffect(() => {
    if (!activeId) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActiveId(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeId]);

  return (
    <section id="work" aria-labelledby="work-heading" className="relative isolate overflow-hidden py-20 sm:py-24 lg:py-28">
      {/* Continuous transition from hero: rising atmosphere + network glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-72 bg-[radial-gradient(ellipse_70%_80%_at_50%_0%,rgba(37,99,235,0.2),rgba(56,189,248,0.07)_35%,transparent_72%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(50%_42%_at_74%_18%,rgba(37,99,235,0.16),transparent_72%),radial-gradient(40%_30%_at_18%_70%,rgba(56,189,248,0.07),transparent_70%)]"
      />
      <div
        aria-hidden="true"
        data-work-bridge
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-56 opacity-80"
      >
        <svg className="h-full w-full" viewBox="0 0 1440 220" preserveAspectRatio="none">
          <defs>
            <radialGradient id="work-net-glow" cx="50%" cy="0%" r="70%">
              <stop offset="0%" stopColor="#60a5fa" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#60a5fa" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect x="0" y="0" width="1440" height="220" fill="url(#work-net-glow)" />
          <g stroke="#7dd3fc" strokeWidth="0.8" strokeOpacity="0.18">
            <line x1="120" y1="30" x2="320" y2="90" /><line x1="320" y1="90" x2="520" y2="40" />
            <line x1="520" y1="40" x2="720" y2="95" /><line x1="720" y1="95" x2="920" y2="50" />
            <line x1="920" y1="50" x2="1120" y2="100" /><line x1="1120" y1="100" x2="1320" y2="35" />
            <line x1="220" y1="140" x2="420" y2="170" /><line x1="420" y1="170" x2="620" y2="130" />
            <line x1="620" y1="130" x2="860" y2="175" /><line x1="860" y1="175" x2="1080" y2="135" />
            <line x1="1080" y1="135" x2="1280" y2="165" />
            <line x1="320" y1="90" x2="420" y2="170" /><line x1="720" y1="95" x2="620" y2="130" />
            <line x1="920" y1="50" x2="860" y2="175" /><line x1="1120" y1="100" x2="1080" y2="135" />
          </g>
          <g fill="#93c5fd">
            {[[120,30],[320,90],[520,40],[720,95],[920,50],[1120,100],[1320,35],[220,140],[420,170],[620,130],[860,175],[1080,135],[1280,165],[620,60],[980,150]].map(([cx,cy],i)=>(
              <circle key={i} cx={cx} cy={cy} r={i % 3 === 0 ? 2.2 : 1.4} fillOpacity={i % 3 === 0 ? 0.55 : 0.32} />
            ))}
          </g>
        </svg>
      </div>
      {/* subtle particle/network veil */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-px bg-gradient-to-r from-transparent via-sky/35 to-transparent"
      />

      <div className="shell">
        {/* ------------------------------ Header ------------------------------ */}
        <div className="max-w-[640px]" data-work-header>
          <Reveal>
            <p className="flex items-center gap-2.5 font-mono text-[10.5px] leading-none tracking-[0.24em] text-[#7dd3fc] uppercase">
              <span aria-hidden="true" className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping-soft rounded-full bg-sky/60" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-sky shadow-[0_0_10px_rgba(56,189,248,0.95)]" />
              </span>
              01 / Selected Work
            </p>
          </Reveal>

          <Reveal delay={0.06}>
            <h2
              id="work-heading"
              className="mt-4 font-display text-[clamp(2.35rem,4.6vw,3.5rem)] leading-[1] font-bold tracking-[-0.04em] text-ink"
            >
              Things I&apos;ve <span className="text-gradient-blue">built.</span>
            </h2>
          </Reveal>

          <Reveal delay={0.12}>
            <p className="mt-4 max-w-[560px] text-[15px] leading-[1.8] text-muted sm:text-base">
              A collection of projects, experiments, and solutions developed through curiosity and a passion for
              building useful things.
            </p>
          </Reveal>

          <Reveal delay={0.18}>
            <p className="mt-5 inline-flex items-center gap-2 rounded-[9px] border border-[#223350]/80 bg-[#0b1526]/70 px-3 py-2 font-mono text-[10px] leading-none tracking-[0.2em] text-[#b9c7db] uppercase backdrop-blur-sm">
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-sky shadow-[0_0_8px_rgba(56,189,248,0.95)]" />
              {String(projects.length).padStart(2, "0")} Projects
              <span aria-hidden="true" className="text-[#5d708c]">
                /
              </span>
              {new Date().getFullYear()}
            </p>
          </Reveal>
        </div>

        {/* -------------------------- Cards + connectors -------------------------- */}
        <div className="relative mt-8 sm:mt-10">
          {/* Circuit traces that peek through the gaps between the four cards:
              horizontal links between each row's pair, vertical links between
              each column's pair, and glowing nodes at the gap centres. The
              lines extend under the cards so only the gap segments are visible. */}
          <svg
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-0 hidden h-full w-full md:block"
          >
            <g
              stroke="#60a5fa"
              strokeWidth="1"
              fill="none"
              style={{ filter: "drop-shadow(0 0 3.5px rgba(56,189,248,0.85))" }}
            >
              {/* Row-centre horizontal links (column gap) */}
              <line x1="45%" y1="25%" x2="55%" y2="25%" strokeOpacity="0.65" />
              <line x1="45%" y1="75%" x2="55%" y2="75%" strokeOpacity="0.65" />
              {/* Column-centre vertical links (row gap) */}
              <line x1="24.5%" y1="45%" x2="24.5%" y2="55%" strokeOpacity="0.5" />
              <line x1="50%" y1="45%" x2="50%" y2="55%" strokeOpacity="0.6" />
              <line x1="75.5%" y1="45%" x2="75.5%" y2="55%" strokeOpacity="0.5" />
            </g>
            <g fill="#c7e9ff" style={{ filter: "drop-shadow(0 0 4px rgba(56,189,248,1))" }}>
              <circle cx="50%" cy="25%" r="1.7" />
              <circle cx="50%" cy="75%" r="1.7" />
              <circle cx="24.5%" cy="50%" r="1.6" />
              <circle cx="50%" cy="50%" r="2.2" />
              <circle cx="75.5%" cy="50%" r="1.6" />
            </g>
          </svg>

          <div className="relative z-10 grid gap-4 [grid-auto-rows:1fr] md:grid-cols-2 lg:gap-5">
            {projects.map((project, index) => (
              <Reveal key={project.id} delay={(index % 2) * 0.08} y={30} amount={0.12} className="h-full">
                <div data-work-card className="h-full">
                  <ProjectCard project={project} onOpen={openProject} />
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* ------------------------- Featured deep dive ------------------------- */}
        <Reveal delay={0.08} y={22} amount={0.2}>
          <FeaturedDeepDive
            project={featuredProject}
            total={projects.length}
            headline={
              DEEP_DIVE_HEADLINES[featuredProject.id] ??
              `Inside ${featuredProject.name}: architecture & interaction`
            }
            onOpen={openProject}
          />
        </Reveal>
      </div>

      {typeof document !== "undefined"
        ? createPortal(
            <AnimatePresence>
              {activeProject && nextProject ? (
                <ProjectModal
                  key="project-modal"
                  project={activeProject}
                  nextProject={nextProject}
                  onClose={closeProject}
                  onNavigate={openProject}
                />
              ) : null}
            </AnimatePresence>,
            document.body,
          )
        : null}
    </section>
  );
}
