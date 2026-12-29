"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef, type RefObject } from "react";
import * as THREE from "three";
import type { HeroParticleQuality } from "./HeroParticles";

const TAU = Math.PI * 2;
const CAMERA_Z = 8;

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

/* -------------------------------------------------------------------------- */
/*  Shaders                                                                   */
/* -------------------------------------------------------------------------- */

const POINT_VERTEX = /* glsl */ `
  attribute float aPhase;
  attribute float aSize;
  attribute float aTint;
  attribute float aSpeed;
  attribute float aDrift;
  uniform float uTime;
  uniform float uDpr;
  uniform vec2 uPointer;
  varying float vTint;
  varying float vTwinkle;

  void main() {
    vec3 p = position;
    float t = uTime * aSpeed + aPhase;

    // Gentle shimmer so the ridge reads as living particles, not a static mesh.
    p.x += sin(t * 0.62 + position.y * 0.55) * aDrift;
    p.y += cos(t * 0.5 + position.x * 0.45) * aDrift * 0.8 + sin(uTime * 0.15 + aPhase) * aDrift * 0.6;
    p.z += sin(t * 0.38) * aDrift;

    // Subtle pointer parallax, stronger for particles closer to the camera.
    float depth = 0.06 + (p.z + 1.0) * 0.025;
    p.x += uPointer.x * depth;
    p.y -= uPointer.y * depth * 0.7;

    vTint = aTint;
    float twinkle = 0.62 + 0.38 * sin(uTime * (0.5 + aSpeed) + aPhase * 4.0);
    vTwinkle = twinkle;

    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;

    float perspective = 30.0 / max(2.0, -mv.z);
    float size = aSize * uDpr * perspective * (0.8 + 0.35 * twinkle);
    gl_PointSize = clamp(size, 2.0 * uDpr, 46.0 * uDpr);
  }
`;

const POINT_FRAGMENT = /* glsl */ `
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  uniform vec3 uColorC;
  uniform float uOpacity;
  varying float vTint;
  varying float vTwinkle;

  void main() {
    vec2 c = gl_PointCoord - vec2(0.5);
    float d = length(c);
    if (d > 0.5) discard;

    float glow = pow(smoothstep(0.5, 0.0, d), 1.7);
    float core = smoothstep(0.24, 0.0, d);
    vec3 col = mix(uColorA, uColorB, vTint);
    col = mix(col, uColorC, pow(vTint, 3.0) * 0.55);

    float intensity = 0.9 + 0.75 * glow + 0.55 * core;
    float alpha = min(1.0, (glow * 0.9 + core * 0.35) * vTwinkle * uOpacity);
    gl_FragColor = vec4(col * intensity, alpha);
  }
`;

/* -------------------------------------------------------------------------- */
/*  Mountain particle range                                                   */
/* -------------------------------------------------------------------------- */

type PointerRef = RefObject<THREE.Vector2>;

type Peak = { x: number; h: number; w: number };

type RidgeLayer = {
  seed: number;
  peaks: Peak[];
  /** Tallest peak as a fraction of the full hero height. */
  height: number;
  /** Camera-depth band for the layer (more negative = farther away). */
  z: [number, number];
  size: [number, number];
  speed: [number, number];
  drift: [number, number];
  opacity: number;
  colors: [string, string, string];
  share: number;
};

/**
 * Three ridges receding into the dark: a tall hazy range at the back, a mid
 * ridge, and a lower foreground ridge. Heights are fractions of the viewport
 * height so the range always stays "small" and hugs the end of the hero.
 */
