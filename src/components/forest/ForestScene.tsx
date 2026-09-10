'use client';

import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Instance, Instances } from '@react-three/drei';
import * as THREE from 'three';

import {
  PATH_CURVE,
  PATH_WIDTH,
  FOREST_HALF_WIDTH,
  getCurveFrameAtT,
  getCurveFrameAtZ,
  buildRibbonGeometry,
} from './ForestCurve';

import BushesAndFlora from './BushesAndFlora';
import FallingLeaves from './FallingLeaves';
import WindStreaks from './WindStreaks';
import FlyingBirds from './FlyingBirds';
import Phoenix from './Phoenix';

// ======================================================================
// RE-EXPORT CONSTANTS (so other files keep their existing imports)
// ======================================================================
export { START_Z, CLEARING_Z, END_Z } from './ForestCurve';

import { START_Z, CLEARING_Z, END_Z } from './ForestCurve';

// ======================================================================
// MODULE-LEVEL WIND STATE — mutated in useFrame, read by TreeField/Leaves
// ======================================================================
/** Current wind strength 0→1, updated by ScrollSync every frame. */
export const windStrengthRef = { current: 0 };
const _prevProgress = { current: 0 };

// ======================================================================
// PALETTE
// ======================================================================
const PALETTE = {
  trunkMid: '#445D4B',
  coniferCrownDark: '#35543D',
  coniferCrownMid: '#4E7758',
  coniferCrownLight: '#729F7C',
  deciduousCrownDark: '#446A42',
  deciduousCrownMid: '#649154',
  deciduousCrownLight: '#8CAE64',
  ground: '#2E4433',
  path: '#99B88E',
  pathBorder: '#463726',
  pathLine: '#F7F5EA',
  fog: '#BDD5BE',
  firefly: '#FFF6D8',
};

// ======================================================================
// PRNG
// ======================================================================
function mulberry32(seed: number) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function hslJitter(hex: string, h: number, s: number, l: number, rand: () => number): string {
  const c = new THREE.Color(hex);
  const hsl = { h: 0, s: 0, l: 0 };
  c.getHSL(hsl);
  hsl.h = (hsl.h + (rand() - 0.5) * h + 1) % 1;
  hsl.s = THREE.MathUtils.clamp(hsl.s + (rand() - 0.5) * s, 0.15, 0.95);
  hsl.l = THREE.MathUtils.clamp(hsl.l + (rand() - 0.5) * l, 0.15, 0.85);
  c.setHSL(hsl.h, hsl.s, hsl.l);
  return '#' + c.getHexString();
}

// ======================================================================
// TREE TYPES
// ======================================================================
type CrownBlob = {
  pos: [number, number, number];
  scale: [number, number, number];
  rot: [number, number, number];
  color: string;
};

type TreeDef = {
  id: number;
  x: number;
  z: number;
  scale: number;
  rot: number;
  leanX: number;
  leanZ: number;
  trunkColor: string;
  blobs: CrownBlob[];
};

