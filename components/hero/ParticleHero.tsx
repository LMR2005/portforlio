"use client";

import Image from "next/image";
import clsx from "clsx";
import { useEffect, useRef, useState } from "react";
import { computePortraitLayout } from "./portrait-layout";
import { PORTRAIT_INTRO_CLASS } from "./portrait-intro";

export type ParticleHeroProps = {
  /** Blue-toned, background-free portrait (transparent PNG or WebP). */
  src: string;
  alt: string;
  /** Upper bound on core portrait particles on desktop (default 28,000). */
  maxParticles?: number;
  /** "image" fades the real photo in over the assembled particles; "particles" keeps the particle sculpture only. */
  mode?: "image" | "particles";
  /** Called when the particle engine becomes active/inactive (desktop only). */
  onActiveChange?: (active: boolean) => void;
  className?: string;
};

const TAU = Math.PI * 2;
const DESKTOP_QUERY = "(min-width: 1024px)";

/** Deep navy → electric blue → icy white. Index 0 is darkest, last is brightest. */
const PALETTE: [number, number, number][] = [
  [8, 18, 44],
  [11, 28, 72],
  [15, 41, 104],
  [20, 57, 146],
  [27, 76, 188],
  [36, 98, 228],
  [52, 122, 250],
  [80, 150, 255],
  [116, 178, 255],
  [156, 208, 255],
  [198, 230, 255],
  [240, 249, 255],
];

function mulberry32(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function clamp01(x: number) {
  return x < 0 ? 0 : x > 1 ? 1 : x;
}

function smoothstep(edge0: number, edge1: number, x: number) {
  const t = clamp01((x - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
}

/** Separable box blur over a GRID×GRID scalar field (used for local contrast + relief). */
function boxBlur(source: Float32Array, grid: number, radius: number) {
  const windowSize = radius * 2 + 1;
  const horizontal = new Float32Array(grid * grid);
  const result = new Float32Array(grid * grid);
  const clampIndex = (v: number) => (v < 0 ? 0 : v > grid - 1 ? grid - 1 : v);

  for (let y = 0; y < grid; y++) {
    const row = y * grid;
    let sum = 0;
    for (let k = -radius; k <= radius; k++) sum += source[row + clampIndex(k)];
    for (let x = 0; x < grid; x++) {
      horizontal[row + x] = sum / windowSize;
      sum += source[row + clampIndex(x + radius + 1)] - source[row + clampIndex(x - radius)];
    }
  }
  for (let x = 0; x < grid; x++) {
    let sum = 0;
    for (let k = -radius; k <= radius; k++) sum += horizontal[clampIndex(k) * grid + x];
    for (let y = 0; y < grid; y++) {
      result[y * grid + x] = sum / windowSize;
      sum += horizontal[clampIndex(y + radius + 1) * grid + x] - horizontal[clampIndex(y - radius) * grid + x];
    }
  }
  return result;
}

/** Solid-core particle sprite (source-over) so dense areas keep their likeness. */
function makeCoreSprite([r, g, b]: [number, number, number]) {
  const size = 64;
  const sprite = document.createElement("canvas");
  sprite.width = size;
  sprite.height = size;
  const ctx = sprite.getContext("2d");
  if (!ctx) return sprite;

  const mix = (value: number, target: number, amount: number) => Math.round(value + (target - value) * amount);
  const hr = mix(r, 255, 0.55);
  const hg = mix(g, 255, 0.55);
  const hb = mix(b, 255, 0.55);

  const gradient = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  gradient.addColorStop(0, `rgba(${hr},${hg},${hb},1)`);
  gradient.addColorStop(0.26, `rgba(${r},${g},${b},1)`);
  gradient.addColorStop(0.6, `rgba(${r},${g},${b},0.95)`);
  gradient.addColorStop(0.82, `rgba(${r},${g},${b},0.2)`);
  gradient.addColorStop(1, `rgba(${r},${g},${b},0)`);
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, size, size);
  return sprite;
}

/** Soft glow sprite (additive) for sparkles, halo particles, dust and beads. */
function makeGlowSprite([r, g, b]: [number, number, number]) {
  const size = 64;
  const sprite = document.createElement("canvas");
  sprite.width = size;
  sprite.height = size;
  const ctx = sprite.getContext("2d");
  if (!ctx) return sprite;

  const mix = (value: number, target: number, amount: number) => Math.round(value + (target - value) * amount);
  const hr = mix(r, 255, 0.5);
  const hg = mix(g, 255, 0.5);
  const hb = mix(b, 255, 0.5);

  const gradient = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  gradient.addColorStop(0, `rgba(${hr},${hg},${hb},0.95)`);
  gradient.addColorStop(0.16, `rgba(${r},${g},${b},0.72)`);
  gradient.addColorStop(0.42, `rgba(${r},${g},${b},0.26)`);
  gradient.addColorStop(0.72, `rgba(${r},${g},${b},0.07)`);
  gradient.addColorStop(1, `rgba(${r},${g},${b},0)`);
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, size, size);
  return sprite;
}

/** Wide, very soft aura that lifts the figure off the background. */
function makeAuraSprite() {
  const size = 256;
  const sprite = document.createElement("canvas");
  sprite.width = size;
  sprite.height = size;
  const ctx = sprite.getContext("2d");
  if (!ctx) return sprite;
  const gradient = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  gradient.addColorStop(0, "rgba(37, 99, 235, 0.34)");
  gradient.addColorStop(0.32, "rgba(29, 78, 216, 0.2)");
  gradient.addColorStop(0.62, "rgba(30, 64, 175, 0.07)");
  gradient.addColorStop(1, "rgba(30, 64, 175, 0)");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, size, size);
  return sprite;
}

function pickSprite(tone: number, rng: () => number) {
  const jitter = (rng() - 0.5) * 0.1;
  const t = clamp01(tone + jitter);
  const idx = Math.round(2 + t * (PALETTE.length - 3));
  return Math.max(2, Math.min(PALETTE.length - 1, idx));
}

/* -------------------------------------------------------------------------- */
/*  Population                                                                */
/* -------------------------------------------------------------------------- */

