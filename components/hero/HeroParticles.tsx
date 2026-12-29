"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";

const Scene = dynamic(() => import("./HeroParticlesScene"), { ssr: false });

export type HeroParticleQuality = "high" | "low";

/**
 * Three.js particle layer for the hero — a WebGL star/dust field plus a denser
 * sparkle cloud around the portrait. Mounted lazily, skipped for reduced motion
 * or devices without WebGL, and paused while the hero is scrolled out of view.
 */
export default function HeroParticles() {
  const ref = useRef<HTMLDivElement>(null);
  const [quality, setQuality] = useState<HeroParticleQuality | "off">("off");
  const [inView, setInView] = useState(true);

  useEffect(() => {
    let cancelled = false;
    let idleId: number | null = null;
    let timeoutId: ReturnType<typeof setTimeout> | null = null;

    const decide = () => {
      if (cancelled) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      try {
        const probe = document.createElement("canvas");
        const gl = probe.getContext("webgl2") ?? probe.getContext("webgl");
        if (!gl) return;
      } catch {
        return;
      }

      const coarse = window.matchMedia("(pointer: coarse)").matches;
      const small = window.innerWidth < 768;
      const cores = navigator.hardwareConcurrency ?? 8;
      setQuality(small || coarse || cores <= 4 ? "low" : "high");
    };

    // Defer capability probing until after first paint so it never blocks hydration.
    if (typeof window.requestIdleCallback === "function") {
      idleId = window.requestIdleCallback(decide, { timeout: 900 });
    } else {
      timeoutId = setTimeout(decide, 350);
    }

    return () => {
      cancelled = true;
      if (idleId !== null && typeof window.cancelIdleCallback === "function") window.cancelIdleCallback(idleId);
      if (timeoutId !== null) clearTimeout(timeoutId);
    };
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => setInView(entries[0]?.isIntersecting ?? true),
      { threshold: 0.01 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className="pointer-events-none absolute inset-0 overflow-hidden">
      {quality !== "off" ? <Scene quality={quality} active={inView} /> : null}
    </div>
  );
}