function buildTree(id: number, wx: number, wz: number, species: 'conifer' | 'deciduous', rand: () => number): TreeDef {
  const scale = 0.78 + rand() * 0.72;
  const rot = rand() * Math.PI * 2;
  const leanX = (rand() - 0.5) * 0.11;
  const leanZ = (rand() - 0.5) * 0.11;
  const trunkColor = hslJitter(PALETTE.trunkMid, 0.04, 0.06, 0.08, rand);
  const blobs: CrownBlob[] = [];

  if (species === 'conifer') {
    const cd = hslJitter(PALETTE.coniferCrownDark, 0.06, 0.08, 0.07, rand);
    const cm = hslJitter(PALETTE.coniferCrownMid, 0.06, 0.08, 0.07, rand);
    const cl = hslJitter(PALETTE.coniferCrownLight, 0.06, 0.08, 0.07, rand);
    blobs.push({ pos: [(rand() - 0.5) * 0.35, 3.3, (rand() - 0.5) * 0.35], scale: [1.6 + rand() * 0.3, 1.25 + rand() * 0.25, 1.6 + rand() * 0.3], rot: [(rand() - 0.5) * 0.3, rand() * Math.PI, (rand() - 0.5) * 0.3], color: cd });
    blobs.push({ pos: [(rand() - 0.5) * 0.4, 4.7, (rand() - 0.5) * 0.4], scale: [1.3 + rand() * 0.25, 1.15 + rand() * 0.2, 1.3 + rand() * 0.25], rot: [(rand() - 0.5) * 0.3, rand() * Math.PI, (rand() - 0.5) * 0.3], color: cm });
    blobs.push({ pos: [(rand() - 0.5) * 0.3, 5.9, (rand() - 0.5) * 0.3], scale: [0.95 + rand() * 0.2, 1.0 + rand() * 0.2, 0.95 + rand() * 0.2], rot: [(rand() - 0.5) * 0.3, rand() * Math.PI, (rand() - 0.5) * 0.3], color: cl });
    blobs.push({ pos: [(rand() - 0.5) * 0.15, 7.1, (rand() - 0.5) * 0.15], scale: [0.6 + rand() * 0.15, 0.85 + rand() * 0.2, 0.6 + rand() * 0.15], rot: [0, rand() * Math.PI, 0], color: cl });
  } else {
    const cd = hslJitter(PALETTE.deciduousCrownDark, 0.08, 0.09, 0.08, rand);
    const cm = hslJitter(PALETTE.deciduousCrownMid, 0.08, 0.09, 0.08, rand);
    const cl = hslJitter(PALETTE.deciduousCrownLight, 0.08, 0.09, 0.08, rand);
    blobs.push({ pos: [0, 3.4, 0], scale: [1.85 + rand() * 0.35, 1.45 + rand() * 0.25, 1.85 + rand() * 0.35], rot: [(rand() - 0.5) * 0.3, rand() * Math.PI, (rand() - 0.5) * 0.3], color: cm });
    blobs.push({ pos: [-0.8 + (rand() - 0.5) * 0.25, 3.8, 0.3 + (rand() - 0.5) * 0.25], scale: [1.3 + rand() * 0.25, 1.15 + rand() * 0.2, 1.3 + rand() * 0.25], rot: [(rand() - 0.5) * 0.3, rand() * Math.PI, (rand() - 0.5) * 0.3], color: cd });
    blobs.push({ pos: [0.8 + (rand() - 0.5) * 0.25, 3.7, -0.3 + (rand() - 0.5) * 0.25], scale: [1.35 + rand() * 0.25, 1.2 + rand() * 0.2, 1.35 + rand() * 0.25], rot: [(rand() - 0.5) * 0.3, rand() * Math.PI, (rand() - 0.5) * 0.3], color: cl });
    blobs.push({ pos: [(rand() - 0.5) * 0.2, 4.8, (rand() - 0.5) * 0.2], scale: [1.15 + rand() * 0.2, 1.05 + rand() * 0.2, 1.15 + rand() * 0.2], rot: [0, rand() * Math.PI, 0], color: cm });
  }

  return { id, x: wx, z: wz, scale, rot, leanX, leanZ, trunkColor, blobs };
}