type CoreParticle = {
  u: number;
  v: number;
  z: number;
  startX: number;
  startY: number;
  delay: number;
  dur: number;
  swirl: number;
  sprite: number;
  size: number;
  alpha: number;
  phase: number;
  speed: number;
  amp: number;
  twinkle: number;
  twinkleSpeed: number;
  loose: number;
  prevX: number;
  prevY: number;
};

type Glint = {
  u: number;
  v: number;
  z: number;
  sprite: number;
  size: number;
  alpha: number;
  phase: number;
  speed: number;
  amp: number;
  twinkleSpeed: number;
  delay: number;
};

type LooseParticle = {
  u: number;
  v: number;
  z: number;
  ox: number;
  oy: number;
  orbR: number;
  orbSpeed: number;
  orbPhase: number;
  sprite: number;
  size: number;
  alpha: number;
  twinkleSpeed: number;
  delay: number;
};

type DustParticle = {
  x: number;
  y: number;
  z: number;
  orbit: number;
  bob: number;
  bobSpeed: number;
  sprite: number;
  size: number;
  alpha: number;
  twinkleSpeed: number;
  phase: number;
  delay: number;
};

type Ring = {
  ox: number;
  oy: number;
  R: number;
  roll: number;
  tilt: number;
  width: number;
  alpha: number;
  sprite: number;
  beadSpeed: number;
  beadPhase: number;
  wobble: number;
  wobbleSpeed: number;
};

type Shard = {
  x: number;
  y: number;
  z: number;
  size: number;
  phase: number;
  speed: number;
  tilt: number;
};

type Population = {
  core: CoreParticle[];
  glints: Glint[];
  loose: LooseParticle[];
  dust: DustParticle[];
  rings: Ring[];
  shards: Shard[];
  settleTime: number;
};

