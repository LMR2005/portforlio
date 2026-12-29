"use client";

import Image from "next/image";
import clsx from "clsx";
import { AnimatePresence, motion } from "motion/react";
import { ChevronLeft, ChevronRight, Image as ImageIcon, Play } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import type { ArtVariant, ProjectMedia } from "@/data/projects";
import ProjectArtwork from "./ProjectArtwork";

type MediaGalleryProps = {
  media: ProjectMedia[];
  projectName: string;
};

/** Stage image with a quiet loading state so the frame never just reads as empty. */
function StageImage({ src, alt }: { src: string; alt: string }) {
  const [loaded, setLoaded] = useState(false);

  return (
    <>
      {!loaded ? (
        <div
          aria-hidden="true"
          className="absolute inset-0 flex items-center justify-center bg-[radial-gradient(ellipse_at_center,rgba(37,99,235,0.12),transparent_65%)]"
        >
          <span className="flex items-center gap-2.5 font-mono text-[10px] tracking-[0.2em] text-dim uppercase">
            <span className="h-1.5 w-1.5 animate-ping rounded-full bg-sky" />
            Loading media
          </span>
        </div>
      ) : null}
      <Image
        src={src}
        alt={alt}
        fill
        sizes="(min-width: 1120px) 1040px, 100vw"
        onLoad={() => setLoaded(true)}
        className={clsx(
          "object-cover transition-opacity duration-500 ease-out",
          loaded ? "opacity-100" : "opacity-0",
        )}
      />
    </>
  );
}

/**
 * Data-driven media gallery used inside the case-study modal.
 * Supports images and videos in any order, next/previous navigation
 * (buttons + arrow keys), thumbnails, captions and on-demand video playback.
 */