// ======================================================================
// FOREST GENERATION  — z-band with curve-relative placement
//                     + framing silhouette trees near CLEARING_Z
// ======================================================================
function generateForest(): TreeDef[] {
  const rand = mulberry32(10420);
  const trees: TreeDef[] = [];
  let id = 0;

  // Cover from t=0 (START_Z) to t≈0.98 — slightly beyond CLEARING_Z so the
  // framing silhouette trees still appear at the very edge.
  const TOTAL_BANDS = 155;

  for (let b = 0; b < TOTAL_BANDS; b++) {
    const t = b / (TOTAL_BANDS - 1);
    const { center, right } = getCurveFrameAtT(t);
    const bz = center.z;

    // Main density: 1 = deep forest, 0 = at clearing centre
    const clearFall = THREE.MathUtils.clamp((bz - CLEARING_Z) / 26, 0, 1);
    // Framing: trees wider from path, persist right to clearing edge
    const frameFall = THREE.MathUtils.clamp((bz - (CLEARING_Z - 4)) / 6, 0, 1);

    for (const side of [-1, 1] as const) {
      const rx = right.x * side;
      const rz = right.z * side;

      // 1. PATH-EDGE TREES — thin gradually, stop ~12 units before clearing
      if (clearFall > 0.12) {
        if (rand() < 0.88) {
          const dist = PATH_WIDTH / 2 + 0.85 + rand() * 2.2;
          const jz = (rand() - 0.5) * 2.6;
          const wx = center.x + rx * dist;
          const wz = center.z + rz * dist + jz;
          trees.push(buildTree(id++, wx, wz, rand() < 0.72 ? 'conifer' : 'deciduous', rand));
        }
      }

      // 2. MID-FOREST TREES — 1-2 per band, taper gradually
      if (clearFall > 0.05) {
        const cnt = clearFall > 0.35 ? (rand() < 0.55 ? 2 : 1) : 1;
        for (let m = 0; m < cnt; m++) {
          const dist = PATH_WIDTH / 2 + 3.0 + rand() * 11;
          const jz = (rand() - 0.5) * 3.0;
          const wx = center.x + rx * dist;
          const wz = center.z + rz * dist + jz;
          trees.push(buildTree(id++, wx, wz, rand() < 0.72 ? 'conifer' : 'deciduous', rand));
        }
      }

      // 3. DEEP BACKGROUND TREES — denser silhouette line
      if (clearFall > 0.28 && rand() < 0.82) {
        const dist = PATH_WIDTH / 2 + 14 + rand() * (FOREST_HALF_WIDTH - PATH_WIDTH / 2 - 14);
        const jz = (rand() - 0.5) * 3.2;
        const wx = center.x + rx * dist;
        const wz = center.z + rz * dist + jz;
        trees.push(buildTree(id++, wx, wz, rand() < 0.68 ? 'conifer' : 'deciduous', rand));
      }

      // 4. FRAMING SILHOUETTE TREES — wide-set, persist right to clearing
      //    These never disappear completely, creating a believable forest edge.
      if (frameFall > 0) {
        const dist = PATH_WIDTH / 2 + 10 + rand() * 22;
        const jz = (rand() - 0.5) * 2.0;
        const wx = center.x + rx * dist;
        const wz = center.z + rz * dist + jz;
        if (rand() < Math.max(0.65, frameFall)) {
          trees.push(buildTree(id++, wx, wz, rand() < 0.65 ? 'conifer' : 'deciduous', rand));
        }
      }
    }
  }

  return trees;
}

// ======================================================================
// TREE FIELD — instanced organic trees with wind sway
// ======================================================================
function TreeField() {
  const trees = useMemo(() => generateForest(), []);
  const crownRef = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    if (!crownRef.current) return;
    const t = clock.getElapsedTime();
    const w = windStrengthRef.current;

    // Visible, organic canopy sway: side-to-side roll + smooth forward wind bend
    const idleSway = Math.sin(t * 1.1) * 0.009;
    const idlePitch = Math.cos(t * 0.8) * 0.003;
    const windSway = w * Math.sin(t * 2.1 + 0.4) * 0.015;
    const windPitch = w * (0.010 + Math.cos(t * 1.5) * 0.004); // smooth forward bend in gust

    crownRef.current.rotation.z = idleSway + windSway;
    crownRef.current.rotation.x = idlePitch + windPitch;
  });

  const n = trees.length;
  return (
    <>
      {/* Trunks */}
      <Instances limit={n} range={n}>
        <cylinderGeometry args={[0.18, 0.32, 3.4, 7]} />
        <meshStandardMaterial flatShading roughness={0.92} />
        {trees.map((t) => (
          <Instance key={`trunk-${t.id}`}
            position={[t.x, 1.7 * t.scale, t.z]}
            rotation={[t.leanX, t.rot, t.leanZ]}
            scale={[t.scale, t.scale, t.scale]}
            color={t.trunkColor}
          />
        ))}
      </Instances>

      {/* Crown blob batches */}
      <group ref={crownRef}>
        {[0, 1, 2, 3].map((blobIdx) => (
          <Instances key={`blob-${blobIdx}`} limit={n} range={n}>
            <icosahedronGeometry args={[1.0, 1]} />
            <meshStandardMaterial flatShading roughness={0.85} />
            {trees.map((t) => {
              const b = t.blobs[blobIdx];
              return (
                <Instance key={`b${blobIdx}-${t.id}`}
                  position={[t.x + b.pos[0] * t.scale, b.pos[1] * t.scale, t.z + b.pos[2] * t.scale]}
                  rotation={b.rot}
                  scale={[b.scale[0] * t.scale, b.scale[1] * t.scale, b.scale[2] * t.scale]}
                  color={b.color}
                />
              );
            })}
          </Instances>
        ))}
      </group>
    </>
  );
}