function buildPopulation(image: HTMLImageElement, maxParticles: number, rng: () => number): Population {
  const core: CoreParticle[] = [];
  const glints: Glint[] = [];
  const loose: LooseParticle[] = [];
  const dust: DustParticle[] = [];

  const GRID = 280;
  const sampler = document.createElement("canvas");
  sampler.width = GRID;
  sampler.height = GRID;
  const sctx = sampler.getContext("2d", { willReadFrequently: true });

  if (sctx) {
    sctx.drawImage(image, 0, 0, GRID, GRID);
    const data = sctx.getImageData(0, 0, GRID, GRID).data;
    const alpha = new Float32Array(GRID * GRID);
    const lum = new Float32Array(GRID * GRID);

    for (let i = 0, p = 0; i < data.length; i += 4, p++) {
      alpha[p] = data[i + 3] / 255;
      lum[p] = (0.2126 * data[i] + 0.7152 * data[i + 1] + 0.0722 * data[i + 2]) / 255;
    }

    const local = boxBlur(boxBlur(lum, GRID, 5), GRID, 5);
    const soft = boxBlur(boxBlur(lum, GRID, 2), GRID, 2);

    type Candidate = {
      u: number;
      v: number;
      tone: number;
      face: number;
      detail: number;
      z: number;
      bottom: number;
      key: number;
    };
    const pool: Candidate[] = [];

    for (let gy = 0; gy < GRID; gy++) {
      for (let gx = 0; gx < GRID; gx++) {
        const idx = gy * GRID + gx;
        if (alpha[idx] < 0.24) continue;

        const L = lum[idx];
        const detail = L - local[idx];
        const rawTone = clamp01(L + 1.1 * detail + 0.4 * (L - soft[idx]));
        const u = (gx + 0.5) / GRID;
        const v = (gy + 0.5) / GRID;

        // Face region gets extra density so eyes, brows, nose and lips stay legible.
        const fdx = (u - 0.555) / 0.13;
        const fdy = (v - 0.425) / 0.11;
        const face = Math.max(0, 1 - (fdx * fdx + fdy * fdy));
        const head = 1 - smoothstep(0.44, 0.56, v);
        const bottom = smoothstep(0.78, 0.94, v);

        // Compress face highlights a touch so eyes, brows and lips keep separation
        // instead of blooming into one bright cluster; clothing stays deep blue.
        const tone = clamp01(rawTone * (1 - 0.1 * face) + 0.015 * face);

        // Pseudo-3D relief depth (units of figure size S; positive = toward viewer).
        const dxh = (u - 0.555) / 0.21;
        const dyh = (v - 0.425) / 0.2;
        const bulge = Math.sqrt(Math.max(0, 1 - Math.min(1, dxh * dxh + dyh * dyh))) * 0.17;
        const z = Math.max(-0.3, Math.min(0.36, (local[idx] - 0.32) * 0.55 + detail * 0.55 + bulge));

        let weight =
          (0.22 + Math.pow(Math.min(tone, 0.9), 1.3)) *
          (1 + 12 * face * face) *
          (1 + 5.5 * Math.max(0, detail)) *
          (1 + 0.3 * head);
        if (face < 0.08) weight *= 0.84;
        // Gently sparse toward the bottom so the torso can dissolve into loose
        // particles, without opening gaps in the hoodie and shoulders.
        weight *= 1 - 0.55 * bottom;
        if (weight < 0.004) continue;

        // Exponential-race key: the smallest keys give a weighted random sample.
        const key = -Math.log(Math.max(1e-9, rng())) / weight;
        pool.push({ u, v, tone, face, detail, z, bottom, key });
      }
    }

    pool.sort((a, b) => a.key - b.key);
    const chosen = pool.slice(0, Math.min(maxParticles, pool.length));

    for (const cell of chosen) {
      const inFace = cell.face > 0.18;
      const dist = Math.min(1.25, Math.hypot(cell.u - 0.555, (cell.v - 0.425) * 0.8) / 0.5);
      const bottom = cell.bottom;

      core.push({
        u: cell.u + (rng() - 0.5) * (0.6 / GRID),
        v: cell.v + (rng() - 0.5) * (0.6 / GRID),
        z: cell.z + (rng() - 0.5) * 0.02,
        // Scatter start (offset from target, in units of S) — biased to the right/bottom.
        startX: (rng() * 2 - 1) * 1.02 + 0.3,
        startY: (rng() * 2 - 1) * 0.78 + 0.05,
        delay: 0.06 + rng() * 0.42 + dist * 0.3,
        dur: 1.0 + rng() * 0.7 + dist * 0.2,
        swirl: (rng() - 0.5) * (inFace ? 0.07 : 0.12),
        // Face: stretch tonal contrast so highlights (forehead, cheeks, nose
        // bridge) glow icy blue while eyes, brows, beard and hair stay dark —
        // that separation is what makes the likeness readable in particles.
        sprite: pickSprite(
          inFace ? clamp01((cell.tone - 0.08) * 1.5 + 0.02) : Math.min(cell.tone, 0.6),
          rng,
        ),
        size:
          (inFace
            ? 1.25 + cell.tone * 0.55 + rng() * 0.35
            : 1.05 + Math.min(cell.tone, 0.75) * 0.75 + rng() * 0.5) *
          (1 - 0.25 * bottom),
        alpha: Math.min(
          0.98,
          Math.max(0.32, (inFace ? 0.9 + rng() * 0.08 : 0.58 + rng() * 0.27) * (1 - 0.25 * bottom)),
        ),
        phase: rng() * TAU,
        speed: 0.24 + rng() * 0.62,
        amp: 0.3 + rng() * 0.95,
        twinkle: !inFace && rng() < 0.12 ? 0.2 + rng() * 0.3 : 0,
        twinkleSpeed: 1.1 + rng() * 2.3,
        loose: bottom * (0.35 + rng() * 0.65),
        prevX: 0,
        prevY: 0,
      });

      // Additive sparkles concentrated on highlights and edges. Kept sparse on
      // the face so bright speckles don't wash out the eyes, nose and mouth.
      const faceGlintDamp = inFace ? 0.18 : 1;
      const glintChance =
        ((cell.tone > 0.45 ? 0.2 : cell.tone > 0.25 ? 0.1 : 0.03) + Math.max(0, cell.detail) * 1.2) *
        faceGlintDamp;
      if (rng() < glintChance) {
        glints.push({
          u: cell.u + (rng() - 0.5) * (1.2 / GRID),
          v: cell.v + (rng() - 0.5) * (1.2 / GRID),
          z: cell.z + 0.04 + rng() * 0.08,
          sprite: 7 + Math.floor(rng() * 5),
          size: 0.55 + Math.pow(rng(), 1.8) * 2.6 + cell.tone * 1.1,
          alpha: (0.24 + rng() * 0.5) * (inFace ? 0.65 : 1),
          phase: rng() * TAU,
          speed: 0.3 + rng() * 0.7,
          amp: 0.4 + rng() * 1.1,
          twinkleSpeed: 1.2 + rng() * 2.8,
          delay: 0.55 + rng() * 1.9 + cell.v * 0.3,
        });
      }
    }

    // Boundary halo: particles lifted off the silhouette that orbit, flicker and
    // gradually disperse outward — the "dissolving into light" edge.
    const boundary: { u: number; v: number; nx: number; ny: number }[] = [];
    for (let gy = 1; gy < GRID - 1; gy++) {
      for (let gx = 1; gx < GRID - 1; gx++) {
        const idx = gy * GRID + gx;
        const a = alpha[idx];
        if (a < 0.02 || a > 0.95) continue;

        const gxv = alpha[idx + 1] - alpha[idx - 1];
        const gyv = alpha[idx + GRID] - alpha[idx - GRID];
        const edge = Math.hypot(gxv, gyv);
        if (edge < 0.08) continue;
        boundary.push({ u: (gx + 0.5) / GRID, v: (gy + 0.5) / GRID, nx: -gxv / edge, ny: -gyv / edge });
      }
    }

    if (boundary.length > 0) {
      const targetLoose = Math.round(maxParticles * 0.08);
      for (let i = 0; i < targetLoose; i++) {
        // Head / hair gets a denser rim than the lower body.
        let cell = boundary[Math.floor(rng() * boundary.length)];
        if (cell.v > 0.62 && rng() < 0.3) cell = boundary[Math.floor(rng() * boundary.length)];

        const ang = (rng() - 0.5) * 2.0;
        const ca = Math.cos(ang);
        const sa = Math.sin(ang);
        const dx = cell.nx * ca - cell.ny * sa;
        const dy = cell.nx * sa + cell.ny * ca;
        const dist = 0.002 + Math.pow(rng(), 2.0) * 0.085;

        loose.push({
          u: cell.u + dx * dist * 0.45 + (rng() - 0.5) * 0.014,
          v: cell.v + dy * dist * 0.45 + (rng() - 0.5) * 0.014,
          z: (rng() - 0.5) * 0.34 + 0.03,
          ox: dx * dist * (0.5 + rng() * 0.9),
          oy: dy * dist * (0.5 + rng() * 0.9),
          orbR: 0.004 + rng() * 0.02,
          orbSpeed: (rng() < 0.5 ? -1 : 1) * (0.12 + rng() * 0.45),
          orbPhase: rng() * TAU,
          sprite: 4 + Math.floor(rng() * 7),
          size: 0.5 + Math.pow(rng(), 1.6) * 1.9,
          alpha: 0.22 + rng() * 0.53,
          twinkleSpeed: 1.1 + rng() * 3,
          delay: 0.65 + rng() * 1.7,
        });
      }
    }
  }

  // Ambient stardust cloud orbiting the figure.
  const dustCount = Math.round(maxParticles * 0.055);
  for (let i = 0; i < dustCount; i++) {
    const ang = rng() * TAU;
    const rad = Math.pow(rng(), 0.55) * 1.12;
    const dx = Math.max(-0.78, Math.cos(ang) * rad * 0.62);
    const dy = Math.sin(ang) * rad * 0.74 + 0.06;
    const bokeh = rng() < 0.07;
    dust.push({
      x: dx,
      y: dy,
      z: (rng() - 0.5) * 0.5,
      orbit: (rng() - 0.5) * 0.09 + 0.02,
      bob: 0.004 + rng() * 0.012,
      bobSpeed: 0.25 + rng() * 0.6,
      sprite: 3 + Math.floor(rng() * 8),
      size: bokeh ? 2.6 + rng() * 3 : 0.45 + Math.pow(rng(), 1.6) * 1.7,
      alpha: bokeh ? 0.07 + rng() * 0.1 : 0.16 + rng() * 0.5,
      twinkleSpeed: 0.8 + rng() * 2.4,
      phase: rng() * TAU,
      delay: 0.35 + rng() * 1.6,
    });
  }

  // Orbit rings wrapping around the figure in 3D (negative z = behind, positive = in front).
  const rings: Ring[] = [
    { ox: 0.07, oy: 0.31, R: 0.5, roll: -0.34, tilt: 1.15, width: 1.9, alpha: 0.85, sprite: 7, beadSpeed: 0.24, beadPhase: 1.1, wobble: 0.03, wobbleSpeed: 0.17 },
    { ox: 0.02, oy: 0.05, R: 0.56, roll: 0.42, tilt: 1.25, width: 1.25, alpha: 0.42, sprite: 6, beadSpeed: -0.17, beadPhase: 5.0, wobble: -0.03, wobbleSpeed: 0.13 },
    { ox: 0.06, oy: 0.2, R: 0.4, roll: -0.18, tilt: 1.05, width: 1.0, alpha: 0.26, sprite: 5, beadSpeed: 0.32, beadPhase: 0.6, wobble: 0.02, wobbleSpeed: 0.21 },
  ];

  // Small floating crystal shards for extra depth.
  const shards: Shard[] = [
    { x: 0.31, y: -0.34, z: 0.1, size: 11, phase: 0.4, speed: 0.35, tilt: 0.6 },
    { x: -0.34, y: -0.3, z: -0.12, size: 7, phase: 2.1, speed: -0.28, tilt: 1.1 },
    { x: 0.33, y: 0.06, z: 0.18, size: 8, phase: 4.2, speed: 0.22, tilt: 0.2 },
    { x: 0.2, y: 0.46, z: 0.2, size: 13, phase: 1.3, speed: 0.3, tilt: 0.8 },
  ];

  let settleTime = 0;
  for (const p of core) settleTime = Math.max(settleTime, p.delay + p.dur);

  return { core, glints, loose, dust, rings, shards, settleTime };
}

