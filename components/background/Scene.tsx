"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";
import { pointerState, sampleAccent, sampleAccentB, scrollState } from "./scroll-store";

type Vec3 = [number, number, number];
export type SceneQuality = "high" | "low";

const TAU = Math.PI * 2;

/* -------------------------------------------------------------------------- */
/*  Deterministic helpers                                                     */
/* -------------------------------------------------------------------------- */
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

function mixColor(p: number, mix: number, out: THREE.Color, tmp: THREE.Color) {
  sampleAccent(p, out);
  if (mix > 0) {
    sampleAccentB(p, tmp);
    out.lerp(tmp, Math.min(1, mix));
  }
  return out;
}

/* -------------------------------------------------------------------------- */
/*  Camera — glides down a vertical corridor as the page scrolls              */
/* -------------------------------------------------------------------------- */
function CameraRig() {
  const { camera } = useThree();
  const target = useMemo(() => new THREE.Vector3(0, 0.4, 9.4), []);
  const lookAt = useMemo(() => new THREE.Vector3(0, 0.2, -4), []);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    const p = scrollState.progress;

    target.set(
      pointerState.x * 0.5 + Math.sin(p * Math.PI * 2) * 0.7,
      0.4 - p * 26.2 - pointerState.y * 0.35 + Math.sin(p * Math.PI * 4) * 0.18,
      9.4 - Math.sin(p * Math.PI) * 1.1,
    );

    // Critically-damped feel that stays smooth at any frame rate.
    camera.position.lerp(target, 1 - Math.exp(-dt * 3));

    lookAt.set(pointerState.x * 0.22, camera.position.y - 0.18, -4);
    camera.lookAt(lookAt);
  });

  return null;
}

/* -------------------------------------------------------------------------- */
/*  Backdrop — deep navy with slow ambient light blobs                        */
/* -------------------------------------------------------------------------- */
const BACKDROP_VERTEX = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const BACKDROP_FRAGMENT = /* glsl */ `
  varying vec2 vUv;
  uniform float uTime;
  uniform float uProgress;
  uniform vec3 uAccentA;
  uniform vec3 uAccentB;

  float blob(vec2 uv, vec2 c, float r) {
    return smoothstep(r, 0.0, distance(uv, c));
  }

  void main() {
    vec2 uv = vUv;
    vec3 base = vec3(0.031, 0.051, 0.094);
    float drift = uProgress * 3.14159;

    float a = blob(uv, vec2(0.76 + 0.05 * sin(uTime * 0.05 + drift), 0.82 + 0.04 * cos(uTime * 0.04)), 0.55);
    float b = blob(uv, vec2(0.18 + 0.05 * cos(uTime * 0.045 + drift * 0.7), 0.42 + 0.05 * sin(uTime * 0.05)), 0.52);
    float c = blob(uv, vec2(0.52 + 0.09 * sin(drift * 0.6), 0.06 + 0.05 * cos(uTime * 0.06)), 0.5);

    vec3 col = base;
    col += uAccentB * a * 0.19;
    col += uAccentA * b * 0.05;
    col += vec3(0.04, 0.10, 0.24) * c * 0.5;

    gl_FragColor = vec4(col, 1.0);
  }
`;

function Backdrop() {
  const materialRef = useRef<THREE.ShaderMaterial>(null);
  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uProgress: { value: 0 },
      uAccentA: { value: new THREE.Color("#60a5fa") },
      uAccentB: { value: new THREE.Color("#1d4ed8") },
    }),
    [],
  );

  useFrame((state) => {
    const material = materialRef.current;
    if (!material) return;
    material.uniforms.uTime.value = state.clock.elapsedTime;
    material.uniforms.uProgress.value = scrollState.progress;
    sampleAccent(scrollState.progress, material.uniforms.uAccentA.value);
    sampleAccentB(scrollState.progress, material.uniforms.uAccentB.value);
  });

  return (
    <mesh position={[0, -11.5, -20]} renderOrder={-10}>
      <planeGeometry args={[120, 130]} />
      <shaderMaterial
        ref={materialRef}
        depthWrite={false}
        uniforms={uniforms}
        vertexShader={BACKDROP_VERTEX}
        fragmentShader={BACKDROP_FRAGMENT}
      />
    </mesh>
  );
}