// ======================================================================
// GROUND & CURVED PATH RIBBONS
// ======================================================================
function GroundAndPath() {
  const { groundGeom, pathGeom, borderLGeom, borderRGeom, lineGeom } = useMemo(() => {
    const length = Math.abs(END_Z) + START_Z + 60;
    const centerZ = (START_Z + END_Z) / 2 - 20;

    // Flat wide ground plane (barely visible that it's not curved for our gentle S)
    const gPlane = new THREE.PlaneGeometry(FOREST_HALF_WIDTH * 2.5, length);
    gPlane.rotateX(-Math.PI / 2);
    gPlane.translate(0, 0, centerZ);

    // Curved path ribbon
    const pathGeom = buildRibbonGeometry(PATH_CURVE, PATH_WIDTH / 2, 140, 0.02);
    const borderLGeom = buildRibbonGeometry(PATH_CURVE, PATH_WIDTH / 2 + 0.5, 140, 0.012);
    const borderRGeom = buildRibbonGeometry(PATH_CURVE, PATH_WIDTH / 2 + 0.55, 140, 0.012);
    const lineGeom = buildRibbonGeometry(PATH_CURVE, 0.04, 140, 0.03);

    return { groundGeom: gPlane, pathGeom, borderLGeom, borderRGeom, lineGeom };
  }, []);

  return (
    <group>
      <mesh geometry={groundGeom}>
        <meshStandardMaterial color={PALETTE.ground} flatShading roughness={0.95} />
      </mesh>
      {/* The border pair: wide ribbon MINUS the inner path ribbon */}
      <mesh geometry={borderLGeom}>
        <meshStandardMaterial color={PALETTE.pathBorder} flatShading roughness={0.9} />
      </mesh>
      <mesh geometry={pathGeom}>
        <meshStandardMaterial color={PALETTE.path} flatShading roughness={0.85} />
      </mesh>
      <mesh geometry={lineGeom}>
        <meshBasicMaterial color={PALETTE.pathLine} transparent opacity={0.38} />
      </mesh>
    </group>
  );
}

