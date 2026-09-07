'use client';

import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Instance, Instances } from '@react-three/drei';
import * as THREE from 'three';

/**
 * ForestScene
 * ------------------------------------------------------------------
 * The actual WebGL/3D content that lives inside a <Canvas>.
 * It is driven entirely by `progressRef.current` (a number 0 → 1
 * mutated every frame from outside React state — see ForestExperience.tsx)
 * so there are zero React re-renders during the scroll animation.
 * ------------------------------------------------------------------
 */

// ======================================================================
// CONSTANTS — tune the journey here
// ======================================================================

export const START_Z = 26; // camera starting position (standing outside)
export const CLEARING_Z = -118; // where the forest opens up
export const END_Z = -132; // final camera position (in the clearing)

const PATH_WIDTH = 6.2;
const FOREST_HALF_WIDTH = 34;
const TREE_COUNT = 160;

const PALETTE = {
  trunkDark: '#3B5A46',
  trunkMid: '#5C8268',
  crownDark: '#4C7A5C',
  crownMid: '#6B9B76',
  crownLight: '#8FC098',
  ground: '#3A5240',
  path: '#9CB98F',
  pathLine: '#F7F5EA',
  fog: '#C7D9BC',
  fireflyLight: '#FFF6D8',
};

// Deterministic PRNG so tree placement is identical on every render/SSR pass.
function mulberry32(seed: number) {
  let a = seed;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

type TreeDef = {
  x: number;
  z: number;
  scale: number;
  rot: number;
  crownVariant: 0 | 1 | 2;
};

function generateTrees(count: number): TreeDef[] {
  const rand = mulberry32(1337);
  const trees: TreeDef[] = [];

  for (let i = 0; i < count; i++) {
    // Push most of the length of the walk, but leave a gap right at the
    // very start (still standing outside) and thin out near the clearing.
    const z = -6 - rand() * (Math.abs(CLEARING_Z) - 4);

    const clearingFalloff = THREE.MathUtils.clamp(
      (z - CLEARING_Z) / 24,
      0,
      1
    ); // 1 = dense forest, 0 = right at the clearing edge

    if (rand() > clearingFalloff * 0.95 + 0.05) continue;

    const side = rand() < 0.5 ? -1 : 1;
    const x =
      side *
      (PATH_WIDTH / 2 + 1.2 + rand() * (FOREST_HALF_WIDTH - PATH_WIDTH / 2));

    trees.push({
      x,
      z,
      scale: 0.75 + rand() * 0.85,
      rot: rand() * Math.PI * 2,
      crownVariant: Math.floor(rand() * 3) as 0 | 1 | 2,
    });
  }

  return trees;
}

// A handful of extra slender trees right up against the path edge so the
// "entrance" reads clearly, like the reference video's narrow opening.
function generateGateTrees(): TreeDef[] {
  const rand = mulberry32(99);
  const trees: TreeDef[] = [];

  for (let i = 0; i < 14; i++) {
    const side = i % 2 === 0 ? -1 : 1;
    const z = -2 - i * 3.4;

    trees.push({
      x: side * (PATH_WIDTH / 2 + 0.6 + rand() * 0.8),
      z,
      scale: 0.9 + rand() * 0.3,
      rot: rand() * Math.PI * 2,
      crownVariant: Math.floor(rand() * 3) as 0 | 1 | 2,
    });
  }

  return trees;
}

function Tree({ x, z, scale, rot, crownVariant }: TreeDef) {
  const crownColor =
    crownVariant === 0
      ? PALETTE.crownDark
      : crownVariant === 1
      ? PALETTE.crownMid
      : PALETTE.crownLight;

  return (
    <group position={[x, 0, z]} rotation={[0, rot, 0]} scale={scale}>
      <Instance color={PALETTE.trunkMid} />
      <group position={[0, 0, 0]}>
        <Instance color={crownColor} />
      </group>
    </group>
  );
}

/**
 * All trees share two instanced geometries (trunk + crown) so the whole
 * forest — hundreds of low-poly trees — is drawn in two draw calls.
 */
function TreeField() {
  const trees = useMemo(
    () => [...generateTrees(TREE_COUNT), ...generateGateTrees()],
    []
  );

  return (
    <>
      <Instances limit={trees.length} range={trees.length}>
        <cylinderGeometry args={[0.16, 0.26, 3.4, 6]} />
        <meshStandardMaterial flatShading roughness={0.9} />
        {trees.map((t, i) => (
          <Instance
            key={`trunk-${i}`}
            position={[t.x, 1.7 * t.scale, t.z]}
            rotation={[0, t.rot, 0]}
            scale={[t.scale, t.scale, t.scale]}
            color={PALETTE.trunkMid}
          />
        ))}
      </Instances>

      <Instances limit={trees.length} range={trees.length}>
        <coneGeometry args={[1.9, 4.6, 6]} />
        <meshStandardMaterial flatShading roughness={0.85} />
        {trees.map((t, i) => (
          <Instance
            key={`crown-a-${i}`}
            position={[t.x, 4.3 * t.scale, t.z]}
            rotation={[0, t.rot, 0]}
            scale={[t.scale, t.scale * 1.15, t.scale]}
            color={
              t.crownVariant === 0
                ? PALETTE.crownDark
                : t.crownVariant === 1
                ? PALETTE.crownMid
                : PALETTE.crownLight
            }
          />
        ))}
      </Instances>

      <Instances limit={trees.length} range={trees.length}>
        <coneGeometry args={[1.35, 3.2, 6]} />
        <meshStandardMaterial flatShading roughness={0.85} />
        {trees.map((t, i) => (
          <Instance
            key={`crown-b-${i}`}
            position={[t.x, 6.4 * t.scale, t.z]}
            rotation={[0, -t.rot, 0]}
            scale={[t.scale, t.scale * 1.1, t.scale]}
            color={
              t.crownVariant === 0
                ? PALETTE.crownMid
                : t.crownVariant === 1
                ? PALETTE.crownLight
                : PALETTE.crownDark
            }
          />
        ))}
      </Instances>
    </>
  );
}

function GroundAndPath() {
  const length = Math.abs(END_Z) + START_Z + 60;
  const centerZ = (START_Z + END_Z) / 2 - 20;

  return (
    <group>
      <mesh
        position={[0, 0, centerZ]}
        rotation={[-Math.PI / 2, 0, 0]}
        receiveShadow={false}
      >
        <planeGeometry args={[FOREST_HALF_WIDTH * 2.4, length, 1, 1]} />
        <meshStandardMaterial color={PALETTE.ground} flatShading />
      </mesh>

      <mesh position={[0, 0.02, centerZ]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[PATH_WIDTH, length]} />
        <meshStandardMaterial color={PALETTE.path} flatShading />
      </mesh>

      <mesh position={[0, 0.03, centerZ]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[0.08, length]} />
        <meshBasicMaterial color={PALETTE.pathLine} transparent opacity={0.35} />
      </mesh>
    </group>
  );
}

function Fireflies({ progressRef }: { progressRef: React.MutableRefObject<number> }) {
  const groupRef = useRef<THREE.Group>(null);
  const count = 26;

  const seeds = useMemo(() => {
    const rand = mulberry32(4242);
    return Array.from({ length: count }, () => ({
      x: (rand() - 0.5) * FOREST_HALF_WIDTH * 1.4,
      z: -20 - rand() * (Math.abs(CLEARING_Z) - 10),
      y: 1 + rand() * 3,
      speed: 0.4 + rand() * 0.6,
      phase: rand() * Math.PI * 2,
    }));
  }, []);

  useFrame(({ clock }) => {
    if (!groupRef.current) return;
    const p = progressRef.current;
    const t = clock.getElapsedTime();

    // Fireflies only appear once we're deep in the forest, and fade
    // right before the clearing so they don't wash out against the light.
    const visible = THREE.MathUtils.smoothstep(p, 0.32, 0.42) *
      (1 - THREE.MathUtils.smoothstep(p, 0.85, 0.94));

    groupRef.current.children.forEach((child, i) => {
      const s = seeds[i];
      child.position.y = s.y + Math.sin(t * s.speed + s.phase) * 0.4;
      child.position.x = s.x + Math.cos(t * s.speed * 0.6 + s.phase) * 0.6;
      const mat = (child as THREE.Mesh).material as THREE.MeshBasicMaterial;
      mat.opacity = visible * (0.5 + 0.5 * Math.sin(t * 3 + s.phase));
    });
  });

  return (
    <group ref={groupRef}>
      {seeds.map((s, i) => (
        <mesh key={i} position={[s.x, s.y, s.z]}>
          <sphereGeometry args={[0.06, 6, 6]} />
          <meshBasicMaterial
            color={PALETTE.fireflyLight}
            transparent
            opacity={0}
          />
        </mesh>
      ))}
    </group>
  );
}

/**
 * Moves the camera down the path as `progressRef` goes 0 → 1, with a
 * gentle walking sway/bob so it doesn't feel like a static dolly move.
 */
function CameraRig({
  progressRef,
}: {
  progressRef: React.MutableRefObject<number>;
}) {
  useFrame(({ camera, clock }) => {
    const p = progressRef.current;
    const t = clock.getElapsedTime();

    const targetZ = START_Z + (END_Z - START_Z) * p;
    camera.position.z += (targetZ - camera.position.z) * 0.07;

    const sway = Math.sin(t * 0.5) * 0.35 + Math.sin(p * Math.PI * 3) * 0.5;
    camera.position.x += (sway - camera.position.x) * 0.05;

    const bob = Math.sin(t * 2.1) * 0.06;
    camera.position.y += (2.4 + bob - camera.position.y) * 0.1;

    // Near the clearing, tilt the view up slightly as the canopy opens.
    const lookUp = THREE.MathUtils.smoothstep(p, 0.8, 0.97) * 1.4;

    const lookTarget = new THREE.Vector3(
      camera.position.x * 0.4,
      2.1 + lookUp,
      camera.position.z - 18
    );

    camera.lookAt(lookTarget);
  });

  return null;
}

/**
 * Reads scroll progress from the DOM every frame (via a plain ref to the
 * pinned wrapper element — no React state, no re-renders) and:
 *  1. writes it into `progressRef` for CameraRig / Fireflies to consume
 *  2. pushes it straight into the HUD + checkpoint DOM nodes
 *  3. eases the fog distance so the mist thins out near the clearing
 */
function ScrollSync({
  wrapperRef,
  progressRef,
  hud,
  checkpoints,
}: {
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
}) {
  useFrame(({ scene }) => {
    const el = wrapperRef.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const total = rect.height - window.innerHeight;
    const progress =
      total > 0
        ? THREE.MathUtils.clamp(-rect.top / total, 0, 1)
        : 0;

    progressRef.current = progress;

    if (hud?.fill?.current) hud.fill.current.style.width = `${progress * 100}%`;
    if (hud?.pct?.current)
      hud.pct.current.textContent = `${Math.round(progress * 100)}%`;
    if (hud?.stage?.current)
      hud.stage.current.textContent = getTrailLabel(progress);
    if (hud?.root?.current)
      hud.root.current.style.opacity = progress > 0.985 ? '0' : '1';

    checkpoints.forEach(({ ref, range }) => {
      if (!ref.current) return;
      const [inStart, inEnd, outStart, outEnd] = range;
      let o = 0;

      if (progress <= inStart) o = 0;
      else if (progress < inEnd)
        o = (progress - inStart) / Math.max(inEnd - inStart, 0.0001);
      else if (progress < outStart) o = 1;
      else if (progress < outEnd)
        o = 1 - (progress - outStart) / Math.max(outEnd - outStart, 0.0001);
      else o = 0;

      ref.current.style.opacity = String(THREE.MathUtils.clamp(o, 0, 1));
    });

    if (scene.fog instanceof THREE.Fog) {
      const targetFar = 62 + THREE.MathUtils.smoothstep(progress, 0.75, 0.98) * 110;
      scene.fog.far += (targetFar - scene.fog.far) * 0.05;
    }
  });

  return null;
}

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

export default function ForestScene({
  wrapperRef,
  progressRef,
  hud,
  checkpoints,
}: ForestSceneProps) {
  return (
    <>
      <color attach="background" args={[PALETTE.fog]} />
      <fog attach="fog" args={[PALETTE.fog, 10, 62]} />

      <ambientLight intensity={0.95} color="#EAF2E2" />
      <hemisphereLight
        args={['#E4F0DC', '#4C7A5C', 0.85]}
      />
      <directionalLight
        position={[8, 14, 10]}
        intensity={0.8}
        color="#FFF8E3"
      />

      {/* Warm light waiting at the clearing — with the brighter ambient
          light this now reads as a gentle glow rather than the sole
          light source pulling the camera forward. */}
      <pointLight
        position={[0, 6, CLEARING_Z - 6]}
        intensity={14}
        distance={70}
        color="#FFF8E3"
      />

      <GroundAndPath />
      <TreeField />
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