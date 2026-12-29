"use client";

import clsx from "clsx";
import { motion } from "motion/react";
import {
  ArrowRight,
  ArrowUpRight,
  CircleDot,
  ExternalLink,
  Layers,
  Lightbulb,
  Target,
  Users,
  X,
} from "lucide-react";
import { useCallback, useEffect, useRef } from "react";
import type { Project } from "@/data/projects";
import { techLabel } from "@/data/tech";
import TechIcon from "@/components/icons/TechIcon";
import MediaGallery, { ProjectMediaPlaceholder } from "./MediaGallery";
import { usePrefersReducedMotion } from "@/components/ui/usePrefersReducedMotion";

type ProjectModalProps = {
  project: Project;
  nextProject: Project;
  onClose: () => void;
  onNavigate: (id: string) => void;
};

const FOCUSABLE_SELECTOR = [
  "a[href]",
  "button:not([disabled])",
  "video[controls]",
  "input:not([disabled])",
  "select:not([disabled])",
  "textarea:not([disabled])",
  '[tabindex]:not([tabindex="-1"])',
].join(",");

/**
 * Full-screen case-study overlay. Shares a single scroll container so the
 * header, gallery, narrative, stack and footer read as one continuous story.
 */
export default function ProjectModal({ project, nextProject, onClose, onNavigate }: ProjectModalProps) {
  const reduceMotion = usePrefersReducedMotion();
  const dialogRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const restoreFocusRef = useRef<HTMLElement | null>(null);

  const hasMedia = project.media.length > 0;
  const galleryKey = `${project.id}-${project.media.length}`;

  // Reset scroll position whenever a different project is shown.
  useEffect(() => {
    scrollRef.current?.scrollTo({ top: 0 });
  }, [project.id]);

  // Lock page scroll while the modal is open (compensating for the scrollbar).
  useEffect(() => {
    const body = document.body;
    const scrollbar = window.innerWidth - document.documentElement.clientWidth;
    const previousOverflow = body.style.overflow;
    const previousPadding = body.style.paddingRight;

    body.style.overflow = "hidden";
    if (scrollbar > 0) body.style.paddingRight = `${scrollbar}px`;

    return () => {
      body.style.overflow = previousOverflow;
      body.style.paddingRight = previousPadding;
    };
  }, []);

  // Remember what was focused before opening, move focus into the dialog, and
  // restore focus when the modal unmounts.
  useEffect(() => {
    restoreFocusRef.current = (document.activeElement as HTMLElement | null) ?? null;
    const focusTimer = window.setTimeout(() => closeRef.current?.focus({ preventScroll: true }), 60);

    return () => {
      window.clearTimeout(focusTimer);
      const previous = restoreFocusRef.current;
      if (previous && typeof previous.focus === "function" && document.contains(previous)) {
        previous.focus({ preventScroll: true });
      }
    };
  }, []);

  const handleKeyDown = useCallback(
    (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key !== "Tab") return;

      const dialog = dialogRef.current;
      if (!dialog) return;
      const focusable = Array.from(dialog.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)).filter(
        (el) => el.offsetParent !== null || el === document.activeElement,
      );
      if (focusable.length === 0) {
        event.preventDefault();
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const current = document.activeElement as HTMLElement | null;

      if (event.shiftKey) {
        if (current === first || !dialog.contains(current)) {
          event.preventDefault();
          last.focus();
        }
      } else if (current === last || !dialog.contains(current)) {
        event.preventDefault();
        first.focus();
      }
    },
    [onClose],
  );

  useEffect(() => {
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [handleKeyDown]);

  const liveLabel = project.liveUrl
    ? project.liveUrl.replace(/^https?:\/\//, "").replace(/\/$/, "")
    : null;
  const sourceLabel = project.sourceUrl
    ? project.sourceUrl.replace(/^https?:\/\//, "").replace(/\/$/, "")
    : null;

  return (
    <div className="fixed inset-0 z-[100] flex items-end justify-center sm:items-center sm:p-5 lg:p-8">
      {/* Backdrop */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: reduceMotion ? 0 : 0.28, ease: "easeOut" }}
        onClick={onClose}
        className="absolute inset-0 cursor-pointer bg-[#03060D]/82 backdrop-blur-md"
      />

      {/* Dialog */}
      <motion.div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 36, scale: 0.975 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 24, scale: 0.98 }}
        transition={{ duration: reduceMotion ? 0 : 0.42, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 flex max-h-[94dvh] w-full max-w-[1120px] flex-col overflow-hidden rounded-t-[22px] border border-line/80 bg-[#0A1220] shadow-[0_-30px_120px_-20px_rgba(0,0,0,0.9),0_40px_140px_-40px_rgba(37,99,235,0.45)] sm:max-h-[92dvh] sm:rounded-[22px]"
      >
        {/* Top ambient glow inside the dialog */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 z-0 h-72 bg-[radial-gradient(ellipse_70%_100%_at_25%_0%,rgba(37,99,235,0.24),transparent_70%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 z-20 h-px bg-gradient-to-r from-transparent via-sky/60 to-transparent"
        />

        {/* Persistent close control */}
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close case study"
          className="absolute top-3.5 right-3.5 z-40 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-[#060C17]/85 text-white/90 backdrop-blur-md transition hover:border-sky/60 hover:bg-accent hover:text-white sm:top-5 sm:right-5"
        >
          <X aria-hidden="true" className="h-[18px] w-[18px]" />
        </button>

        {/* Scroll area */}
        <div
          ref={scrollRef}
          className="relative z-10 flex-1 overflow-y-auto overscroll-contain [scrollbar-gutter:stable]"
        >
          {/* ------------------------------- Header ------------------------------- */}
          <header className="px-5 pt-6 pr-16 sm:px-9 sm:pt-9 sm:pr-24 lg:px-12 lg:pt-11">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
              <span className="font-mono text-[10px] tracking-[0.2em] text-sky uppercase">
                Case study
              </span>
              <span aria-hidden="true" className="h-px w-5 bg-sky/50" />
              <span className="font-mono text-[10px] tracking-[0.2em] text-dim uppercase">
                {project.index} / 04
              </span>
              <span
                className={clsx(
                  "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[9.5px] tracking-[0.16em] uppercase",
                  project.status.tone === "live"
                    ? "border-success/35 bg-success/10 text-[#86efac]"
                    : "border-line/80 bg-white/[0.03] text-muted",
                )}
              >
                <CircleDot aria-hidden="true" className="h-3 w-3" />
                {project.status.label}
              </span>
            </div>

            <div className="mt-4 flex flex-col gap-4 sm:mt-5 lg:flex-row lg:items-end lg:justify-between lg:gap-8">
              <div className="min-w-0">
                <p className="font-mono text-[10.5px] tracking-[0.18em] text-muted uppercase">
                  {project.category}
                </p>
                <h2
                  id="project-modal-title"
                  className="mt-2 font-display text-[clamp(2rem,5vw,3.4rem)] leading-[0.98] font-semibold tracking-[-0.045em] text-ink"
                >
                  {project.name}
                </h2>
              </div>

              {project.liveUrl || project.sourceUrl ? (
                <div className="flex flex-wrap items-center gap-2.5 lg:shrink-0">
                  {project.liveUrl ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex h-11 items-center gap-2 rounded-[12px] bg-accent px-4.5 text-[11.5px] font-semibold tracking-[0.14em] text-white uppercase shadow-[0_16px_40px_-16px_rgba(37,99,235,0.95)] transition hover:-translate-y-0.5 hover:bg-[#2f6ff0]"
                    >
                      Live demo
                      <ExternalLink
                        aria-hidden="true"
                        className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </a>
                  ) : null}
                  {project.sourceUrl ? (
                    <a
                      href={project.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex h-11 items-center gap-2 rounded-[12px] border border-line bg-white/[0.025] px-4.5 text-[11.5px] font-semibold tracking-[0.14em] text-ink uppercase transition hover:-translate-y-0.5 hover:border-sky/55 hover:bg-sky/[0.07]"
                    >
                      <TechIcon id="github" className="h-4 w-4" />
                      Source code
                      <ArrowUpRight
                        aria-hidden="true"
                        className="h-3.5 w-3.5 text-dim transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-sky"
                      />
                    </a>
                  ) : null}
                </div>
              ) : null}
            </div>

            <p className="mt-4 max-w-[720px] text-[15px] leading-[1.8] text-muted sm:text-base">
              {project.description}
            </p>
          </header>

          {/* ------------------------------- Gallery ------------------------------- */}
          <section aria-label={`${project.name} media gallery`} className="mt-6 px-5 sm:mt-8 sm:px-9 lg:px-12">
            {hasMedia ? (
              <MediaGallery key={galleryKey} media={project.media} projectName={project.name} />
            ) : (
              <ProjectMediaPlaceholder variant={project.cover.type === "art" ? project.cover.variant : "car-rental"} />
            )}
          </section>

          {/* ------------------------------ Narrative ------------------------------ */}
          <div className="mt-9 grid gap-10 px-5 pb-10 sm:px-9 sm:mt-11 lg:grid-cols-[minmax(0,1fr)_290px] lg:gap-12 lg:px-12 lg:pb-12">
            <div className="min-w-0 space-y-10">
              {/* Overview */}
              <section aria-labelledby="modal-overview-heading">
                <h3
                  id="modal-overview-heading"
                  className="flex items-center gap-2.5 font-mono text-[10.5px] tracking-[0.2em] text-sky uppercase"
                >
                  <span aria-hidden="true" className="h-px w-5 bg-sky/60" />
                  Overview
                </h3>

                <p className="mt-4 text-[15.5px] leading-[1.85] text-[#D3DEEE] sm:text-[16.5px]">
                  {project.overview.what}
                </p>

                <div className="mt-6 grid gap-3.5 sm:grid-cols-3">
                  <article className="rounded-[14px] border border-line/70 bg-white/[0.018] p-4.5">
                    <div className="flex items-center gap-2 text-highlight">
                      <Target aria-hidden="true" className="h-3.5 w-3.5" />
                      <h4 className="font-mono text-[9.5px] tracking-[0.18em] uppercase">The problem</h4>
                    </div>
                    <p className="mt-2.5 text-[13px] leading-[1.75] text-muted">{project.overview.problem}</p>
                  </article>
                  <article className="rounded-[14px] border border-line/70 bg-white/[0.018] p-4.5">
                    <div className="flex items-center gap-2 text-highlight">
                      <Lightbulb aria-hidden="true" className="h-3.5 w-3.5" />
                      <h4 className="font-mono text-[9.5px] tracking-[0.18em] uppercase">Why I built it</h4>
                    </div>
                    <p className="mt-2.5 text-[13px] leading-[1.75] text-muted">{project.overview.why}</p>
                  </article>
                  <article className="rounded-[14px] border border-line/70 bg-white/[0.018] p-4.5">
                    <div className="flex items-center gap-2 text-highlight">
                      <Users aria-hidden="true" className="h-3.5 w-3.5" />
                      <h4 className="font-mono text-[9.5px] tracking-[0.18em] uppercase">Who it&apos;s for</h4>
                    </div>
                    <p className="mt-2.5 text-[13px] leading-[1.75] text-muted">{project.overview.users}</p>
                  </article>
                </div>
              </section>

              {/* Contribution */}
              <section aria-labelledby="modal-contribution-heading">
                <h3
                  id="modal-contribution-heading"
                  className="flex items-center gap-2.5 font-mono text-[10.5px] tracking-[0.2em] text-sky uppercase"
                >
                  <span aria-hidden="true" className="h-px w-5 bg-sky/60" />
                  My contribution
                </h3>
                <ul className="mt-4 space-y-3">
                  {project.contribution.map((item) => (
                    <li key={item} className="flex gap-3.5 text-[14.5px] leading-[1.8] text-[#C6D3E5]">
                      <span
                        aria-hidden="true"
                        className="mt-[0.62em] h-1.5 w-1.5 shrink-0 rotate-45 rounded-[1px] bg-sky shadow-[0_0_10px_rgba(56,189,248,0.7)]"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>

              {/* Challenges & solutions */}
              <section aria-labelledby="modal-challenges-heading">
                <h3
                  id="modal-challenges-heading"
                  className="flex items-center gap-2.5 font-mono text-[10.5px] tracking-[0.2em] text-sky uppercase"
                >
                  <span aria-hidden="true" className="h-px w-5 bg-sky/60" />
                  Challenges &amp; solutions
                </h3>
                <div className="mt-4 space-y-3">
                  {project.challenges.map((item, i) => (
                    <article
                      key={item.challenge}
                      className="relative overflow-hidden rounded-[16px] border border-line/70 bg-[linear-gradient(160deg,rgba(17,27,43,0.72),rgba(9,16,29,0.6))] p-5 sm:p-5.5"
                    >
                      <span
                        aria-hidden="true"
                        className="absolute top-4 right-5 font-mono text-[10px] tracking-[0.18em] text-dim/70"
                      >
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <div className="grid gap-4 sm:grid-cols-2 sm:gap-6">
                        <div className="pr-8 sm:pr-0">
                          <h4 className="font-mono text-[9.5px] tracking-[0.18em] text-[#FDA4AF] uppercase">
                            Challenge
                          </h4>
                          <p className="mt-2 text-[14px] leading-[1.7] font-medium text-ink">{item.challenge}</p>
                        </div>
                        <div className="border-t border-line/60 pt-4 sm:border-t-0 sm:border-l sm:border-line/60 sm:pt-0 sm:pl-6">
                          <h4 className="font-mono text-[9.5px] tracking-[0.18em] text-[#7DD3FC] uppercase">
                            Solution
                          </h4>
                          <p className="mt-2 text-[13.5px] leading-[1.75] text-muted">{item.solution}</p>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </section>
            </div>

            {/* ------------------------------- Aside ------------------------------- */}
            <aside className="min-w-0 space-y-4 lg:sticky lg:top-0 lg:self-start">
              {/* Technology stack */}
              <div className="rounded-[16px] border border-line/70 bg-[linear-gradient(165deg,rgba(17,27,43,0.78),rgba(9,16,29,0.65))] p-5">
                <h3 className="flex items-center gap-2 font-mono text-[10px] tracking-[0.2em] text-sky uppercase">
                  <Layers aria-hidden="true" className="h-3.5 w-3.5" />
                  Technology stack
                </h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <li
                      key={tech}
                      className="inline-flex items-center gap-2 rounded-[10px] border border-line/80 bg-white/[0.03] px-2.5 py-2 text-[12.5px] font-medium text-[#D5E1F1] transition-colors hover:border-highlight/50 hover:text-white"
                    >
                      <TechIcon id={tech} className="h-4 w-4 text-sky" />
                      <span>{techLabel(tech)}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Project facts */}
              <div className="rounded-[16px] border border-line/70 bg-white/[0.018] p-5">
                <h3 className="font-mono text-[10px] tracking-[0.2em] text-sky uppercase">At a glance</h3>
                <dl className="mt-4 space-y-3.5 text-[13px]">
                  <div>
                    <dt className="font-mono text-[9.5px] tracking-[0.16em] text-dim uppercase">Category</dt>
                    <dd className="mt-1 text-[#D5E1F1]">{project.category}</dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[9.5px] tracking-[0.16em] text-dim uppercase">Status</dt>
                    <dd className="mt-1 text-[#D5E1F1]">{project.status.label}</dd>
                  </div>
                  {liveLabel ? (
                    <div>
                      <dt className="font-mono text-[9.5px] tracking-[0.16em] text-dim uppercase">Live</dt>
                      <dd className="mt-1 break-words">
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-highlight underline-offset-4 transition hover:text-sky hover:underline"
                        >
                          {liveLabel}
                        </a>
                      </dd>
                    </div>
                  ) : null}
                  {sourceLabel ? (
                    <div>
                      <dt className="font-mono text-[9.5px] tracking-[0.16em] text-dim uppercase">Source</dt>
                      <dd className="mt-1 break-words">
                        <a
                          href={project.sourceUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-highlight underline-offset-4 transition hover:text-sky hover:underline"
                        >
                          {sourceLabel}
                        </a>
                      </dd>
                    </div>
                  ) : null}
                </dl>
              </div>
            </aside>
          </div>

          {/* ------------------------------ Next project ------------------------------ */}
          <footer className="border-t border-line/70 bg-[#070E1A]/70 px-5 py-6 sm:px-9 lg:px-12">
            <button
              type="button"
              onClick={() => onNavigate(nextProject.id)}
              className="group flex w-full cursor-pointer flex-col gap-3 text-left sm:flex-row sm:items-center sm:justify-between"
            >
              <span>
                <span className="block font-mono text-[10px] tracking-[0.2em] text-dim uppercase">
                  Next project
                </span>
                <span className="mt-1.5 flex items-baseline gap-3">
                  <span className="font-mono text-[11px] text-sky">{nextProject.index}</span>
                  <span className="font-display text-[1.55rem] leading-tight font-semibold tracking-[-0.03em] text-ink transition-colors group-hover:text-white sm:text-[1.8rem]">
                    {nextProject.name}
                  </span>
                </span>
                <span className="mt-1 block font-mono text-[10px] tracking-[0.16em] text-muted uppercase">
                  {nextProject.category}
                </span>
              </span>
              <span
                aria-hidden="true"
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-line/80 bg-white/[0.03] text-muted transition-all duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-white"
              >
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
              </span>
            </button>
          </footer>
        </div>
      </motion.div>
    </div>
  );
}