/* -------------------------------------------------------------------------- */
/*  Engine                                                                    */
/* -------------------------------------------------------------------------- */

type EngineOptions = {
  canvas: HTMLCanvasElement;
  container: HTMLDivElement;
  ctx: CanvasRenderingContext2D;
  image: HTMLImageElement;
  maxParticles: number;
  /** Called once the engine has booted and painted its first frame. */
  onReady: () => void;
  /** Called once the scattered particles have finished assembling the figure. */
  onAssembled: () => void;
};

function createEngine({ canvas, container, ctx, image, maxParticles, onReady, onAssembled }: EngineOptions): () => void {
  const rng = mulberry32(0x5eed2026);
  const imageAspect = image.naturalWidth > 0 && image.naturalHeight > 0 ? image.naturalWidth / image.naturalHeight : 1;
  const population = buildPopulation(image, maxParticles, rng);
  const { core, glints, loose, dust, rings, shards, settleTime } = population;

  const coreSprites = PALETTE.map(makeCoreSprite);
  const glowSprites = PALETTE.map(makeGlowSprite);
  const aura = makeAuraSprite();

  /* ------------------------------ sizing ------------------------------ */
  let width = 0;
  let height = 0;
  let dpr = 1;
  let renderScale = 1;
  let S = 1000;
  let cx = 0;
  let pivotY = 0;

  const applySize = () => {
    const rect = container.getBoundingClientRect();
    const nextW = Math.max(1, Math.round(rect.width));
    const nextH = Math.max(1, Math.round(rect.height));
    const nextDpr = Math.min(window.devicePixelRatio || 1, 1.6) * renderScale;
    if (nextW === width && nextH === height && Math.abs(nextDpr - dpr) < 0.001) return;

    width = nextW;
    height = nextH;
    dpr = nextDpr;
    canvas.width = Math.max(1, Math.round(width * dpr));
    canvas.height = Math.max(1, Math.round(height * dpr));

    // Right/bottom-anchored hero frame (shared with the static fallback): the
    // shoulders bleed off the hero's right edge and the torso bleeds off the
    // bottom edge while the head stays fully inside the frame.
    const layout = computePortraitLayout(width, height, imageAspect);
    S = layout.S;
    cx = layout.cx;
    pivotY = layout.pivotY;
  };

  const resizeObserver = new ResizeObserver(applySize);
  resizeObserver.observe(container);
  applySize();

  /* --------------------------- pointer + visibility --------------------------- */
  let pointerTargetX = 0;
  let pointerTargetY = 0;
  let pointerX = 0;
  let pointerY = 0;

  const onPointerMove = (event: PointerEvent) => {
    if (event.pointerType && event.pointerType !== "mouse") return;
    pointerTargetX = Math.max(-1, Math.min(1, (event.clientX / window.innerWidth) * 2 - 1));
    pointerTargetY = Math.max(-1, Math.min(1, (event.clientY / window.innerHeight) * 2 - 1));
  };
  const onPointerLeave = () => {
    pointerTargetX = 0;
    pointerTargetY = 0;
  };
  window.addEventListener("pointermove", onPointerMove, { passive: true });
  document.documentElement.addEventListener("pointerleave", onPointerLeave);

  let visible = true;
  const intersectionObserver = new IntersectionObserver(
    (entries) => {
      visible = entries[0]?.isIntersecting ?? true;
    },
    { threshold: 0.01 },
  );
  intersectionObserver.observe(container);

  /* ------------------------------ ring buffers ------------------------------ */
  const RING_STEPS = 150;
  const ringPts = rings.map(() => new Float32Array((RING_STEPS + 1) * 3));
  const beadStates = new Float32Array(rings.length * 4);

  const trailBuffers = PALETTE.map(() => new Float32Array(core.length * 4));
  const trailCounts = new Int32Array(PALETTE.length);

  let raf = 0;
  let start = 0;
  let last = 0;
  let assembledAnnounced = false;

  // Invisible wind blowing left -> right across the portrait. Travelling waves
  // (phase moves toward +x) make the particle cloud lean right and undulate.
  const windGust = (elapsed: number, ly: number, phase: number) =>
    0.62 + 0.38 * Math.sin(elapsed * 0.8 + ly * 1.5 + phase * 0.12);
  const windTravel = (elapsed: number, lx: number, ly: number) =>
    lx * 8.0 - elapsed * 2.1 + ly * 2.4;
  const windRipple = (elapsed: number, lx: number, ly: number, phase: number) =>
    Math.sin(lx * 18.0 - elapsed * 3.8 + ly * 6.5 + phase);

  // Adaptive quality: if the device struggles after the intro, drop resolution once.
  let smoothDt = 0;
  let slowFrames = 0;
  let degraded = false;

  const draw = (now: number) => {
    if (!start) start = now;
    const elapsed = (now - start) / 1000;
    const dt = Math.min(0.05, last ? (now - last) / 1000 : 0.016);
    last = now;

    if (width === 0 || height === 0) return;

    // Once the last in-flight particle lands, reveal the real portrait beneath
    // the particle sculpture.
    if (!assembledAnnounced && elapsed >= settleTime + 0.15) {
      assembledAnnounced = true;
      onAssembled();
    }

    // Smoothed pointer parallax.
    const pEase = 1 - Math.exp(-dt * 3.2);
    pointerX += (pointerTargetX - pointerX) * pEase;
    pointerY += (pointerTargetY - pointerY) * pEase;

    // Camera sway + pointer driven 3D rotation.
    const yaw = pointerX * 0.085 + Math.sin(elapsed * 0.21) * 0.022;
    const pitch = pointerY * 0.05 + Math.cos(elapsed * 0.17) * 0.01;
    const cosY = Math.cos(yaw);
    const sinY = Math.sin(yaw);
    const cosP = Math.cos(pitch);
    const sinP = Math.sin(pitch);
    const focal = 2.35;

    const scalePx = S / 1000;
    const trailsOn = elapsed < settleTime + 0.1;
    const ringAppear = smoothstep(0.2, 1.6, elapsed);

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, width, height);
    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = "source-over";

    /* ------------------------------ aura ------------------------------ */
    ctx.globalCompositeOperation = "lighter";
    ctx.globalAlpha = 0.72 * smoothstep(0, 1.1, elapsed);
    ctx.drawImage(aura, cx - 0.78 * S, pivotY + 0.08 * S - 0.78 * S, 1.56 * S, 1.56 * S);
    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = "source-over";

    /* ------------------------- ring projection ------------------------- */
    for (let r = 0; r < rings.length; r++) {
      const ring = rings[r];
      const buf = ringPts[r];
      const roll = ring.roll + Math.sin(elapsed * ring.wobbleSpeed + r * 1.7) * ring.wobble;
      const cr = Math.cos(roll);
      const sr = Math.sin(roll);
      const ct = Math.cos(ring.tilt);
      const st = Math.sin(ring.tilt);
      const e1x = cr;
      const e1y = sr;
      const e2x = -sr * ct;
      const e2y = cr * ct;
      const e2z = st;

      for (let k = 0; k <= RING_STEPS; k++) {
        const a = (k / RING_STEPS) * TAU;
        const c = Math.cos(a);
        const s = Math.sin(a);
        const lx = ring.ox + ring.R * (c * e1x + s * e2x);
        const ly = ring.oy + ring.R * (c * e1y + s * e2y);
        const lz = ring.R * s * e2z;
        const x1 = lx * cosY + lz * sinY;
        const z1 = -lx * sinY + lz * cosY;
        const y2 = ly * cosP + z1 * sinP;
        const z2 = z1 * cosP - ly * sinP;
        const sc = focal / (focal - z2);
        const o = k * 3;
        buf[o] = cx + x1 * sc * S;
        buf[o + 1] = pivotY + y2 * sc * S;
        buf[o + 2] = z2;
      }

      // Orbiting bead on the ring.
      const ba = elapsed * ring.beadSpeed + ring.beadPhase;
      const bc = Math.cos(ba);
      const bs = Math.sin(ba);
      const blx = ring.ox + ring.R * (bc * e1x + bs * e2x);
      const bly = ring.oy + ring.R * (bc * e1y + bs * e2y);
      const blz = ring.R * bs * e2z;
      const bx1 = blx * cosY + blz * sinY;
      const bz1 = -blx * sinY + blz * cosY;
      const by2 = bly * cosP + bz1 * sinP;
      const bz2 = bz1 * cosP - bly * sinP;
      const bsc = focal / (focal - bz2);
      beadStates[r * 4] = cx + bx1 * bsc * S;
      beadStates[r * 4 + 1] = pivotY + by2 * bsc * S;
      beadStates[r * 4 + 2] = bz2;
      beadStates[r * 4 + 3] = bsc;
    }

    const drawRings = (front: boolean) => {
      if (ringAppear <= 0) return;
      ctx.globalCompositeOperation = "lighter";
      ctx.lineCap = "round";
      ctx.lineJoin = "round";

      for (let r = 0; r < rings.length; r++) {
        const ring = rings[r];
        const buf = ringPts[r];
        const [cr, cg, cb] = PALETTE[ring.sprite];

        for (let pass = 0; pass < 2; pass++) {
          const glow = pass === 0;
          ctx.beginPath();
          let pen = false;
          let any = false;
          for (let k = 0; k < RING_STEPS; k++) {
            const o = k * 3;
            const p = o + 3;
            const isFront = buf[o + 2] + buf[p + 2] >= 0;
            if (isFront !== front) {
              pen = false;
              continue;
            }
            if (!pen) {
              ctx.moveTo(buf[o], buf[o + 1]);
              pen = true;
            }
            ctx.lineTo(buf[p], buf[p + 1]);
            any = true;
          }
          if (!any) continue;
          ctx.strokeStyle = `rgba(${cr}, ${cg}, ${cb}, ${(glow ? ring.alpha * 0.13 : ring.alpha * 0.9) * ringAppear})`;
          ctx.lineWidth = glow ? ring.width * 6.5 : ring.width;
          ctx.stroke();
        }

        // Bead halo + core.
        const bz2 = beadStates[r * 4 + 2];
        if ((bz2 >= 0) === front) {
          const bx = beadStates[r * 4];
          const by = beadStates[r * 4 + 1];
          const bsc = beadStates[r * 4 + 3];
          const bs = 14 * scalePx * bsc;
          ctx.globalAlpha = 0.75 * ringAppear;
          ctx.drawImage(glowSprites[Math.min(PALETTE.length - 1, ring.sprite + 2)], bx - bs, by - bs, bs * 2, bs * 2);
          ctx.globalAlpha = 0.95 * ringAppear;
          const cs = 2.4 * scalePx * bsc;
          ctx.drawImage(coreSprites[PALETTE.length - 1], bx - cs, by - cs, cs * 2, cs * 2);
          ctx.globalAlpha = 1;
        }
      }
      ctx.globalCompositeOperation = "source-over";
    };

    /* --------------------------- rings: back half --------------------------- */
    drawRings(false);

    /* ------------------------------ core portrait ------------------------------ */
    if (trailsOn) trailCounts.fill(0);

    ctx.globalCompositeOperation = "source-over";
    for (let i = 0; i < core.length; i++) {
      const p = core[i];
      const jt = elapsed * p.speed + p.phase;
      let lx = (p.u - 0.5 + Math.sin(jt) * p.amp * 0.0011) * imageAspect;
      let ly = p.v - 0.31 + Math.cos(jt * 0.87 + p.phase * 1.3) * p.amp * 0.0011;
      let lz = p.z;

      if (p.loose > 0) {
        lx += Math.sin(elapsed * 0.5 + p.phase) * p.loose * 0.014;
        ly += Math.cos(elapsed * 0.43 + p.phase) * p.loose * 0.009;
        lz += Math.sin(elapsed * 0.6 + p.phase) * p.loose * 0.03;
      }

      // Wind: lean right with the gust and ride the left-to-right wave.
      {
        const travel = windTravel(elapsed, lx, ly);
        const ripple = windRipple(elapsed, lx, ly, p.phase);
        const gust = windGust(elapsed, ly, p.phase) * 0.42;
        lx += (0.011 + 0.007 * Math.sin(travel) + 0.003 * ripple) * gust;
        ly += (0.0045 * Math.cos(travel) + 0.0016 * ripple) * gust;
      }

      const x1 = lx * cosY + lz * sinY;
      const z1 = -lx * sinY + lz * cosY;
      const y2 = ly * cosP + z1 * sinP;
      const z2 = z1 * cosP - ly * sinP;
      const sc = focal / (focal - z2);
      const tx = cx + x1 * sc * S;
      const ty = pivotY + y2 * sc * S;

      let drawX = tx;
      let drawY = ty;
      let alpha = p.alpha;
      let inFlight = false;

      if (p.twinkle > 0) {
        const tw = Math.sin(elapsed * p.twinkleSpeed + p.phase);
        alpha *= 1 - p.twinkle * 0.5 * (0.5 - 0.5 * tw);
      }

      if (elapsed < p.delay + p.dur) {
        const startScreenX = tx + p.startX * S;
        const startScreenY = ty + p.startY * S;
        if (elapsed < p.delay) {
          const hover = 0.004 * S;
          drawX = startScreenX + Math.sin(elapsed * 1.1 + p.phase) * hover;
          drawY = startScreenY + Math.cos(elapsed * 0.9 + p.phase) * hover;
          alpha *= 0.42 * Math.min(1, elapsed / 0.35);
        } else {
          const tt = (elapsed - p.delay) / p.dur;
          const e = 1 - Math.pow(1 - tt, 4);
          const dxs = tx - startScreenX;
          const dys = ty - startScreenY;
          const len = Math.hypot(dxs, dys) || 1;
          const arc = Math.sin(Math.PI * tt) * p.swirl * S;
          drawX = startScreenX + dxs * e + (-dys / len) * arc;
          drawY = startScreenY + dys * e + (dxs / len) * arc;
          alpha *= Math.min(1, tt * 6);
          inFlight = true;
        }
      }

      if (alpha <= 0.004) {
        p.prevX = 0;
        p.prevY = 0;
        continue;
      }

      if (trailsOn && inFlight) {
        if (p.prevX !== 0 || p.prevY !== 0) {
          const buf = trailBuffers[p.sprite];
          const c = trailCounts[p.sprite]++;
          if (c * 4 + 3 < buf.length) {
            buf[c * 4] = p.prevX;
            buf[c * 4 + 1] = p.prevY;
            buf[c * 4 + 2] = drawX;
            buf[c * 4 + 3] = drawY;
          }
        }
      }
      p.prevX = drawX;
      p.prevY = drawY;

      const s = Math.max(0.35, p.size * scalePx * sc);
      ctx.globalAlpha = alpha > 0.98 ? 0.98 : alpha;
      ctx.drawImage(coreSprites[p.sprite], drawX - s, drawY - s, s * 2, s * 2);
    }
    ctx.globalAlpha = 1;

    /* --------------------------- rings: front half --------------------------- */
    drawRings(true);

    /* ------------------------------ additive layer ------------------------------ */
    ctx.globalCompositeOperation = "lighter";

    // Sparkles (glints)
    for (let i = 0; i < glints.length; i++) {
      const g = glints[i];
      const appear = clamp01((elapsed - g.delay) / 0.7);
      if (appear <= 0) continue;

      const jt = elapsed * g.speed + g.phase;
      let lx = (g.u - 0.5 + Math.sin(jt) * g.amp * 0.0012) * imageAspect;
      let ly = g.v - 0.31 + Math.cos(jt * 0.9 + g.phase) * g.amp * 0.0012;
      const lz = g.z;
      {
        const travel = windTravel(elapsed, lx, ly);
        const ripple = windRipple(elapsed, lx, ly, g.phase);
        const gust = windGust(elapsed, ly, g.phase) * 0.5;
        lx += (0.011 + 0.007 * Math.sin(travel) + 0.003 * ripple) * gust;
        ly += (0.0045 * Math.cos(travel) + 0.0016 * ripple) * gust;
      }
      const x1 = lx * cosY + lz * sinY;
      const z1 = -lx * sinY + lz * cosY;
      const y2 = ly * cosP + z1 * sinP;
      const z2 = z1 * cosP - ly * sinP;
      const sc = focal / (focal - z2);
      const sx = cx + x1 * sc * S;
      const sy = pivotY + y2 * sc * S;

      const tw = 0.55 + 0.45 * Math.sin(elapsed * g.twinkleSpeed + g.phase);
      const a = g.alpha * appear * tw;
      if (a <= 0.01) continue;
      const s = Math.max(0.6, g.size * scalePx * sc * 1.35);
      ctx.globalAlpha = Math.min(1, a);
      ctx.drawImage(glowSprites[g.sprite], sx - s, sy - s, s * 2, s * 2);
    }

    // Loose halo particles
    for (let i = 0; i < loose.length; i++) {
      const l = loose[i];
      const appear = clamp01((elapsed - l.delay) / 0.8);
      if (appear <= 0) continue;

      const orb = elapsed * l.orbSpeed + l.orbPhase;
      let lx = (l.u - 0.5 + l.ox + Math.cos(orb) * l.orbR) * imageAspect;
      let ly = l.v - 0.31 + l.oy + Math.sin(orb * 0.9) * l.orbR * 0.8;
      const lz = l.z + Math.sin(orb * 0.7) * 0.03;
      {
        const travel = windTravel(elapsed, lx, ly);
        const ripple = windRipple(elapsed, lx, ly, l.orbPhase);
        const gust = windGust(elapsed, ly, l.orbPhase) * 1.5;
        lx += (0.017 + 0.012 * Math.sin(travel) + 0.004 * ripple) * gust;
        ly += (0.0065 * Math.cos(travel) + 0.0022 * ripple) * gust;
      }
      const x1 = lx * cosY + lz * sinY;
      const z1 = -lx * sinY + lz * cosY;
      const y2 = ly * cosP + z1 * sinP;
      const z2 = z1 * cosP - ly * sinP;
      const sc = focal / (focal - z2);
      const sx = cx + x1 * sc * S;
      const sy = pivotY + y2 * sc * S;

      const tw = 0.55 + 0.45 * Math.sin(elapsed * l.twinkleSpeed + l.orbPhase);
      const a = l.alpha * appear * tw;
      if (a <= 0.01) continue;
      const s = Math.max(0.6, l.size * scalePx * sc * 1.5);
      ctx.globalAlpha = Math.min(1, a);
      ctx.drawImage(glowSprites[l.sprite], sx - s, sy - s, s * 2, s * 2);
    }

    // Ambient stardust
    for (let i = 0; i < dust.length; i++) {
      const d = dust[i];
      const appear = clamp01((elapsed - d.delay) / 0.9);
      if (appear <= 0) continue;

      const rot = elapsed * d.orbit;
      const cr = Math.cos(rot);
      const sr = Math.sin(rot);
      let lx = d.x * cr + d.z * sr;
      const lz0 = -d.x * sr + d.z * cr;
      let ly = d.y + Math.sin(elapsed * d.bobSpeed + d.phase) * d.bob;
      {
        const travel = windTravel(elapsed, lx, ly);
        const ripple = windRipple(elapsed, lx, ly, d.phase);
        const gust = windGust(elapsed, ly, d.phase) * 1.55;
        lx += (0.017 + 0.012 * Math.sin(travel) + 0.004 * ripple) * gust;
        ly += (0.0065 * Math.cos(travel) + 0.0022 * ripple) * gust;
      }

      const x1 = lx * cosY + lz0 * sinY;
      const z1 = -lx * sinY + lz0 * cosY;
      const y2 = ly * cosP + z1 * sinP;
      const z2 = z1 * cosP - ly * sinP;
      const sc = focal / (focal - z2);
      const sx = cx + x1 * sc * S;
      const sy = pivotY + y2 * sc * S;
      if (sx < -40 || sx > width + 40 || sy < -40 || sy > height + 40) continue;

      const tw = 0.55 + 0.45 * Math.sin(elapsed * d.twinkleSpeed + d.phase);
      const a = d.alpha * appear * tw;
      if (a <= 0.008) continue;
      const s = Math.max(0.6, d.size * scalePx * sc * 1.6);
      ctx.globalAlpha = Math.min(1, a);
      ctx.drawImage(glowSprites[d.sprite], sx - s, sy - s, s * 2, s * 2);
    }

    // Floating crystal shards
    for (let i = 0; i < shards.length; i++) {
      const sh = shards[i];
      const appear = smoothstep(0.5, 2.0, elapsed);
      if (appear <= 0) continue;

      const lx = sh.x + Math.sin(elapsed * 0.17 + sh.phase) * 0.012;
      const ly = sh.y + Math.cos(elapsed * 0.21 + sh.phase * 1.3) * 0.016;
      const lz = sh.z;
      const x1 = lx * cosY + lz * sinY;
      const z1 = -lx * sinY + lz * cosY;
      const y2 = ly * cosP + z1 * sinP;
      const z2 = z1 * cosP - ly * sinP;
      const sc = focal / (focal - z2);
      const sx = cx + x1 * sc * S;
      const sy = pivotY + y2 * sc * S;
      const half = sh.size * scalePx * sc;

      ctx.save();
      ctx.translate(sx, sy);
      ctx.rotate(elapsed * sh.speed + sh.phase);
      ctx.scale(1, 0.72 + 0.28 * Math.sin(elapsed * 0.8 + sh.phase));
      const glowSize = half * 2.6;
      ctx.globalAlpha = 0.34 * appear;
      ctx.drawImage(glowSprites[6], -glowSize, -glowSize, glowSize * 2, glowSize * 2);
      ctx.beginPath();
      ctx.moveTo(0, -half);
      ctx.lineTo(half * 0.56, 0);
      ctx.lineTo(0, half);
      ctx.lineTo(-half * 0.56, 0);
      ctx.closePath();
      ctx.globalAlpha = 0.62 * appear;
      ctx.fillStyle = "rgba(46, 112, 240, 0.55)";
      ctx.fill();
      ctx.globalAlpha = 0.8 * appear;
      ctx.strokeStyle = "rgba(147, 197, 253, 0.75)";
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.restore();
    }

    // Motion streaks while particles are in flight
    if (trailsOn) {
      ctx.lineCap = "round";
      for (let c = 0; c < trailBuffers.length; c++) {
        const count = trailCounts[c];
        if (count === 0) continue;
        const buffer = trailBuffers[c];
        const [r, g, b] = PALETTE[c];
        ctx.beginPath();
        for (let k = 0; k < count; k++) {
          const o = k * 4;
          const x0 = buffer[o];
          const y0 = buffer[o + 1];
          const x1 = buffer[o + 2];
          const y1 = buffer[o + 3];
          if (Math.abs(x1 - x0) + Math.abs(y1 - y0) < 0.6) continue;
          ctx.moveTo(x0, y0);
          ctx.lineTo(x1, y1);
        }
        ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, 0.3)`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }
    }

    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = "source-over";

    /* --------------------------- adaptive quality --------------------------- */
    if (elapsed > 4.5 && !degraded) {
      smoothDt = smoothDt ? smoothDt * 0.95 + dt * 0.05 : dt;
      if (smoothDt > 0.034) {
        slowFrames++;
        if (slowFrames > 110) {
          degraded = true;
          renderScale = 0.72;
          width = 0;
          applySize();
        }
      } else if (slowFrames > 0) {
        slowFrames--;
      }
    }
  };

  const loop = (now: number) => {
    raf = window.requestAnimationFrame(loop);
    if (!visible || document.hidden) {
      last = now;
      return;
    }
    draw(now);
  };

  onReady();
  raf = window.requestAnimationFrame(loop);

  return () => {
    window.cancelAnimationFrame(raf);
    resizeObserver.disconnect();
    intersectionObserver.disconnect();
    window.removeEventListener("pointermove", onPointerMove);
    document.documentElement.removeEventListener("pointerleave", onPointerLeave);
  };
}

/* -------------------------------------------------------------------------- */
/*  Component                                                                 */
/* -------------------------------------------------------------------------- */

export default function ParticleHero({ src, alt, maxParticles = 28000, mode = "image", onActiveChange, className }: ParticleHeroProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const onActiveChangeRef = useRef(onActiveChange);
  const [active, setActive] = useState(false);
  const [assembled, setAssembled] = useState(false);
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    onActiveChangeRef.current = onActiveChange;
  }, [onActiveChange]);

  // Fallback: reveal the real portrait after the assembly window even if the
  // engine callback was missed (e.g. during hot reload / effect timing).
  useEffect(() => {
    if (!active || assembled) return;
    const t = window.setTimeout(() => setAssembled(true), 3200);
    return () => window.clearTimeout(t);
  }, [active, assembled]);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const root = document.documentElement;

    const showStatic = () => {
      root.classList.remove(PORTRAIT_INTRO_CLASS);
      setActive(false);
      setAssembled(false);
      setFallback(true);
      onActiveChangeRef.current?.(false);
    };

    // Full-bleed particle sculpture runs on desktop, when motion is allowed and
    // a 2D canvas is available. Everything else uses the static blue portrait.
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || !window.matchMedia(DESKTOP_QUERY).matches) {
      showStatic();
      return;
    }

    let ctx: CanvasRenderingContext2D | null = null;
    try {
      ctx = canvas.getContext("2d", { alpha: true });
    } catch {
      ctx = null;
    }
    if (!ctx) {
      showStatic();
      return;
    }

    let disposed = false;
    let started = false;
    let teardown: (() => void) | null = null;
    const context = ctx;

    const image = new window.Image();
    image.decoding = "async";

    // Safety net: if the portrait can't be sampled, reveal the static version.
    const failSafe = window.setTimeout(() => {
      if (!started && !disposed) showStatic();
    }, 4000);

    const boot = () => {
      if (disposed || started || !context) return;
      if (!image.naturalWidth) {
        showStatic();
        return;
      }
      started = true;
      window.clearTimeout(failSafe);

      // Budget scales with the rendered stage so smaller desktops stay smooth.
      const width = container.getBoundingClientRect().width;
      const budget = Math.round(maxParticles * (width >= 1400 ? 1 : width >= 1180 ? 0.9 : 0.8));

      teardown = createEngine({
        canvas,
        container,
        ctx: context,
        image,
        maxParticles: budget,
        onReady: () => {
          if (disposed) return;
          // Keep PORTRAIT_INTRO_CLASS on <html> while particles assemble: the
          // real portrait stays hidden until the scattered particles collect.
          setFallback(false);
          setActive(true);
          onActiveChangeRef.current?.(true);
        },
        onAssembled: () => {
          if (disposed) return;
          setAssembled(true);
        },
      });
    };

    const startWhenReady = () => {
      if (disposed || started) return;
      if (image.complete && image.naturalWidth > 0) boot();
    };
    image.addEventListener("load", startWhenReady);
    image.addEventListener("error", () => {
      if (!disposed && !started) showStatic();
    });
    image.src = src;
    if (image.complete) startWhenReady();

    // decode() warms the pixels for the sampler; whether it resolves or rejects
    // (cached/svg/unsupported decode hints), the load listener above still boots.
    image.decode().then(startWhenReady).catch(startWhenReady);

    return () => {
      disposed = true;
      window.clearTimeout(failSafe);
      teardown?.();
      // If the engine was interrupted, never leave the frame empty.
      showStatic();
    };
  }, [src, maxParticles]);

  return (
    <div ref={containerRef} data-hero-portrait className={clsx("pointer-events-none absolute inset-0 z-[1] hidden lg:block", className)}>
      {/* Particle sculpture sits underneath the real portrait, so after the
          particles assemble into the figure the image covers them and only the
          particles around the silhouette stay visible. */}
      <canvas
        ref={canvasRef}
        role={active ? "img" : undefined}
        aria-label={active ? alt : undefined}
        aria-hidden={active ? undefined : true}
        className={clsx(
          "absolute inset-0 z-0 h-full w-full transition-opacity duration-700 ease-out",
          active ? "opacity-100" : "opacity-0",
        )}
      />
      {/* Real portrait: hidden while particles scatter/assemble, then fades in
          on top of the particle figure. Same right/bottom-anchored frame as the
          particle layout (values mirror PORTRAIT_LAYOUT in portrait-layout.ts):
          height = 136% of hero, bottom = -(0.02 + 0.15) × 136%, shifted right
          by (-0.04 + 0.05) × its own width. */}
      <Image
        data-portrait-static
        data-revealed={assembled && mode === "image" ? "true" : undefined}
        src={src}
        alt={active ? "" : alt}
        aria-hidden={active || undefined}
        width={1728}
        height={2304}
        priority
        sizes="(min-width: 1024px) 80vw"
        className="pointer-events-none absolute right-0 bottom-[-23.12%] h-[136%] w-auto max-w-none translate-x-[1%] object-contain object-right select-none drop-shadow-[0_0_60px_rgba(37,99,235,0.3)]"
        style={{
          opacity: active ? (mode === "image" && assembled ? 1 : 0) : fallback ? 1 : undefined,
          transition: "opacity 900ms ease-out",
        }}
      />
    </div>
  );
}
