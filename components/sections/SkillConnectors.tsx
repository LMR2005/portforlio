"use client";

import { useEffect, useRef, useState } from "react";
import { usePrefersReducedMotion } from "@/components/ui/usePrefersReducedMotion";

type Line = {
  id: string;
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  cx1: number;
  cy1: number;
  cx2: number;
  cy2: number;
  length: number;
};

function buildPath(line: Line) {
  return `M ${line.x1} ${line.y1} C ${line.cx1} ${line.cy1}, ${line.cx2} ${line.cy2}, ${line.x2} ${line.y2}`;
}

export default function SkillConnectors() {
  const ref = useRef<SVGSVGElement>(null);
  const [lines, setLines] = useState<Line[]>([]);
  const [size, setSize] = useState({ w: 0, h: 0 });
  const reduceMotion = usePrefersReducedMotion();

  useEffect(() => {
    const svg = ref.current;
    const container = svg?.parentElement;
    if (!svg || !container) return;

    let frame = 0;

    const measure = () => {
      frame = 0;
      const crect = container.getBoundingClientRect();
      const scope = container.querySelector<HTMLElement>("[data-skill-desktop]") ?? container;
      const hub = scope.querySelector<HTMLElement>("[data-skill-hub]");
      const cards = Array.from(scope.querySelectorAll<HTMLElement>("[data-skill-card]")).filter((el) => {
        const r = el.getBoundingClientRect();
        return r.width > 0 && r.height > 0;
      });
      if (!hub || cards.length === 0 || crect.width === 0 || crect.height === 0) return;

      const hrect = hub.getBoundingClientRect();
      const hc = { x: hrect.left - crect.left + hrect.width / 2, y: hrect.top - crect.top + hrect.height / 2 };
      const hr = Math.min(hrect.width, hrect.height) / 2 - 2;

      const next: Line[] = cards
        .map((card) => {
          const r = card.getBoundingClientRect();
          const id = card.dataset.skillCard || "";
          const rect = {
            left: r.left - crect.left,
            top: r.top - crect.top,
            right: r.right - crect.left,
            bottom: r.bottom - crect.top,
          };
          const midY = (rect.top + rect.bottom) / 2;
          const isLeft = (rect.left + rect.right) / 2 < hc.x;
          // Connect from the center of the card's facing edge to the hub circle.
          const start = {
            x: isLeft ? rect.right + 4 : rect.left - 4,
            y: midY,
          };

          const dx = start.x - hc.x;
          const dy = start.y - hc.y;
          const dist = Math.hypot(dx, dy) || 1;
          const end = {
            x: hc.x + (dx / dist) * (hr + 8),
            y: hc.y + (dy / dist) * (hr + 8),
          };
          const pull = Math.min(140, Math.abs(end.x - start.x) * 0.45);
          const cx1 = isLeft ? start.x + pull : start.x - pull;
          const cy1 = start.y;
          const cx2 = isLeft ? end.x - pull * 0.35 : end.x + pull * 0.35;
          const cy2 = end.y;
          const approxLen = Math.hypot(end.x - start.x, end.y - start.y) * 1.15;
          return { id, x1: start.x, y1: start.y, x2: end.x, y2: end.y, cx1, cy1, cx2, cy2, length: approxLen };
        })
        .filter((l) => Number.isFinite(l.x1));

      setSize({ w: crect.width, h: crect.height });
      setLines(next);
    };

    const schedule = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(measure);
    };

    schedule();
    const ro = new ResizeObserver(schedule);
    ro.observe(container);
    container.querySelectorAll<HTMLElement>("[data-skill-card],[data-skill-hub]").forEach((el) => ro.observe(el));
    window.addEventListener("resize", schedule);

    // Fonts/layout can shift after mount.
    const t = window.setTimeout(schedule, 60);
    const t2 = window.setTimeout(schedule, 250);

    return () => {
      window.removeEventListener("resize", schedule);
      window.clearTimeout(t);
      window.clearTimeout(t2);
      ro.disconnect();
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  if (lines.length === 0 || size.w === 0) {
    return <svg ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 h-full w-full overflow-visible" />;
  }

  return (
    <svg
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 h-full w-full overflow-visible"
      viewBox={`0 0 ${size.w} ${size.h}`}
      preserveAspectRatio="none"
    >
      <defs>
        <filter id="skills-line-glow" x="-10%" y="-30%" width="120%" height="160%">
          <feGaussianBlur stdDeviation="3" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <linearGradient id="skills-line-grad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.15" />
          <stop offset="50%" stopColor="#67e8f9" stopOpacity="0.75" />
          <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.15" />
        </linearGradient>
      </defs>

      {lines.map((line, index) => {
        const d = buildPath(line);
        const dash = Math.max(26, line.length * 0.18);
        const gap = Math.max(120, line.length * 0.9);
        return (
          <g key={line.id} filter="url(#skills-line-glow)">
            {/* base line */}
            <path d={d} fill="none" stroke="#67d4ff" strokeOpacity="0.18" strokeWidth="1" />
            {/* animated pulse */}
            <path
              d={d}
              fill="none"
              stroke="#8be9ff"
              strokeOpacity={reduceMotion ? 0.18 : 0.7}
              strokeWidth="1.2"
              strokeLinecap="round"
              strokeDasharray={reduceMotion ? "none" : `${dash} ${gap}`}
            >
              {!reduceMotion ? (
                <animate
                  attributeName="stroke-dashoffset"
                  from="0"
                  to={-(dash + gap)}
                  dur={`${3.6 + index * 0.35}s`}
                  repeatCount="indefinite"
                />
              ) : null}
            </path>
            {/* endpoint dots */}
            <circle cx={line.x1} cy={line.y1} r="2" fill="#7dd3fc" fillOpacity="0.75" />
            <circle cx={line.x2} cy={line.y2} r="2.4" fill="#a5f3fc" fillOpacity="0.9" />
          </g>
        );
      })}
    </svg>
  );
}
