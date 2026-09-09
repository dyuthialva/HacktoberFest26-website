'use client';

import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

import { START_Z, CLEARING_Z, getCurveFrameAtZ } from './ForestCurve';

// ── PRNG ─────────────────────────────────────────────────────────────────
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

// ── LEAF GEOMETRY: two crossed billboard planes ───────────────────────────
function createLeafGeom() {
  const g = new THREE.BufferGeometry();
  const pos = new Float32Array([
    // Plane 1 — XY
     0,   -0.22,  0,
     0.18,  0.1,  0,
     0,    0.42,  0,
     0,   -0.22,  0,
     0,    0.42,  0,
    -0.18,  0.1,  0,
    // Plane 2 — ZY
     0,   -0.22,  0,
     0,    0.1,   0.18,
     0,    0.42,  0,
     0,   -0.22,  0,
     0,    0.42,  0,
     0,    0.1,  -0.18,
  ]);
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  g.computeVertexNormals();
  return g;
}

// ── PALETTE ───────────────────────────────────────────────────────────────
const COLORS = [
  '#e53927', '#f5b726', '#e8743b',
  '#d1492c', '#b23924', '#7fae87', '#f6c4c1',
];

// ── POOL SIZES ────────────────────────────────────────────────────────────
const LEAF_MIN  =  8;   // active while not scrolling
const LEAF_MAX  = 85;   // active at peak wind

type Leaf = {
  x: number; z: number;         // spawn column (curve-relative world space)
  y:        number;
  rotX:     number; rotY:     number; rotZ:     number;
  scale:    number;
  fallSpeed:  number;
  swayFX:     number; swayFZ:   number;
  swayAX:     number; swayAZ:   number;
  rSX:        number; rSY:      number; rSZ:      number;
  phase:      number;
  color:      string;
  active:     boolean;
};

type Props = {
  windStrengthRef: { current: number };
};

export default function FallingLeaves({ windStrengthRef }: Props) {
  const groupRef = useRef<THREE.Group>(null);
  const leafGeom = useMemo(() => createLeafGeom(), []);

  const leaves = useMemo<Leaf[]>(() => {
    const rand  = mulberry32(9912);
    const zSt   = START_Z + 6;
    const zSpan = Math.abs(CLEARING_Z - zSt) + 15;

    return Array.from({ length: LEAF_MAX }, (_, i) => {
      const rawZ = zSt - rand() * zSpan;
      const { center, right } = getCurveFrameAtZ(rawZ);
      const lateral = (rand() - 0.5) * 22;
      return {
        x:         center.x + right.x * lateral,
        z:         center.z + right.z * lateral,
        y:         1.5 + rand() * 8,
        rotX:      rand() * Math.PI * 2,
        rotY:      rand() * Math.PI * 2,
        rotZ:      rand() * Math.PI * 2,
        scale:     0.28 + rand() * 0.36,
        fallSpeed: 0.015 + rand() * 0.024,
        swayFX:    1.1  + rand() * 1.8,
        swayFZ:    0.8  + rand() * 1.4,
        swayAX:    0.018 + rand() * 0.028,
        swayAZ:    0.014 + rand() * 0.022,
        rSX:       0.015 + rand() * 0.035,
        rSY:       0.020 + rand() * 0.045,
        rSZ:       0.012 + rand() * 0.030,
        phase:     rand() * Math.PI * 2,
        color:     COLORS[Math.floor(rand() * COLORS.length)],
        active:    i < LEAF_MIN,
      };
    });
  }, []);

  useFrame(({ clock }, delta) => {
    if (!groupRef.current) return;
    const t  = clock.getElapsedTime();
    const dt = Math.min(delta, 0.05);
    const ws = windStrengthRef.current;

    // Active leaf count scales with wind
    const activeCount = Math.round(LEAF_MIN + (LEAF_MAX - LEAF_MIN) * ws);

    // Wind adds horizontal drift in scroll direction (−z)
    const windDrift  = ws * 0.022;
    // Wind boosts rotation speed and sway amplitude
    const windSway   = 1 + ws * 2.2;
    const windRotMul = 1 + ws * 1.8;

    groupRef.current.children.forEach((child, i) => {
      const leaf = leaves[i];
      if (!leaf) return;

      const isActive = i < activeCount;

      if (!isActive) {
        // Park below ground — effectively invisible
        child.position.y = -4;
        return;
      }

      // ── Physics ──────────────────────────────────────────────────────
      child.position.y -= leaf.fallSpeed * (dt * 60);
      child.position.x += Math.sin(t * leaf.swayFX + leaf.phase) * leaf.swayAX * windSway;
      child.position.z += Math.cos(t * leaf.swayFZ + leaf.phase) * leaf.swayAZ * windSway;
      child.position.z -= windDrift;                // gentle scroll-wind drift

      // Tumble
      (child.rotation as THREE.Euler).x += leaf.rSX * windRotMul;
      (child.rotation as THREE.Euler).y += leaf.rSY * windRotMul;
      (child.rotation as THREE.Euler).z += leaf.rSZ;

      // Recycle when below floor
      if (child.position.y < 0.1) {
        child.position.y = 8 + Math.random() * 5;
        child.position.x = leaf.x + (Math.random() - 0.5) * 3;
        child.position.z = leaf.z + (Math.random() - 0.5) * 3;
        (child.rotation as THREE.Euler).set(
          Math.random() * Math.PI * 2,
          Math.random() * Math.PI * 2,
          Math.random() * Math.PI * 2
        );
      }
    });
  });

  return (
    <group ref={groupRef}>
      {leaves.map((leaf, idx) => {
        const sc = leaf.scale;
        return (
          <mesh
            key={`leaf-${idx}`}
            geometry={leafGeom}
            position={[leaf.x, leaf.y, leaf.z]}
            rotation={[leaf.rotX, leaf.rotY, leaf.rotZ]}
            scale={[sc, sc, sc]}
          >
            <meshStandardMaterial
              color={leaf.color}
              flatShading
              roughness={0.7}
              side={THREE.DoubleSide}
            />
          </mesh>
        );
      })}
    </group>
  );
}
