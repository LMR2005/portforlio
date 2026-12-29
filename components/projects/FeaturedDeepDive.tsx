"use client";

import Image from "next/image";
import { ArrowUpRight, Play } from "lucide-react";
import type { Project } from "@/data/projects";
import ProjectArtwork from "./ProjectArtwork";

type FeaturedDeepDiveProps = {
  project: Project;
  /** Total number of projects in the section (for the "01 — 04" counter). */
  total: number;
  /** Two-line takeaway shown in the left-hand "deep dive" block. */
  headline: string;
  onOpen: (id: string) => void;
};

/**
 * Floating "featured deep dive" dock that sits under the project grid and
 * opens the featured case study (the first project with a walkthrough video).
 */
export default function FeaturedDeepDive({ project, total, headline, onOpen }: FeaturedDeepDiveProps) {
  const video = project.media.find((item) => item.type === "video");

  return (
    <div className="pointer-events-none relative z-20 mt-6 flex justify-center px-1 md:mt-8">
      <button
        type="button"
        onClick={() => onOpen(project.id)}
        aria-label={`Open featured case study: ${project.name}`}
        className="group pointer-events-auto relative grid w-full max-w-[840px] cursor-pointer grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3.5 overflow-hidden rounded-[16px] border border-[#263a5a]/80 bg-[linear-gradient(120deg,rgba(13,24,43,0.97),rgba(9,17,31,0.98))] px-3.5 py-3 text-left shadow-[0_28px_70px_-30px_rgba(0,0,0,0.95),0_0_0_1px_rgba(56,189,248,0.05),inset_0_1px_0_rgba(255,255,255,0.05)] backdrop-blur-xl transition-[border-color,box-shadow,transform] duration-500 hover:-translate-y-0.5 hover:border-sky/40 hover:shadow-[0_32px_80px_-30px_rgba(37,99,235,0.55),inset_0_1px_0_rgba(255,255,255,0.07)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky sm:px-5 sm:py-3.5 lg:grid-cols-[minmax(0,0.92fr)_auto_minmax(0,1.18fr)_auto] lg:gap-5"
      >
        {/* Hairline glow along the top edge */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-sky/45 to-transparent"
        />

        {/* Deep-dive headline (lg+) */}
        <span className="hidden min-w-0 lg:block">
          <span className="block font-mono text-[9px] leading-none tracking-[0.24em] text-[#8fa3c0] uppercase">
            Featured deep dive
          </span>
          <span className="mt-2 block font-display text-[15.5px] leading-[1.2] font-bold tracking-[0.015em] text-[#f2f7ff] uppercase">
            {headline}
          </span>
        </span>

        {/* Video / cover thumbnail with play badge */}
        <span className="relative block h-[54px] w-[96px] shrink-0 overflow-hidden rounded-[8px] border border-white/10 bg-[#060c17] shadow-[0_12px_28px_-14px_rgba(0,0,0,0.9)] sm:h-[60px] sm:w-[110px]">
          {video ? (
            <Image
              src={video.poster}
              alt=""
              fill
              sizes="110px"
              className="object-cover opacity-85 transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
            />
          ) : project.cover.type === "image" ? (
            <Image
              src={project.cover.src}
              alt=""
              fill
              sizes="110px"
              className="object-cover opacity-85 transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
            />
          ) : (
            <span className="absolute inset-0 block">
              <ProjectArtwork variant={project.cover.variant} className="h-full w-full" />
            </span>
          )}
          <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[#050b16]/65 via-transparent to-transparent" />
          <span
            aria-hidden="true"
            className="absolute top-1/2 left-1/2 flex h-7 w-7 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/40 bg-white/15 text-white backdrop-blur-sm transition-colors duration-300 group-hover:border-sky group-hover:bg-accent"
          >
            <Play className="ml-0.5 h-3 w-3 fill-current" />
          </span>
        </span>

        {/* Project summary */}
        <span className="block min-w-0">
          <span className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <span className="truncate font-display text-[14px] leading-tight font-bold tracking-[0.015em] text-white uppercase sm:text-[15px]">
              {project.name}
            </span>
            <span className="rounded-full border border-sky/25 bg-sky/[0.08] px-2 py-[2px] font-mono text-[8px] leading-none tracking-[0.18em] text-[#9bd7ff] uppercase lg:hidden">
              Deep dive
            </span>
          </span>
          <span className="mt-1 block truncate text-[11.5px] text-[#93a5bf]">{project.category}</span>
          <span className="mt-1.5 hidden text-[11.5px] leading-[1.6] text-[#a7b7cd] sm:line-clamp-2">{project.description}</span>
        </span>

        {/* Counter + status (lg+) */}
        <span className="hidden flex-col items-end gap-1.5 pl-2 text-right font-mono text-[9px] leading-none tracking-[0.2em] uppercase lg:flex">
          <span className="text-[10px] tracking-[0.18em] text-[#c6d5e9]">
            {project.index} — {String(total).padStart(2, "0")}
          </span>
          <span className="flex items-center gap-1.5 text-[#8fa3c0]">
            <span aria-hidden="true" className="h-1 w-1 rounded-full bg-sky shadow-[0_0_6px_rgba(56,189,248,0.95)]" />
            Active preview
          </span>
        </span>

        {/* Compact arrow (below lg) */}
        <span
          aria-hidden="true"
          className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-[#c6d5e9] transition-colors duration-300 group-hover:border-sky/50 group-hover:bg-accent group-hover:text-white lg:hidden"
        >
          <ArrowUpRight className="h-4 w-4" />
        </span>
      </button>
    </div>
  );
}
