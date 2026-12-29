import * as THREE from "three";

/**
 * Tiny shared store between the DOM (scroll / pointer listeners) and the
 * WebGL scene. Plain mutable objects avoid React re-renders at 60fps.
 */
export const scrollState = {
  /** 0 at the top of the page, 1 at the bottom. */
  progress: 0,
};

export const pointerState = {
  x: 0,
  y: 0,
};

/** Accent colours the wireframe structures drift through while scrolling. */
const ACCENT_HEX = [
  "#60a5fa",
  "#38bdf8",
  "#93c5fd",
  "#7dd3fc",
  "#60a5fa",
  "#a5b4fc",
  "#38bdf8",
  "#7dd3fc",
];

/** Secondary, cooler tone paired with each accent. */
const ACCENT_HEX_B = [
  "#1d4ed8",
  "#0ea5e9",
  "#2563eb",
  "#0284c7",
  "#1e40af",
  "#4338ca",
  "#0ea5e9",
  "#2563eb",
];

const COLORS_A = ACCENT_HEX.map((hex) => new THREE.Color(hex));
const COLORS_B = ACCENT_HEX_B.map((hex) => new THREE.Color(hex));

function sample(colors: THREE.Color[], p: number, out: THREE.Color) {
  const clamped = Math.min(1, Math.max(0, p));
  const scaled = clamped * (colors.length - 1);
  const i = Math.min(colors.length - 2, Math.floor(scaled));
  const t = scaled - i;
  return out.copy(colors[i]).lerp(colors[i + 1], t);
}

/** Writes the primary accent for scroll progress `p` into `out`. */
export function sampleAccent(p: number, out: THREE.Color) {
  return sample(COLORS_A, p, out);
}

/** Writes the secondary accent for scroll progress `p` into `out`. */
export function sampleAccentB(p: number, out: THREE.Color) {
  return sample(COLORS_B, p, out);
}