/* -------------------------------------------------------------------------- */
/*  Star field — 700 tiny twinkling points                                    */
/* -------------------------------------------------------------------------- */
const STAR_VERTEX = /* glsl */ `
  attribute float aPhase;
  attribute float aSize;
  attribute float aTint;
  uniform float uTime;
  uniform float uDpr;
  varying float vTint;
  varying float vTwinkle;

  void main() {
    vTint = aTint;
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mv;
    float twinkle = 0.68 + 0.32 * sin(uTime * 0.85 + aPhase);
    vTwinkle = twinkle;
    gl_PointSize = aSize * twinkle * (95.0 * uDpr / max(1.0, -mv.z));
  }
`;

const STAR_FRAGMENT = /* glsl */ `
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  uniform float uOpacity;
  varying float vTint;
  varying float vTwinkle;

  void main() {
    float d = length(gl_PointCoord - vec2(0.5));
    float alpha = smoothstep(0.5, 0.05, d);
    vec3 col = mix(uColorA, uColorB, vTint);
    gl_FragColor = vec4(col, alpha * vTwinkle * uOpacity);
  }
`;

function Stars({ count }: { count: number }) {
  const materialRef = useRef<THREE.ShaderMaterial>(null);
  const dpr = useThree((state) => state.viewport.dpr);

  const geometry = useMemo(() => {
    const rng = mulberry32(20260114);
    const positions = new Float32Array(count * 3);
    const phases = new Float32Array(count);
    const sizes = new Float32Array(count);
    const tints = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      positions[i * 3] = (rng() - 0.5) * 38;
      positions[i * 3 + 1] = 9 - rng() * 46;
      positions[i * 3 + 2] = -2.5 - rng() * 15;
      phases[i] = rng() * TAU;
      const r = rng();
      sizes[i] = 0.075 + r * r * 0.24;
      tints[i] = rng();
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geo.setAttribute("aPhase", new THREE.BufferAttribute(phases, 1));
    geo.setAttribute("aSize", new THREE.BufferAttribute(sizes, 1));
    geo.setAttribute("aTint", new THREE.BufferAttribute(tints, 1));
    return geo;
  }, [count]);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uDpr: { value: 1 },
      uColorA: { value: new THREE.Color("#bfdbfe") },
      uColorB: { value: new THREE.Color("#38bdf8") },
      uOpacity: { value: 0.72 },
    }),
    [],
  );

  useFrame((state) => {
    const material = materialRef.current;
    if (!material) return;
    material.uniforms.uTime.value = state.clock.elapsedTime;
    material.uniforms.uDpr.value = dpr;
    sampleAccent(scrollState.progress * 0.6, material.uniforms.uColorB.value);
  });

  return (
    <points geometry={geometry} frustumCulled={false}>
      <shaderMaterial
        ref={materialRef}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        uniforms={uniforms}
        vertexShader={STAR_VERTEX}
        fragmentShader={STAR_FRAGMENT}
      />
    </points>
  );
}

/* -------------------------------------------------------------------------- */
/*  Wireframe geometry shapes                                                 */
/* -------------------------------------------------------------------------- */
type ShapeDef = {
  kind: "icosa" | "dodeca" | "octa" | "ring" | "knot";
  radius: number;
  detail?: number;
  position: Vec3;
  rotation: Vec3;
  opacity: number;
  spin: Vec3;
  float?: number;
  phase?: number;
  /** 0 = primary accent, 1 = deeper secondary accent */
  mix?: number;
};