// ======================================================================
// FIREFLIES — curve-relative positions
// ======================================================================
function Fireflies({ progressRef }: { progressRef: React.MutableRefObject<number> }) {
  const groupRef = useRef<THREE.Group>(null);
  const seeds = useMemo(() => {
    const rand = mulberry32(4242);
    return Array.from({ length: 26 }, () => {
      const z = -22 - rand() * (Math.abs(CLEARING_Z) - 12);
      const { center, right } = getCurveFrameAtZ(z);
      const lateralOffset = (rand() - 0.5) * FOREST_HALF_WIDTH * 1.3;
      return {
        x: center.x + right.x * lateralOffset,
        z: center.z + right.z * lateralOffset,
        y: 1 + rand() * 3,
        speed: 0.4 + rand() * 0.6,
        phase: rand() * Math.PI * 2,
      };
    });
  }, []);

  useFrame(({ clock }) => {
    if (!groupRef.current) return;
    const p = progressRef.current;
    const t = clock.getElapsedTime();
    const vis = THREE.MathUtils.smoothstep(p, 0.32, 0.42) *
      (1 - THREE.MathUtils.smoothstep(p, 0.85, 0.94));

    groupRef.current.children.forEach((child, i) => {
      const s = seeds[i];
      child.position.y = s.y + Math.sin(t * s.speed + s.phase) * 0.4;
      child.position.x = s.x + Math.cos(t * s.speed * 0.6 + s.phase) * 0.55;
      const mat = (child as THREE.Mesh).material as THREE.MeshBasicMaterial;
      mat.opacity = vis * (0.5 + 0.5 * Math.sin(t * 3 + s.phase));
    });
  });

  return (
    <group ref={groupRef}>
      {seeds.map((s, i) => (
        <mesh key={i} position={[s.x, s.y, s.z]}>
          <sphereGeometry args={[0.06, 6, 6]} />
          <meshBasicMaterial color={PALETTE.firefly} transparent opacity={0} />
        </mesh>
      ))}
    </group>
  );
}

// ======================================================================
// CAMERA RIG — follows the path spline
// ======================================================================
function CameraRig({ progressRef }: { progressRef: React.MutableRefObject<number> }) {
  useFrame(({ camera, clock }) => {
    const p = progressRef.current;
    const t = clock.getElapsedTime();

    // Current position on curve (eye height 2.4 + walking bob)
    const pos = PATH_CURVE.getPointAt(p);
    const bob = Math.sin(t * 2.1) * 0.06;

    camera.position.x += (pos.x - camera.position.x) * 0.07;
    camera.position.y += (2.4 + bob - camera.position.y) * 0.1;
    camera.position.z += (pos.z - camera.position.z) * 0.07;

    // Look slightly ahead on the spline
    const lookT = Math.min(p + 0.055, 1);
    const lookAhead = PATH_CURVE.getPointAt(lookT);
    const lookUp = THREE.MathUtils.smoothstep(p, 0.8, 0.97) * 1.4;
    camera.lookAt(lookAhead.x, 2.1 + lookUp, lookAhead.z);
  });
  return null;
}

// ======================================================================
// SCROLL SYNC — progress, fog, checkpoints, AND WIND
// ======================================================================
function ScrollSync({
  wrapperRef, progressRef, hud, checkpoints,
}: {
  wrapperRef: React.RefObject<HTMLDivElement | null>;
  progressRef: React.MutableRefObject<number>;
  hud?: {
    fill?: React.RefObject<HTMLDivElement | null>;
    pct?: React.RefObject<HTMLSpanElement | null>;
    stage?: React.RefObject<HTMLSpanElement | null>;
    root?: React.RefObject<HTMLDivElement | null>;
  };
  checkpoints: { ref: React.RefObject<HTMLDivElement | null>; range: [number, number, number, number] }[];
}) {
  useFrame(({ scene }, delta) => {
    const el = wrapperRef.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const total = rect.height - window.innerHeight;
    const progress = total > 0
      ? THREE.MathUtils.clamp(-rect.top / total, 0, 1)
      : 0;

    progressRef.current = progress;

    // ── Wind velocity ───────────────────────────────────────────────────
    const dt = Math.max(delta, 0.001);
    const rawDelta = progress - _prevProgress.current;
    const velocity = Math.abs(rawDelta) / dt;      // progress-units per second
    // Scale: ~0.005 progress/frame at moderate scroll ≈ 0.3/s velocity → windStr 1.0
    const targetWind = THREE.MathUtils.clamp(velocity * 2.8, 0, 1);
    const ws = windStrengthRef.current;
    if (targetWind > ws) {
      windStrengthRef.current = ws + (targetWind - ws) * Math.min(0.28, dt * 12);
    } else {
      windStrengthRef.current = ws * (1 - Math.min(0.018, dt * 0.7)); // ~1.5 s decay
    }
    _prevProgress.current = progress;
    // ────────────────────────────────────────────────────────────────────

    if (hud?.fill?.current) hud.fill.current.style.width = `${progress * 100}%`;
    if (hud?.pct?.current) hud.pct.current.textContent = `${Math.round(progress * 100)}%`;
    if (hud?.stage?.current) hud.stage.current.textContent = getTrailLabel(progress);
    if (hud?.root?.current) hud.root.current.style.opacity = progress > 0.985 ? '0' : '1';

    checkpoints.forEach(({ ref, range }) => {
      if (!ref.current) return;
      const [i0, i1, o0, o1] = range;
      let o = 0;
      if (progress <= i0) o = 0;
      else if (progress < i1) o = (progress - i0) / Math.max(i1 - i0, 1e-4);
      else if (progress < o0) o = 1;
      else if (progress < o1) o = 1 - (progress - o0) / Math.max(o1 - o0, 1e-4);
      ref.current.style.opacity = String(THREE.MathUtils.clamp(o, 0, 1));
    });

    if (scene.fog instanceof THREE.Fog) {
      const tFar = 95 + THREE.MathUtils.smoothstep(progress, 0.75, 0.98) * 125;
      scene.fog.far += (tFar - scene.fog.far) * 0.05;
    }
  });
  return null;
}

