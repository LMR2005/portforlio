"use client";

import Image from "next/image";
import { ArrowRight } from "lucide-react";
import type { PointerEvent as ReactPointerEvent } from "react";
import type { Project } from "@/data/projects";
import ProjectArtwork from "./ProjectArtwork";

type ProjectCardProps = {
  project: Project;
  onOpen: (id: string) => void;
};

/** Address / title shown in the browser chrome of the preview mockup. */
function previewLabel(project: Project) {
  if (project.previewLabel) return project.previewLabel;
  if (project.liveUrl) {
    try {
      return new URL(project.liveUrl).host;
    } catch {
      /* ignore malformed URL */
    }
  }
  return project.name;
}

/**
 * Selected-work card: copy on the left, an app-window preview on the right.
 * The whole card is a button (covering activation layer) that opens the
 * project's case-study modal.
 */
export default function ProjectCard({ project, onOpen }: ProjectCardProps) {
  const isLive = Boolean(project.liveUrl);

  const handlePointerMove = (event: ReactPointerEvent<HTMLElement>) => {
    if (event.pointerType !== "mouse") return;
    const rect = event.currentTarget.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;
    event.currentTarget.style.setProperty("--mx", `${(px * 100).toFixed(2)}%`);
    event.currentTarget.style.setProperty("--my", `${(py * 100).toFixed(2)}%`);
  };

  return (
    <article onPointerMove={handlePointerMove} className="group relative h-full">
      <div className="relative flex h-full flex-col overflow-hidden rounded-[16px] border border-[#22334f]/80 bg-[#0b1526] shadow-[0_24px_60px_-38px_rgba(0,0,0,0.95),inset_0_1px_0_rgba(255,255,255,0.045)] transition-[border-color,transform,box-shadow] duration-500 group-hover:-translate-y-1 group-hover:border-sky/35 group-hover:shadow-[0_0_0_1px_rgba(96,165,250,0.1),0_34px_70px_-34px_rgba(37,99,235,0.5)]">
        {/* Ambient card gradients */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_140%_at_0%_0%,rgba(37,99,235,0.15),transparent_46%),radial-gradient(90%_120%_at_100%_100%,rgba(56,189,248,0.08),transparent_55%)]"
        />
        {/* Pointer spotlight */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{
            background:
              "radial-gradient(440px circle at var(--mx, 50%) var(--my, 0%), rgba(56,189,248,0.1), transparent 55%)",
          }}
        />

        <div className="relative z-10 grid flex-1 grid-cols-1 gap-4 p-4 sm:p-5 lg:grid-cols-[minmax(0,1.06fr)_minmax(0,0.94fr)] lg:grid-rows-[1fr_auto] lg:gap-x-5 lg:gap-y-3.5">
          {/* ------------------------------ Copy ------------------------------ */}
          <div className="order-2 flex min-w-0 flex-col lg:order-none lg:col-start-1 lg:row-start-1">
            <div className="flex items-center gap-2.5">
              <span className="font-mono text-[10px] leading-none tracking-[0.22em] text-[#8094b1]">{project.index}</span>
              {isLive ? (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-success/25 bg-success/[0.08] px-2 py-[3px] font-mono text-[8.5px] leading-none tracking-[0.16em] text-[#86efac] uppercase">
                  <span aria-hidden="true" className="h-1 w-1 rounded-full bg-success shadow-[0_0_6px_rgba(34,197,94,0.95)]" />
                  Live
                </span>
              ) : null}
            </div>

            <h3 className="mt-2 font-display text-[19px] leading-[1.08] font-bold tracking-[0.005em] text-[#f4f8ff] uppercase sm:text-[20px]">
              {project.name}
            </h3>
            <p className="mt-1.5 text-[12.5px] leading-snug text-[#93a5bf]">{project.category}</p>

            <p className="mt-3 line-clamp-3 text-[12.5px] leading-[1.7] text-[#a7b7cd]">{project.description}</p>

            <div className="mt-3.5 flex flex-wrap gap-1.5" aria-label={`${project.name} technologies`}>
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center rounded-full border border-white/[0.08] bg-white/[0.035] px-2.5 py-[3px] text-[10px] leading-[1.3] font-medium tracking-[0.01em] text-[#c6d3e6] transition-colors duration-300 group-hover:border-sky/20"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* ---------------------------- Link row ---------------------------- */}
          <div className="order-3 flex items-center lg:order-none lg:col-start-1 lg:row-start-2">
            <span className="inline-flex items-center gap-1.5 text-[12px] font-medium text-[#4f92ff] transition-colors duration-300 group-hover:text-[#82c4ff]">
              View Case Study
              <ArrowRight
                aria-hidden="true"
                className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
              />
            </span>
          </div>

          {/* -------------------------- App preview -------------------------- */}
          <div className="order-1 min-w-0 lg:order-none lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-center">
            <div aria-hidden="true" className="pointer-events-none absolute right-[8%] top-[18%] h-40 w-40 rounded-full bg-accent/20 blur-3xl" />
            <div className="relative overflow-hidden rounded-[10px] border border-white/[0.1] bg-[#060c17] shadow-[0_20px_50px_-26px_rgba(0,0,0,0.95),0_0_0_1px_rgba(56,189,248,0.06)] transition-[border-color,box-shadow,transform] duration-500 group-hover:border-sky/35 group-hover:shadow-[0_26px_70px_-26px_rgba(37,99,235,0.6)] group-hover:-translate-y-0.5">
              {/* Browser chrome */}
              <div
                aria-hidden="true"
                className="flex h-[22px] items-center gap-[5px] border-b border-white/[0.07] bg-[#0a1527] px-2.5"
              >
                <span className="h-[5px] w-[5px] shrink-0 rounded-full bg-[#ff6159]/75" />
                <span className="h-[5px] w-[5px] shrink-0 rounded-full bg-[#ffbd2e]/75" />
                <span className="h-[5px] w-[5px] shrink-0 rounded-full bg-[#28c941]/75" />
                <span className="ml-2 flex h-[12px] min-w-0 flex-1 items-center justify-center rounded-[3px] bg-white/[0.05] px-2 font-mono text-[7.5px] leading-none tracking-[0.05em] text-[#8ea1ba]">
                  <span className="truncate">{previewLabel(project)}</span>
                </span>
              </div>

              {/* Preview content */}
              <div className="relative aspect-[16/10] overflow-hidden">
                {project.cover.type === "image" ? (
                  <Image
                    src={project.cover.src}
                    alt={project.cover.alt}
                    fill
                    sizes="(min-width: 1024px) 260px, (min-width: 768px) 40vw, 92vw"
                    className="object-cover object-center transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]"
                  />
                ) : (
                  <div className="absolute inset-0 transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]">
                    <ProjectArtwork variant={project.cover.variant} className="h-full w-full" />
                  </div>
                )}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060c17]/40 via-transparent to-white/[0.04]"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Full-card activation layer */}
        <button
          type="button"
          onClick={() => onOpen(project.id)}
          aria-label={`View case study: ${project.name}`}
          className="absolute inset-0 z-20 cursor-pointer rounded-[16px] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-sky"
        />
      </div>
    </article>
  );
}