const SHAPES: ShapeDef[] = [
  // Hero — kept to the edges so the title and portrait stay dominant
  { kind: "icosa", radius: 2.05, detail: 1, position: [-6.9, 2.7, -5.5], rotation: [0.5, 0.2, 0.1], opacity: 0.13, spin: [0.02, 0.055, 0.012], float: 0.25, phase: 0.2 },
  { kind: "ring", radius: 3.4, position: [6.1, 1.3, -7], rotation: [1.15, 0.25, 0.4], opacity: 0.15, spin: [0, 0, 0.045], float: 0.18, phase: 1.2 },
  { kind: "octa", radius: 0.9, position: [4.6, 4.4, -4], rotation: [0.4, 0.6, 0.2], opacity: 0.2, spin: [0.08, 0.12, 0.03], float: 0.3, phase: 2.1, mix: 0.25 },
  // Selected Work
  { kind: "dodeca", radius: 1.9, position: [5.7, -5.3, -5], rotation: [0.3, 0.5, 0.1], opacity: 0.14, spin: [0.03, 0.05, 0.02], float: 0.24, phase: 0.6 },
  { kind: "ring", radius: 2.2, position: [-5.7, -6.9, -6], rotation: [0.55, 0.9, 0.2], opacity: 0.11, spin: [0.02, 0.04, 0.06], float: 0.2, phase: 1.8 },
  // About
  { kind: "icosa", radius: 1.55, position: [-5.9, -9.4, -4.5], rotation: [0.9, 0.25, 0.4], opacity: 0.16, spin: [0.04, 0.07, 0.02], float: 0.22, phase: 2.6 },
  { kind: "ring", radius: 2.6, position: [5.4, -10.6, -5.5], rotation: [1.35, 0.15, 0.5], opacity: 0.12, spin: [0.01, 0.03, 0.05], float: 0.18, phase: 0.9 },
  // Capabilities
  { kind: "knot", radius: 1.05, position: [5.8, -13.4, -5.5], rotation: [0.4, 0.3, 0.1], opacity: 0.14, spin: [0.05, 0.09, 0.02], float: 0.26, phase: 1.5, mix: 0.3 },
  { kind: "octa", radius: 0.9, position: [-5.4, -14.6, -4], rotation: [0.7, 0.4, 0.2], opacity: 0.19, spin: [0.07, 0.05, 0.04], float: 0.3, phase: 2.9 },
  // Beyond the Screen
  { kind: "dodeca", radius: 1.45, position: [-5.8, -17.2, -5], rotation: [0.2, 0.8, 0.3], opacity: 0.14, spin: [0.04, 0.05, 0.02], float: 0.22, phase: 0.4 },
  // Currently
  { kind: "ring", radius: 3.0, position: [5.4, -19.8, -6.5], rotation: [0.9, 0.5, 0.1], opacity: 0.12, spin: [0.02, 0.03, 0.05], float: 0.2, phase: 1.1 },
  { kind: "icosa", radius: 1.7, detail: 0, position: [5.7, -22.4, -4.5], rotation: [0.3, 0.9, 0.2], opacity: 0.16, spin: [0.04, 0.06, 0.02], float: 0.24, phase: 2.2 },
  // Contact + footer
  { kind: "ring", radius: 2.4, position: [-5.3, -24.6, -5.5], rotation: [1.2, 0.3, 0.35], opacity: 0.13, spin: [0.01, 0.03, 0.05], float: 0.2, phase: 0.7 },
  { kind: "octa", radius: 1.0, position: [3.6, -27.4, -4], rotation: [0.5, 0.2, 0.4], opacity: 0.18, spin: [0.06, 0.09, 0.03], float: 0.26, phase: 1.9, mix: 0.2 },
];

function buildShapeGeometry(def: ShapeDef): THREE.BufferGeometry {
  switch (def.kind) {
    case "icosa":
      return new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(def.radius, def.detail ?? 0));
    case "dodeca":
      return new THREE.EdgesGeometry(new THREE.DodecahedronGeometry(def.radius, 0));
    case "octa":
      return new THREE.EdgesGeometry(new THREE.OctahedronGeometry(def.radius, 0));
    case "ring": {
      const segments = 160;
      const points: THREE.Vector3[] = [];
      for (let i = 0; i < segments; i++) {
        const a = (i / segments) * TAU;
        points.push(new THREE.Vector3(Math.cos(a) * def.radius, Math.sin(a) * def.radius, 0));
      }
      return new THREE.BufferGeometry().setFromPoints(points);
    }
    case "knot":
      return new THREE.TorusKnotGeometry(def.radius, def.radius * 0.3, 88, 7);
  }
}

