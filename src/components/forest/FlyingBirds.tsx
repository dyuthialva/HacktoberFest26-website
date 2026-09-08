'use client';

import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface FlyingBirdsProps {
  progressRef?: React.MutableRefObject<number>;
}

// ── SEEDED PRNG ────────────────────────────────────────────────────────────
function mulberry32(seed: number) {
  return function () {
    let t = (seed += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// ── CUSTOM BIRD BODY & TAIL GEOMETRY ───────────────────────────────────────
// Tapered capsule-like torso with a small forked tail fan at the rear
function createBodyGeom() {
  const g = new THREE.BufferGeometry();

  const v = new Float32Array([
    // --- Torso / Fuselage ---
    // 0: Nose / Head front (tapered)
     0.0,   0.02,  0.48,
    // 1: Right chest
     0.13,  0.03,  0.18,
    // 2: Back ridge (top)
     0.0,   0.10,  0.02,
    // 3: Left chest
    -0.13,  0.03,  0.18,
    // 4: Lower belly
     0.0,  -0.07,  0.12,
    // 5: Tail root / Rump
     0.0,   0.01, -0.36,

    // --- Forked Tail Fan ---
    // 6: Tail left fork tip
    -0.20,  0.04, -0.68,
    // 7: Tail center notch
     0.0,   0.02, -0.56,
    // 8: Tail right fork tip
     0.20,  0.04, -0.68,
  ]);

  const idx = new Uint16Array([
    // Nose to shoulders/belly
    0, 1, 2,   0, 2, 3,   0, 4, 1,   0, 3, 4,
    // Shoulders/belly to rump
    1, 2, 5,   2, 3, 5,   1, 5, 4,   3, 4, 5,
    // Forked tail fan surface
    5, 6, 7,   5, 7, 8,
    // Back-side faces for double-sided tail silhouette
    7, 6, 5,   8, 7, 5,
  ]);

  g.setAttribute('position', new THREE.BufferAttribute(v, 3));
  g.setIndex(new THREE.BufferAttribute(idx, 1));
  g.computeVertexNormals();
  return g;
}

// ── CUSTOM SWEPT GULL-WING GEOMETRY ─────────────────────────────────────────
// Slightly curved bent-plane wing half (Right wing, +X tip direction)
function createWingGeom() {
  const g = new THREE.BufferGeometry();

  const v = new Float32Array([
    // 0: Wing root leading edge (near body)
    0.0,   0.0,    0.16,
    // 1: Wing root trailing edge
    0.0,   0.0,   -0.14,
    // 2: Mid-wing elbow (forward sweep bend + dihedral lift)
    0.88,  0.05,   0.24,
    // 3: Mid-wing trailing edge
    0.82,  0.02,  -0.16,
    // 4: Wingtip leading edge (swept backward at tip)
    1.85,  0.04,  -0.04,
    // 5: Wingtip trailing edge
    1.72,  0.02,  -0.18,
  ]);

  const idx = new Uint16Array([
    // Inner wing quad
    0, 2, 1,   1, 2, 3,
    // Outer wing quad
    2, 4, 3,   3, 4, 5,
    // Back faces for double-sided visibility
    1, 2, 0,   3, 2, 1,
    3, 4, 2,   5, 4, 3,
  ]);

  g.setAttribute('position', new THREE.BufferAttribute(v, 3));
  g.setIndex(new THREE.BufferAttribute(idx, 1));
  g.computeVertexNormals();
  return g;
}

let _bodyGeom: THREE.BufferGeometry | null = null;
let _wingGeom: THREE.BufferGeometry | null = null;

function getBodyGeom() { return (_bodyGeom ??= createBodyGeom()); }
function getWingGeom() { return (_wingGeom ??= createWingGeom()); }

// ── BIRD CONFIGURATION TYPE ────────────────────────────────────────────────
interface BirdDef {
  center:       [number, number, number];
  radiusX:      number;
  radiusZ:      number;
  height:       number;
  orbitSpeed:   number;
  phase:        number;
  flapSpeed:    number;
  flapAmp:      number;
  glideSpeed:   number;
  glidePhase:   number;
  wobbleFreq1:  number;
  wobbleFreq2:  number;
  wobbleAmpX:   number;
  wobbleAmpY:   number;
  wobbleAmpZ:   number;
  wobblePhase1: number;
  wobblePhase2: number;
  wobblePhase3: number;
  scale:        number;
  color:        string;
}

// Position helper with layered noise wobble
function getBirdPosition(t: number, b: BirdDef) {
  const orb = t * b.orbitSpeed + b.phase;

  // Main orbit path
  const mainX = b.center[0] + Math.sin(orb) * b.radiusX;
  const mainZ = b.center[2] + Math.cos(orb) * b.radiusZ;
  const mainY = b.height + Math.sin(orb * 1.4) * 1.4;

  // Layered low-amplitude noise wobble for non-mechanical flight path
  const wobbleX = Math.sin(t * b.wobbleFreq1 + b.wobblePhase1) * b.wobbleAmpX +
                  Math.cos(t * b.wobbleFreq2 + b.wobblePhase2) * (b.wobbleAmpX * 0.45);

  const wobbleY = Math.sin(t * b.wobbleFreq2 + b.wobblePhase3) * b.wobbleAmpY +
                  Math.sin(t * 0.22 + b.phase) * 1.6; // Dynamic long-period climb/dip

  const wobbleZ = Math.cos(t * b.wobbleFreq1 + b.wobblePhase2) * b.wobbleAmpZ +
                  Math.sin(t * b.wobbleFreq2 + b.wobblePhase1) * (b.wobbleAmpZ * 0.45);

  return {
    x: mainX + wobbleX,
    y: mainY + wobbleY,
    z: mainZ + wobbleZ,
  };
}

// ── SINGLE BIRD COMPONENT ──────────────────────────────────────────────────
function Bird({ birdDef, progressRef }: { birdDef: BirdDef; progressRef?: React.MutableRefObject<number> }) {
  const birdGroupRef = useRef<THREE.Group>(null);
  const leftWingRef  = useRef<THREE.Group>(null);
  const rightWingRef = useRef<THREE.Group>(null);

  const bodyGeom = useMemo(() => getBodyGeom(), []);
  const wingGeom = useMemo(() => getWingGeom(), []);

  // Shared material per bird instance for low draw call overhead
  const material = useMemo(
    () => new THREE.MeshStandardMaterial({ color: birdDef.color, flatShading: true, roughness: 0.65 }),
    [birdDef.color]
  );

  useFrame(({ clock }) => {
    if (!birdGroupRef.current) return;

    const t = clock.getElapsedTime();
    const p = progressRef?.current ?? 0.5;

    // Visibility windowing along the forest walk (mid-section smoothstep)
    const visibility = THREE.MathUtils.smoothstep(p, 0.10, 0.24) * (1 - THREE.MathUtils.smoothstep(p, 0.78, 0.92));
    const currentScale = birdDef.scale * visibility;

    birdGroupRef.current.scale.set(currentScale, currentScale, currentScale);

    if (visibility < 0.01) return;

    // Calculate position P(t) and instantaneous velocity via P(t + dt)
    const dt = 0.02;
    const pos = getBirdPosition(t, birdDef);
    const posNext = getBirdPosition(t + dt, birdDef);

    birdGroupRef.current.position.set(pos.x, pos.y, pos.z);

    const vx = posNext.x - pos.x;
    const vy = posNext.y - pos.y;
    const vz = posNext.z - pos.z;
    const speedXZ = Math.sqrt(vx * vx + vz * vz);

    if (speedXZ > 0.0001) {
      // 1. Yaw: Face flight velocity vector
      const yaw = Math.atan2(vx, vz);
      birdGroupRef.current.rotation.y = yaw;

      // 2. Pitch: Tilt nose down in dives, up in climbs
      const pitch = -Math.atan2(vy, speedXZ);
      birdGroupRef.current.rotation.x = pitch;

      // 3. Roll / Banking: Bank into sharp turns based on rate of yaw change
      const posPrev = getBirdPosition(t - dt, birdDef);
      const vxPrev = pos.x - posPrev.x;
      const vzPrev = pos.z - posPrev.z;
      const yawPrev = Math.atan2(vxPrev, vzPrev);

      let deltaYaw = yaw - yawPrev;
      while (deltaYaw > Math.PI) deltaYaw -= Math.PI * 2;
      while (deltaYaw < -Math.PI) deltaYaw += Math.PI * 2;

      const bankAngle = THREE.MathUtils.clamp((-deltaYaw / dt) * 0.45, -0.6, 0.6);
      birdGroupRef.current.rotation.z = bankAngle;
    }

    // 4. Asymmetric Wing Flap & Gliding Cycles
    const glideState = Math.sin(t * birdDef.glideSpeed + birdDef.glidePhase);
    const activeAmount = THREE.MathUtils.smoothstep(glideState, -0.15, 0.35);

    // Asymmetric flap curve (fast downstroke, slow upstroke)
    const flapCycle = ((t * birdDef.flapSpeed + birdDef.phase * 3.1) % 1 + 1) % 1;
    let flapCurve = 0;
    if (flapCycle < 0.35) {
      // Downstroke (35% of duration, fast sweep down)
      const u = flapCycle / 0.35;
      flapCurve = Math.cos(Math.PI * u);
    } else {
      // Upstroke (65% of duration, gentle recovery up)
      const u = (flapCycle - 0.35) / 0.65;
      flapCurve = -Math.cos(Math.PI * u);
    }

    // Active flap vs gliding dihedral hold
    const wingAngle = flapCurve * birdDef.flapAmp * activeAmount + 0.05 * (1 - activeAmount);

    if (leftWingRef.current) leftWingRef.current.rotation.z = wingAngle;
    if (rightWingRef.current) rightWingRef.current.rotation.z = -wingAngle;
  });

  return (
    <group ref={birdGroupRef}>
      {/* Body & Forked Tail */}
      <mesh geometry={bodyGeom} material={material} />

      {/* Right Wing */}
      <group ref={rightWingRef} position={[0.12, 0.02, 0.06]}>
        <mesh geometry={wingGeom} material={material} />
      </group>

      {/* Left Wing (Mirrored along X) */}
      <group ref={leftWingRef} position={[-0.12, 0.02, 0.06]} scale={[-1, 1, 1]}>
        <mesh geometry={wingGeom} material={material} />
      </group>
    </group>
  );
}

// ── FLOCK GENERATION (DETERMINISTIC SEEDED SEED) ───────────────────────────
function generateFlock(): BirdDef[] {
  const rand = mulberry32(7742);
  const colors = ['#283c34', '#344b42', '#24362f', '#3b5248', '#2d433b', '#1e2e28', '#293d35'];
  const flock: BirdDef[] = [];

  const centers: [number, number, number][] = [
    [-8, 0, -38],
    [-6, 0, -35],
    [-10, 0, -42],
    [10, 0, -65],
    [12, 0, -62],
    [0, 0, -50],
    [6, 0, -45],
  ];

  for (let i = 0; i < centers.length; i++) {
    const c = centers[i];
    flock.push({
      center:       c,
      radiusX:      14 + rand() * 10,
      radiusZ:      18 + rand() * 12,
      height:       11.5 + rand() * 5.0,
      orbitSpeed:   0.20 + rand() * 0.16,
      phase:        rand() * Math.PI * 2,
      flapSpeed:    1.1 + rand() * 0.5,    // Cycles per second
      flapAmp:      0.38 + rand() * 0.16,
      glideSpeed:   0.25 + rand() * 0.25,
      glidePhase:   rand() * Math.PI * 2,
      wobbleFreq1:  0.35 + rand() * 0.3,
      wobbleFreq2:  0.80 + rand() * 0.5,
      wobbleAmpX:   1.2 + rand() * 1.2,
      wobbleAmpY:   0.8 + rand() * 0.8,
      wobbleAmpZ:   1.4 + rand() * 1.2,
      wobblePhase1: rand() * Math.PI * 2,
      wobblePhase2: rand() * Math.PI * 2,
      wobblePhase3: rand() * Math.PI * 2,
      scale:        0.72 + rand() * 0.35,  // ±15-20% scale variation
      color:        colors[i % colors.length],
    });
  }

  return flock;
}

export default function FlyingBirds({ progressRef }: FlyingBirdsProps) {
  const flock = useMemo(() => generateFlock(), []);

  return (
    <group>
      {flock.map((birdDef, idx) => (
        <Bird key={`flock-bird-${idx}`} birdDef={birdDef} progressRef={progressRef} />
      ))}
    </group>
  );
}

