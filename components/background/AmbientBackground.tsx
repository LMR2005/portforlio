"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { pointerState, scrollState } from "./scroll-store";
import type { SceneQuality } from "./Scene";

const Scene = dynamic(() => import("./Scene"), { ssr: false });

/**
 * Continuous ambient environment that sits behind the whole page:
 *  1. Static CSS light + grid layers (always present — the fallback).
 *  2. A lightweight WebGL scene (wireframes, constellations, stars) that is
 *     lazily mounted for capable devices and responds to scroll + pointer.
 */
export default function AmbientBackground() {
  const [quality, setQuality] = useState<SceneQuality | "off">("off");

  // Decide whether (and at what quality) to mount the WebGL layer.
  useEffect(() => {
    let cancelled = false;
    let idleId: number | null = null;
    let timeoutId: ReturnType<typeof setTimeout> | null = null;

    const decide = () => {
      if (cancelled) return;
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduce) return;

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
      const low = small || coarse || cores <= 4;
      setQuality(low ? "low" : "high");
    };

    const schedule = () => {
      if (typeof window.requestIdleCallback === "function") {
        idleId = window.requestIdleCallback(decide, { timeout: 900 });
      } else {
        timeoutId = setTimeout(decide, 350);
      }
    };

    if (document.readyState === "complete") schedule();
    else window.addEventListener("load", schedule, { once: true });

    return () => {
      cancelled = true;
      window.removeEventListener("load", schedule);
      if (idleId !== null && typeof window.cancelIdleCallback === "function") window.cancelIdleCallback(idleId);
      if (timeoutId !== null) clearTimeout(timeoutId);
    };
  }, []);

  // Feed scroll progress + pointer position to the scene without re-rendering.
  useEffect(() => {
    let frame = 0;

    const measure = () => {
      frame = 0;
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      scrollState.progress = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    };

    const requestMeasure = () => {
      if (!frame) frame = window.requestAnimationFrame(measure);
    };

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType && event.pointerType !== "mouse") return;
      pointerState.x = (event.clientX / window.innerWidth) * 2 - 1;
      pointerState.y = (event.clientY / window.innerHeight) * 2 - 1;
    };

    const onPointerLeave = () => {
      pointerState.x = 0;
      pointerState.y = 0;
    };

    measure();
    window.addEventListener("scroll", requestMeasure, { passive: true });
    window.addEventListener("resize", requestMeasure);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onPointerLeave);

    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", requestMeasure);
      window.removeEventListener("resize", requestMeasure);
      window.removeEventListener("pointermove", onPointerMove);
      document.documentElement.removeEventListener("pointerleave", onPointerLeave);
    };
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-bg">
      {/* Static fallback / base lighting — visible immediately and without WebGL */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_82%_8%,rgba(37,99,235,0.26),transparent_65%),radial-gradient(ellipse_45%_40%_at_8%_38%,rgba(56,189,248,0.10),transparent_70%),radial-gradient(ellipse_70%_45%_at_50%_105%,rgba(29,78,216,0.20),transparent_70%)]" />

      {/* WebGL environment */}
      {quality !== "off" ? (
        <div className="absolute inset-0">
          <Scene quality={quality} />
        </div>
      ) : null}

      {/* Fine grid + grain + vignette layered above the scene to keep text crisp */}
      <div className="bg-grid-layer absolute inset-0 opacity-80" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_75%_60%_at_50%_40%,transparent_35%,rgba(8,13,24,0.55)_100%)]" />
      <div className="bg-noise absolute inset-0" />
    </div>
  );
}