export default function MediaGallery({ media, projectName }: MediaGalleryProps) {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const count = media.length;
  const active = media[Math.min(index, count - 1)];

  const goTo = useCallback(
    (next: number) => {
      if (count === 0) return;
      const normalized = ((next % count) + count) % count;
      setIndex((current) => {
        if (current !== normalized) {
          // Pause any playing video before leaving it.
          videoRef.current?.pause();
        }
        return normalized;
      });
      setPlaying(false);
    },
    [count],
  );

  // Arrow-key navigation while the gallery is mounted (i.e. modal is open).
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
      const target = event.target as HTMLElement | null;
      if (target && (target.closest("video") || target.closest("input, textarea, select"))) return;
      if (event.key === "ArrowLeft") goTo(index - 1);
      else goTo(index + 1);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [goTo, index]);

  if (count === 0 || !active) return null;
  const aspect = active.width > 0 && active.height > 0 ? `${active.width} / ${active.height}` : "16 / 9";

  const handlePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = false;
    video.play().catch(() => setPlaying(false));
  };

  return (
    <div>
      {/* Main stage */}
      <div className="relative overflow-hidden rounded-[16px] border border-line/80 bg-[#060B14] sm:rounded-[18px]">
        <div className="relative w-full" style={{ aspectRatio: aspect }}>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={active.src}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, transition: { duration: 0.14, ease: "easeIn" } }}
              transition={{ duration: 0.28, ease: "easeOut" }}
              className="absolute inset-0"
            >
              {active.type === "image" ? (
                <StageImage src={active.src} alt={active.alt} />
              ) : (
                <>
                  <video
                    ref={videoRef}
                    className="h-full w-full bg-black object-cover"
                    controls={playing}
                    playsInline
                    preload="none"
                    poster={active.poster}
                    onPlay={() => setPlaying(true)}
                    onPause={() => setPlaying(false)}
                    onEnded={() => setPlaying(false)}
                    aria-label={active.alt}
                  >
                    <source src={active.src} type="video/mp4" />
                    Your browser does not support embedded video.{" "}
                    <a href={active.src} className="underline">
                      Download the recording
                    </a>
                    .
                  </video>

                  {!playing ? (
                    <button
                      type="button"
                      onClick={handlePlay}
                      aria-label={`Play demo recording for ${projectName}`}
                      className="group/play absolute inset-0 flex cursor-pointer items-center justify-center bg-gradient-to-t from-[#04080F]/85 via-[#04080F]/20 to-[#04080F]/35 focus-visible:outline-2 focus-visible:outline-offset-[-6px] focus-visible:outline-sky"
                    >
                      <span className="flex flex-col items-center gap-4">
                        <span className="relative flex h-[72px] w-[72px] items-center justify-center rounded-full border border-white/25 bg-[#0B1220]/75 text-white shadow-[0_20px_60px_-15px_rgba(37,99,235,0.9)] backdrop-blur-md transition duration-300 group-hover/play:scale-105 group-hover/play:border-sky/70 group-hover/play:bg-accent sm:h-[90px] sm:w-[90px]">
                          <span
                            aria-hidden="true"
                            className="absolute inset-0 animate-ping-soft rounded-full border border-sky/40"
                          />
                          <Play aria-hidden="true" className="ml-1 h-7 w-7 fill-current sm:h-8 sm:w-8" />
                        </span>
                        <span className="rounded-full border border-white/15 bg-[#060C17]/80 px-3.5 py-1.5 font-mono text-[10px] tracking-[0.2em] text-white/90 uppercase backdrop-blur-md">
                          Watch demo{active.duration ? ` · ${active.duration}` : ""}
                        </span>
                      </span>
                    </button>
                  ) : null}
                </>
              )}
            </motion.div>
          </AnimatePresence>

          {/* Caption bar — hidden while a video is playing so native controls stay clear */}
          {!(active.type === "video" && playing) ? (
            <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 flex items-end justify-between gap-4 bg-gradient-to-t from-[#04080F]/92 via-[#04080F]/45 to-transparent p-4 pt-16 sm:p-5 sm:pt-20">
              <p className="max-w-[78%] text-[12.5px] leading-snug text-[#DCE7F5] sm:text-[13.5px]">{active.caption}</p>
              <span className="shrink-0 rounded-full border border-white/15 bg-[#060C17]/75 px-2.5 py-1 font-mono text-[10px] tracking-[0.16em] text-white/85 backdrop-blur-md">
                {String(index + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
              </span>
            </div>
          ) : (
            <span className="pointer-events-none absolute top-4 right-4 z-10 rounded-full border border-white/15 bg-[#060C17]/75 px-2.5 py-1 font-mono text-[10px] tracking-[0.16em] text-white/85 backdrop-blur-md">
              {String(index + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
            </span>
          )}

          {/* Previous / next controls */}
          {count > 1 ? (
            <>
              <button
                type="button"
                onClick={() => goTo(index - 1)}
                aria-label="Show previous media"
                className="absolute top-1/2 left-3 z-20 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-[#060C17]/80 text-white/90 backdrop-blur-md transition hover:border-sky/60 hover:bg-accent sm:left-4 sm:h-11 sm:w-11"
              >
                <ChevronLeft aria-hidden="true" className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => goTo(index + 1)}
                aria-label="Show next media"
                className="absolute top-1/2 right-3 z-20 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-[#060C17]/80 text-white/90 backdrop-blur-md transition hover:border-sky/60 hover:bg-accent sm:right-4 sm:h-11 sm:w-11"
              >
                <ChevronRight aria-hidden="true" className="h-5 w-5" />
              </button>
            </>
          ) : null}
        </div>
      </div>

      {/* Thumbnails */}
      {count > 1 ? (
        <div
          role="group"
          aria-label={`${projectName} media thumbnails`}
          className="no-scrollbar mt-3 flex gap-2.5 overflow-x-auto pb-1 sm:mt-4 sm:gap-3"
        >
          {media.map((item, i) => {
            const selected = i === index;
            return (
              <button
                key={item.src}
                type="button"
                onClick={() => goTo(i)}
                aria-label={`Show ${item.type === "video" ? "demo video" : "image"} ${i + 1} of ${count}: ${item.caption}`}
                aria-current={selected ? "true" : undefined}
                className={clsx(
                  "group/thumb relative aspect-[16/9] w-[92px] shrink-0 cursor-pointer overflow-hidden rounded-[10px] border bg-[#060B14] transition-all duration-300 sm:w-[112px]",
                  selected
                    ? "border-sky shadow-[0_0_0_2px_rgba(56,189,248,0.28)]"
                    : "border-line/80 opacity-55 hover:border-highlight/60 hover:opacity-100",
                )}
              >
                {item.type === "image" ? (
                  <Image
                    src={item.src}
                    alt=""
                    fill
                    sizes="112px"
                    loading="lazy"
                    className="object-cover object-top"
                  />
                ) : (
                  <>
                    <Image
                      src={item.poster}
                      alt=""
                      fill
                      sizes="112px"
                      loading="lazy"
                      className="object-cover object-top"
                    />
                    <span className="absolute inset-0 flex items-center justify-center bg-[#04080F]/45">
                      <span className="flex h-7 w-7 items-center justify-center rounded-full border border-white/25 bg-[#060C17]/75 text-white">
                        <Play aria-hidden="true" className="ml-0.5 h-3 w-3 fill-current" />
                      </span>
                    </span>
                  </>
                )}
                <span className="absolute right-1 bottom-1 rounded bg-[#04080F]/80 px-1 font-mono text-[8.5px] leading-4 text-white/85">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </button>
            );
          })}
        </div>
      ) : null}
    </div>
  );
}

/**
 * Honest placeholder for projects whose real screenshots / recordings have
 * not been supplied yet — never simulates product UI.
 */
export function ProjectMediaPlaceholder({ variant }: { variant: ArtVariant }) {
  return (
    <div className="relative overflow-hidden rounded-[16px] border border-line/80 bg-[#060B14] sm:rounded-[18px]">
      <div className="relative aspect-[16/9] w-full sm:aspect-[16/8]">
        <ProjectArtwork variant={variant} className="absolute inset-0 h-full w-full scale-[1.08] opacity-40 blur-[1.5px]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(6,11,20,0.4),rgba(6,11,20,0.9)_78%)]" />
        <div className="absolute inset-0 flex items-center justify-center p-5 sm:p-8">
          <div className="glass max-w-[440px] rounded-[18px] px-6 py-5 text-center">
            <span className="mx-auto flex h-11 w-11 items-center justify-center rounded-full border border-sky/30 bg-accent/15 text-sky">
              <ImageIcon aria-hidden="true" className="h-5 w-5" />
            </span>
            <p className="mt-4 font-display text-[17px] font-semibold tracking-[-0.02em] text-ink sm:text-[18px]">
              Product media coming soon
            </p>
            <p className="mt-1.5 text-[13px] leading-relaxed text-muted">
              Screenshots and recordings for this project haven&apos;t been published yet. Check back soon or explore
              the source code.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