// ======================================================================
// TRAIL STAGES
// ======================================================================
export const TRAIL_STAGES = [
  { at: 0, label: 'Entering Narrow Forest Opening' },
  { at: 0.22, label: 'Walking Deeper Into The Canopy' },
  { at: 0.48, label: 'Passing The Pillars Of Contribution' },
  { at: 0.78, label: 'Forest Canopy Begins To Open' },
  { at: 0.92, label: 'Arriving At The Clearing' },
];

export function getTrailLabel(progress: number) {
  let current = TRAIL_STAGES[0].label;
  for (const stage of TRAIL_STAGES) {
    if (progress >= stage.at) current = stage.label;
  }
  return current;
}

// ======================================================================
// SCENE PROPS TYPE
// ======================================================================
export type ForestSceneProps = {
  wrapperRef: React.RefObject<HTMLDivElement | null>;
  progressRef: React.MutableRefObject<number>;
  hud?: {
    fill?: React.RefObject<HTMLDivElement | null>;
    pct?: React.RefObject<HTMLSpanElement | null>;
    stage?: React.RefObject<HTMLSpanElement | null>;
    root?: React.RefObject<HTMLDivElement | null>;
  };
  checkpoints: {
    ref: React.RefObject<HTMLDivElement | null>;
    range: [number, number, number, number];
  }[];
};

// ======================================================================
// ROOT SCENE COMPONENT
// ======================================================================
export default function ForestScene({
  wrapperRef, progressRef, hud, checkpoints,
}: ForestSceneProps) {
  return (
    <>
      <color attach="background" args={[PALETTE.fog]} />
      <fog attach="fog" args={[PALETTE.fog, 16, 95]} />

      <ambientLight intensity={1.0} color="#EAF2E2" />
      <hemisphereLight args={['#E4F0DC', '#436B50', 0.9]} />
      <directionalLight position={[10, 18, 12]} intensity={0.9} color="#FFF8E3" />
      <directionalLight position={[-12, 10, -25]} intensity={0.35} color="#8BC3A3" />
      <pointLight position={[0, 6, CLEARING_Z - 6]} intensity={16} distance={80} color="#FFF6DD" />

      <GroundAndPath />
      <TreeField />
      <BushesAndFlora />
      <FallingLeaves windStrengthRef={windStrengthRef} />
      <WindStreaks windStrengthRef={windStrengthRef} />
      <FlyingBirds progressRef={progressRef} />
      <Phoenix progressRef={progressRef} />
      <Fireflies progressRef={progressRef} />
      <CameraRig progressRef={progressRef} />
      <ScrollSync
        wrapperRef={wrapperRef}
        progressRef={progressRef}
        hud={hud}
        checkpoints={checkpoints}
      />
    </>
  );
}