function Shape({ def }: { def: ShapeDef }) {
  const groupRef = useRef<THREE.Group>(null);
  const lineMatRef = useRef<THREE.LineBasicMaterial>(null);
  const meshMatRef = useRef<THREE.MeshBasicMaterial>(null);
  const tmp = useMemo(() => new THREE.Color(), []);
  const geometry = useMemo(() => buildShapeGeometry(def), [def]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    const group = groupRef.current;
    if (!group) return;

    group.rotation.x += def.spin[0] * dt;
    group.rotation.y += def.spin[1] * dt;
    group.rotation.z += def.spin[2] * dt;

    const amp = def.float ?? 0.22;
    const phase = def.phase ?? 0;
    group.position.y = def.position[1] + Math.sin(t * 0.32 + phase) * amp;
    group.position.x = def.position[0] + Math.cos(t * 0.21 + phase) * amp * 0.55;

    const p = scrollState.progress;
    if (def.kind === "knot") {
      if (meshMatRef.current) mixColor(p, def.mix ?? 0, meshMatRef.current.color, tmp);
    } else if (lineMatRef.current) {
      mixColor(p, def.mix ?? 0, lineMatRef.current.color, tmp);
    }
  });

  if (def.kind === "knot") {
    return (
      <group ref={groupRef} position={def.position} rotation={def.rotation}>
        <mesh geometry={geometry}>
          <meshBasicMaterial
            ref={meshMatRef}
            wireframe
            transparent
            opacity={def.opacity}
            depthWrite={false}
            blending={THREE.AdditiveBlending}
          />
        </mesh>
      </group>
    );
  }

  if (def.kind === "ring") {
    return (
      <group ref={groupRef} position={def.position} rotation={def.rotation}>
        <lineLoop geometry={geometry}>
          <lineBasicMaterial
            ref={lineMatRef}
            transparent
            opacity={def.opacity}
            depthWrite={false}
            blending={THREE.AdditiveBlending}
          />
        </lineLoop>
      </group>
    );
  }

  return (
    <group ref={groupRef} position={def.position} rotation={def.rotation}>
      <lineSegments geometry={geometry}>
        <lineBasicMaterial
          ref={lineMatRef}
          transparent
          opacity={def.opacity}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </lineSegments>
    </group>
  );
}

/* -------------------------------------------------------------------------- */
/*  Constellations — small particle networks silently drifting in the deep    */
/* -------------------------------------------------------------------------- */
type ConstellationDef = {
  seed: number;
  count: number;
  radius: number;
  position: Vec3;
  rotation: Vec3;
  phase: number;
};

const CONSTELLATIONS: ConstellationDef[] = [
  { seed: 11, count: 20, radius: 1.7, position: [-4.2, -2.7, -5.5], rotation: [0.3, 0.2, 0.1], phase: 0.4 },
  { seed: 23, count: 18, radius: 1.5, position: [4.3, -8.3, -5.5], rotation: [0.1, 0.5, 0.3], phase: 1.7 },
  { seed: 37, count: 22, radius: 1.6, position: [-4.3, -16.2, -5.2], rotation: [0.4, 0.1, 0.2], phase: 2.5 },
  { seed: 51, count: 18, radius: 1.8, position: [1.4, -25.2, -5.5], rotation: [0.2, 0.4, 0.1], phase: 0.9 },
];

function Constellation({ def }: { def: ConstellationDef }) {
  const groupRef = useRef<THREE.Group>(null);
  const lineMatRef = useRef<THREE.LineBasicMaterial>(null);
  const pointMatRef = useRef<THREE.PointsMaterial>(null);
  const tmp = useMemo(() => new THREE.Color(), []);

  const { nodeGeo, lineGeo } = useMemo(() => {
    const rng = mulberry32(def.seed);
    const pts: THREE.Vector3[] = [];
    for (let i = 0; i < def.count; i++) {
      // Even-ish distribution inside a sphere using the cube-root radius trick.
      const theta = rng() * TAU;
      const u = rng() * 2 - 1;
      const r = def.radius * Math.cbrt(rng());
      const s = Math.sqrt(1 - u * u);
      pts.push(new THREE.Vector3(Math.cos(theta) * s * r, Math.sin(theta) * s * r * 0.72, u * r * 0.6));
    }

    const linePositions: number[] = [];
    const maxDist = def.radius * 0.72;
    for (let i = 0; i < pts.length; i++) {
      for (let j = i + 1; j < pts.length; j++) {
        if (pts[i].distanceTo(pts[j]) < maxDist) {
          linePositions.push(pts[i].x, pts[i].y, pts[i].z, pts[j].x, pts[j].y, pts[j].z);
        }
      }
    }

    const nodeGeo = new THREE.BufferGeometry().setFromPoints(pts);
    const lineGeo = new THREE.BufferGeometry();
    lineGeo.setAttribute("position", new THREE.Float32BufferAttribute(linePositions, 3));
    return { nodeGeo, lineGeo };
  }, [def]);

  useFrame((state) => {
    const group = groupRef.current;
    if (!group) return;
    const t = state.clock.elapsedTime;
    group.rotation.y = def.rotation[1] + Math.sin(t * 0.1 + def.phase) * 0.3;
    group.rotation.x = def.rotation[0] + Math.cos(t * 0.08 + def.phase) * 0.12;
    group.position.y = def.position[1] + Math.sin(t * 0.25 + def.phase) * 0.2;

    const p = scrollState.progress;
    if (lineMatRef.current) mixColor(p, 0.15, lineMatRef.current.color, tmp);
    if (pointMatRef.current) mixColor(p, 0.5, pointMatRef.current.color, tmp);
  });

  return (
    <group ref={groupRef} position={def.position} rotation={def.rotation}>
      <lineSegments geometry={lineGeo}>
        <lineBasicMaterial
          ref={lineMatRef}
          transparent
          opacity={0.2}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </lineSegments>
      <points geometry={nodeGeo}>
        <pointsMaterial
          ref={pointMatRef}
          size={0.055}
          sizeAttenuation
          transparent
          opacity={0.75}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>
    </group>
  );
}