const RIDGE_LAYERS: RidgeLayer[] = [
  {
    seed: 20260417,
    height: 0.19,
    z: [-2.6, -1.5],
    size: [0.55, 1.6],
    speed: [0.2, 0.7],
    drift: [0.018, 0.045],
    opacity: 0.78,
    colors: ["#b7d4ff", "#2563eb", "#60a5fa"],
    share: 0.4,
    peaks: [
      { x: -0.88, h: 0.55, w: 0.28 },
      { x: -0.62, h: 0.78, w: 0.22 },
      { x: -0.38, h: 0.52, w: 0.2 },
      { x: -0.12, h: 0.94, w: 0.26 },
      { x: 0.14, h: 0.58, w: 0.2 },
      { x: 0.38, h: 0.86, w: 0.24 },
      { x: 0.62, h: 0.56, w: 0.18 },
      { x: 0.84, h: 0.72, w: 0.24 },
      { x: 1.06, h: 0.48, w: 0.24 },
    ],
  },
  {
    seed: 20260523,
    height: 0.14,
    z: [-1.5, -0.6],
    size: [0.56, 1.65],
    speed: [0.25, 0.85],
    drift: [0.022, 0.055],
    opacity: 0.85,
    colors: ["#cfe4ff", "#3b82f6", "#7dd3fc"],
    share: 0.36,
    peaks: [
      { x: -1.02, h: 0.52, w: 0.26 },
      { x: -0.74, h: 0.68, w: 0.22 },
      { x: -0.5, h: 0.56, w: 0.2 },
      { x: -0.26, h: 0.76, w: 0.24 },
      { x: 0.02, h: 0.5, w: 0.18 },
      { x: 0.24, h: 0.7, w: 0.24 },
      { x: 0.5, h: 0.54, w: 0.2 },
      { x: 0.72, h: 0.66, w: 0.22 },
      { x: 0.98, h: 0.5, w: 0.22 },
    ],
  },
  {
    seed: 20260611,
    height: 0.095,
    z: [-0.6, 0.3],
    size: [0.6, 1.8],
    speed: [0.3, 1.0],
    drift: [0.025, 0.065],
    opacity: 0.9,
    colors: ["#eef6ff", "#4f8dff", "#a5e0ff"],
    share: 0.24,
    peaks: [
      { x: -0.9, h: 0.6, w: 0.3 },
      { x: -0.55, h: 0.74, w: 0.26 },
      { x: -0.2, h: 0.55, w: 0.22 },
      { x: 0.1, h: 0.72, w: 0.26 },
      { x: 0.42, h: 0.52, w: 0.22 },
      { x: 0.68, h: 0.64, w: 0.26 },
      { x: 0.95, h: 0.5, w: 0.24 },
    ],
  },
];

/** Ridge height (fraction of viewport height) for a normalised x in [-1, 1]. */
function ridgeHeight(u: number, layer: RidgeLayer) {
  let h = 0;
  for (const peak of layer.peaks) {
    const d = Math.abs(u - peak.x) / peak.w;
    if (d < 1) {
      const shape = Math.pow(1 - d, 1.35) * peak.h;
      if (shape > h) h = shape;
    }
  }
  // Crisp, slightly jagged crest line on top of the broad triangular peaks.
  const jag = 0.03 * Math.sin(u * 33 + layer.seed * 0.01) + 0.016 * Math.sin(u * 71 + 1.7);
  return Math.max(0, h + jag * Math.min(1, h * 5)) * layer.height;
}