/* -------------------------------------------------------------------------- */
/*  Engineering / math / software glyphs                                      */
/* -------------------------------------------------------------------------- */
type GlyphDef = {
  text: string;
  position: Vec3;
  size: number;
  opacity: number;
  rotation: number;
  spin: number;
  float: number;
  phase: number;
  mix?: number;
  font?: string;
};

const GLYPHS: GlyphDef[] = [
  // Math
  { text: "Σ", position: [-5.6, 1.6, -4.8], size: 0.72, opacity: 0.16, rotation: -0.12, spin: 0.03, float: 0.22, phase: 0.2 },
  { text: "π", position: [5.2, -3.8, -4.2], size: 0.58, opacity: 0.14, rotation: 0.08, spin: -0.02, float: 0.2, phase: 1.1, mix: 0.2 },
  { text: "∫", position: [-4.8, -7.6, -4.6], size: 0.76, opacity: 0.13, rotation: 0.05, spin: 0.015, float: 0.24, phase: 2.0 },
  { text: "√x", position: [5.0, -11.8, -4.4], size: 0.56, opacity: 0.13, rotation: -0.06, spin: -0.02, float: 0.2, phase: 0.7, mix: 0.15 },
  { text: "Δ", position: [-3.8, -20.8, -4.2], size: 0.62, opacity: 0.14, rotation: 0.1, spin: 0.02, float: 0.22, phase: 1.8 },
  { text: "∞", position: [4.6, -25.6, -4.8], size: 0.62, opacity: 0.12, rotation: -0.04, spin: -0.015, float: 0.18, phase: 2.6, mix: 0.25 },
  // Electrical
  { text: "Ω", position: [6.2, -1.2, -5.2], size: 0.7, opacity: 0.15, rotation: 0.06, spin: 0.02, float: 0.22, phase: 0.5, mix: 0.3 },
  { text: "V=IR", position: [-6.0, -12.2, -5.0], size: 0.48, opacity: 0.12, rotation: -0.08, spin: -0.01, float: 0.2, phase: 1.4, font: "600 52px ui-monospace, monospace" },
  { text: "~", position: [4.2, -16.6, -4.0], size: 0.7, opacity: 0.11, rotation: 0, spin: 0.01, float: 0.18, phase: 2.3, mix: 0.35 },
  { text: "A", position: [-5.2, -23.8, -4.6], size: 0.54, opacity: 0.12, rotation: 0.12, spin: 0.018, float: 0.2, phase: 0.9, mix: 0.2 },
  // Software
  { text: "</>", position: [-4.4, -4.2, -4.2], size: 0.6, opacity: 0.16, rotation: -0.06, spin: -0.02, float: 0.22, phase: 1.6, font: "600 56px ui-monospace, monospace" },
  { text: "{ }", position: [6.0, -8.8, -4.8], size: 0.62, opacity: 0.14, rotation: 0.05, spin: 0.018, float: 0.2, phase: 2.8, font: "500 58px ui-monospace, monospace" },
  { text: "01", position: [-6.2, -15.2, -5.0], size: 0.54, opacity: 0.12, rotation: -0.1, spin: 0.015, float: 0.2, phase: 0.3, font: "600 54px ui-monospace, monospace", mix: 0.15 },
  { text: "fn()", position: [5.6, -21.2, -4.6], size: 0.5, opacity: 0.13, rotation: 0.07, spin: -0.015, float: 0.2, phase: 1.9, font: "600 52px ui-monospace, monospace" },
  { text: "λ", position: [-2.8, -27.2, -4.0], size: 0.56, opacity: 0.11, rotation: -0.05, spin: 0.02, float: 0.18, phase: 2.4, mix: 0.25 },
  { text: "=>", position: [3.4, 0.6, -4.4], size: 0.5, opacity: 0.1, rotation: 0.1, spin: -0.01, float: 0.18, phase: 3.0, font: "600 56px ui-monospace, monospace" },
];

function makeGlyphTexture(text: string, font: string) {
  const size = 128;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (!ctx) return new THREE.CanvasTexture(canvas);
  ctx.clearRect(0, 0, size, size);
  ctx.font = font;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillStyle = "#ffffff";
  ctx.fillText(text, size / 2, size / 2 + 2);
  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  texture.minFilter = THREE.LinearFilter;
  texture.magFilter = THREE.LinearFilter;
  return texture;
}

function Glyph({ def }: { def: GlyphDef }) {
  const materialRef = useRef<THREE.SpriteMaterial>(null);
  const spriteRef = useRef<THREE.Sprite>(null);
  const tmp = useMemo(() => new THREE.Color(), []);
  const texture = useMemo(() => makeGlyphTexture(def.text, def.font ?? "500 64px ui-sans-serif, system-ui, sans-serif"), [def.text, def.font]);

  useFrame((state, delta) => {
    const mat = materialRef.current;
    const sprite = spriteRef.current;
    if (!mat || !sprite) return;
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    mat.rotation += def.spin * dt;
    sprite.position.y = def.position[1] + Math.sin(t * 0.28 + def.phase) * def.float;
    sprite.position.x = def.position[0] + Math.cos(t * 0.18 + def.phase) * def.float * 0.45;
    const p = scrollState.progress;
    mixColor(p, def.mix ?? 0.1, mat.color, tmp);
    mat.opacity = def.opacity * (0.82 + Math.sin(t * 0.45 + def.phase) * 0.18);
  });

  return (
    <sprite ref={spriteRef} position={def.position} scale={[def.size, def.size, 1]}>
      <spriteMaterial
        ref={materialRef}
        map={texture}
        transparent
        opacity={def.opacity}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </sprite>
  );
}

/* -------------------------------------------------------------------------- */
/*  Scene                                                                     */
/* -------------------------------------------------------------------------- */
function SceneContents({ quality }: { quality: SceneQuality }) {
  const low = quality === "low";
  const shapes = useMemo(() => (low ? SHAPES.filter((_, i) => i % 2 === 0) : SHAPES), [low]);
  const constellations = useMemo(
    () => (low ? CONSTELLATIONS.filter((_, i) => i % 2 === 0) : CONSTELLATIONS),
    [low],
  );
  const glyphs = useMemo(() => (low ? GLYPHS.filter((_, i) => i % 2 === 0) : GLYPHS), [low]);

  return (
    <>
      <CameraRig />
      <Backdrop />
      <Stars count={low ? 280 : 720} />
      {shapes.map((def, i) => (
        <Shape key={`${def.kind}-${i}`} def={def} />
      ))}
      {glyphs.map((def, i) => (
        <Glyph key={`glyph-${def.text}-${i}`} def={def} />
      ))}
      {constellations.map((def) => (
        <Constellation key={def.seed} def={def} />
      ))}
    </>
  );
}

export default function Scene({ quality = "high" }: { quality?: SceneQuality }) {
  return (
    <Canvas
      className="!absolute inset-0"
      dpr={quality === "low" ? [1, 1.25] : [1, 1.6]}
      camera={{ fov: 42, near: 0.1, far: 140, position: [0, 0.4, 9.4] }}
      gl={{
        antialias: true,
        alpha: false,
        stencil: false,
        powerPreference: quality === "low" ? "low-power" : "high-performance",
      }}
      style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      resize={{ scroll: false }}
    >
      <SceneContents quality={quality} />
    </Canvas>
  );
}