function buildMountainGeometry(layer: RidgeLayer, count: number, viewWidth: number, viewHeight: number) {
  const rng = mulberry32(layer.seed);
  const positions = new Float32Array(count * 3);
  const phases = new Float32Array(count);
  const sizes = new Float32Array(count);
  const tints = new Float32Array(count);
  const speeds = new Float32Array(count);
  const drifts = new Float32Array(count);

  const halfW0 = viewWidth / 2;
  const halfH0 = viewHeight / 2;

  for (let i = 0; i < count; i++) {
    // Camera depth for this particle; screen-space extents scale with depth.
    const z = layer.z[0] + rng() * (layer.z[1] - layer.z[0]);
    const depthScale = (CAMERA_Z - z) / CAMERA_Z;
    const halfW = halfW0 * depthScale;
    const halfH = halfH0 * depthScale;

    // Full-bleed horizontal spread, wrapping just past both edges.
    const u = -1.07 + rng() * 2.14;
    const ridge = ridgeHeight(u, layer);

    const role = rng();
    let yFrac: number; // fraction of viewport height measured from the bottom
    let sizeScale: number;
    let tint: number;

    if (role < 0.48) {
      // Body of the range: denser toward the glowing crest, bleeding below the edge.
      yFrac = -0.01 + (ridge + 0.01) * (0.08 + 0.92 * Math.pow(rng(), 0.5));
      sizeScale = 0.68 + rng() * 0.32;
      tint = rng();
    } else if (role < 0.9) {
      // Bright crest particles tracing the silhouette.
      yFrac = ridge * (0.94 + rng() * 0.08) + (rng() - 0.5) * 0.003;
      sizeScale = 1.05 + rng() * 0.5;
      tint = Math.pow(rng(), 2.2) * 0.38;
    } else {
      // Faint drifting mist just above the peaks.
      yFrac = ridge + 0.005 + rng() * 0.03;
      sizeScale = 0.5 + rng() * 0.35;
      tint = 0.2 + rng() * 0.6;
    }

    positions[i * 3] = u * halfW;
    positions[i * 3 + 1] = -halfH + yFrac * 2 * halfH;
    positions[i * 3 + 2] = z;

    phases[i] = rng() * TAU;
    const r = rng();
    sizes[i] = (layer.size[0] + r * r * (layer.size[1] - layer.size[0])) * sizeScale;
    tints[i] = tint;
    speeds[i] = layer.speed[0] + rng() * (layer.speed[1] - layer.speed[0]);
    drifts[i] = layer.drift[0] + rng() * (layer.drift[1] - layer.drift[0]);
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute("aPhase", new THREE.BufferAttribute(phases, 1));
  geometry.setAttribute("aSize", new THREE.BufferAttribute(sizes, 1));
  geometry.setAttribute("aTint", new THREE.BufferAttribute(tints, 1));
  geometry.setAttribute("aSpeed", new THREE.BufferAttribute(speeds, 1));
  geometry.setAttribute("aDrift", new THREE.BufferAttribute(drifts, 1));
  return geometry;
}

function MountainField({
  layer,
  count,
  pointer,
}: {
  layer: RidgeLayer;
  count: number;
  pointer: PointerRef;
}) {
  const materialRef = useRef<THREE.ShaderMaterial>(null);
  const width = useThree((state) => state.viewport.width);
  const height = useThree((state) => state.viewport.height);

  const geometry = useMemo(
    () => buildMountainGeometry(layer, count, width, height),
    [layer, count, width, height],
  );

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uDpr: { value: 1 },
      uPointer: { value: new THREE.Vector2() },
      uOpacity: { value: layer.opacity },
      uColorA: { value: new THREE.Color(layer.colors[0]) },
      uColorB: { value: new THREE.Color(layer.colors[1]) },
      uColorC: { value: new THREE.Color(layer.colors[2]) },
    }),
    [layer],
  );

  useEffect(() => () => geometry.dispose(), [geometry]);

  useFrame((state) => {
    const material = materialRef.current;
    if (!material) return;
    material.uniforms.uTime.value = state.clock.elapsedTime;
    material.uniforms.uDpr.value = state.viewport.dpr;
    const p = pointer.current;
    if (p) material.uniforms.uPointer.value.set(p.x, p.y);
  });

  return (
    <points geometry={geometry} frustumCulled={false}>
      <shaderMaterial
        ref={materialRef}
        transparent
        depthWrite={false}
        depthTest={false}
        blending={THREE.AdditiveBlending}
        uniforms={uniforms}
        vertexShader={POINT_VERTEX}
        fragmentShader={POINT_FRAGMENT}
      />
    </points>
  );
}

/* -------------------------------------------------------------------------- */
/*  Scene                                                                     */
/* -------------------------------------------------------------------------- */

function PointerState({ target }: { target: PointerRef }) {
  useEffect(() => {
    const onMove = (event: PointerEvent) => {
      if (event.pointerType && event.pointerType !== "mouse") return;
      const p = target.current;
      if (!p) return;
      p.set((event.clientX / window.innerWidth) * 2 - 1, (event.clientY / window.innerHeight) * 2 - 1);
    };
    const onLeave = () => target.current?.set(0, 0);

    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, [target]);

  return null;
}

function SceneContent({ quality }: { quality: HeroParticleQuality }) {
  const total = quality === "high" ? 5400 : 1800;
  const pointerTarget = useRef(new THREE.Vector2());
  const pointer = useRef(new THREE.Vector2());

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    pointer.current.lerp(pointerTarget.current, 1 - Math.exp(-dt * 3));
  });

  return (
    <>
      <PointerState target={pointerTarget} />
      {RIDGE_LAYERS.map((layer) => (
        <MountainField
          key={layer.seed}
          layer={layer}
          count={Math.max(180, Math.round(total * layer.share))}
          pointer={pointer}
        />
      ))}
    </>
  );
}

export default function HeroParticlesScene({
  quality,
  active,
}: {
  quality: HeroParticleQuality;
  active: boolean;
}) {
  return (
    <Canvas
      style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none" }}
      dpr={[1, 1.5]}
      frameloop={active ? "always" : "never"}
      gl={{ antialias: false, alpha: true, powerPreference: "high-performance" }}
      camera={{ position: [0, 0, CAMERA_Z], fov: 55, near: 0.1, far: 60 }}
    >
      <SceneContent quality={quality} />
    </Canvas>
  );
}
