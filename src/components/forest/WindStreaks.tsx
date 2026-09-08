'use client';

import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Instance, Instances } from '@react-three/drei';
import * as THREE from 'three';

import { getCurveFrameAtZ } from './ForestCurve';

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

// ── WIND STREAK GEOMETRY: Tapered, Arched Ribbon ──────────────────────────
function createStreakGeometry() {
  const segments = 10;
  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  for (let i = 0; i <= segments; i++) {
    const u = i / segments; // 0 (tail) -> 1 (head)
    // Z extends along length: tail at +1.6, head at -1.6 (pointing forward in -Z)
    const z = 1.6 - u * 3.2;

    // Taper width: 0 at ends, max width near center/head (u ~ 0.45)
    const widthFactor = Math.sin(Math.pow(u, 0.75) * Math.PI);
    const halfWidth = 0.055 * widthFactor;

    // Gentle upward arc for an organic wind breeze curve
    const yArc = Math.sin(u * Math.PI) * 0.09;

    positions.push(-halfWidth, yArc, z);
    positions.push( halfWidth, yArc, z);
    uvs.push(0, u, 1, u);
  }

  for (let i = 0; i < segments; i++) {
    const a = i * 2;
    const b = a + 1;
    const c = (i + 1) * 2;
    const d = c + 1;
    indices.push(a, b, c);
    indices.push(b, d, c);
  }

  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  g.setIndex(indices);
  g.computeVertexNormals();
  return g;
}

// ── CONFIG ───────────────────────────────────────────────────────────────
const STREAK_COUNT = 30; // Max pool size during heavy gust
const STREAK_MIN   = 2;  // Idle pool size at windStrength ≈ 0

type StreakDef = {
  latOffset:    number;
  heightOffset: number;
  relZ:         number;
  travelDist:   number;
  progress:     number;
  baseSpeed:    number;
  scaleX:       number;
  scaleZ:       number;
};

type Props = {
  windStrengthRef: { current: number };
};

const _target = new THREE.Vector3();

export default function WindStreaks({ windStrengthRef }: Props) {
  const streakGeom = useMemo(() => createStreakGeometry(), []);
  const instanceRefs = useRef<(THREE.Object3D | null)[]>([]);

  const streaks = useMemo<StreakDef[]>(() => {
    const rand = mulberry32(8842);
    return Array.from({ length: STREAK_COUNT }, () => ({
      latOffset:    (rand() - 0.5) * 19,      // Lateral range around path
      heightOffset: 0.8 + rand() * 4.4,       // Height: ground to canopy
      relZ:         12 - rand() * 45,         // Z spawn window around camera
      travelDist:   14 + rand() * 12,         // Travel lifespan distance
      progress:     rand(),                   // Staggered initial lifecycle phase
      baseSpeed:    0.22 + rand() * 0.24,     // Base progress speed per sec
      scaleX:       0.75 + rand() * 0.5,
      scaleZ:       0.85 + rand() * 0.65,
    }));
  }, []);

  useFrame(({ camera }, delta) => {
    const dt = Math.min(delta, 0.05);
    const ws = windStrengthRef.current; // 0 → 1

    // 1. Active streaks scale dynamically with wind strength
    const activeCount = Math.round(STREAK_MIN + (STREAK_COUNT - STREAK_MIN) * ws);

    // 2. Wind boosts travel speed and stretch length
    const speedMul  = 0.55 + 1.45 * ws;
    const lengthMul = 1.0  + 0.85 * ws;

    const camZ = camera.position.z;

    instanceRefs.current.forEach((inst, i) => {
      if (!inst) return;

      if (i >= activeCount) {
        // Hide inactive streak instance
        inst.position.set(0, -50, 0);
        inst.scale.set(0, 0, 0);
        return;
      }

      const s = streaks[i];

      // Advance progress along travel path
      s.progress += (s.baseSpeed / s.travelDist) * speedMul * (dt * 30);

      // Loop & recycle when travel distance is completed
      if (s.progress >= 1.0) {
        s.progress = 0;
        s.relZ = 8 - Math.random() * 38;
        s.latOffset = (Math.random() - 0.5) * 19;
        s.heightOffset = 0.8 + Math.random() * 4.4;
      }

      // Compute current position along travel path
      const travelOffset = s.progress * s.travelDist;
      const currentZ = camZ + s.relZ - travelOffset;

      // Get local curve frame (tangent, right vector, center)
      const { center, tangent, right } = getCurveFrameAtZ(currentZ);

      const posX = center.x + right.x * s.latOffset;
      const posY = center.y + s.heightOffset;
      const posZ = center.z + right.z * s.latOffset;

      inst.position.set(posX, posY, posZ);

      // Orient streak along local path tangent (wind flow direction)
      _target.set(posX + tangent.x, posY + tangent.y, posZ + tangent.z);
      inst.lookAt(_target);

      // Smooth fade envelope: sin(p * PI) starts at 0, peaks at 0.5, fades out at 1.0
      const fade = Math.sin(s.progress * Math.PI);
      const opacityScale = fade * (0.3 + 0.7 * ws); // Fainter at low wind, brighter at high wind

      const sx = s.scaleX * opacityScale;
      const sy = opacityScale;
      const sz = s.scaleZ * lengthMul * opacityScale;

      inst.scale.set(sx, sy, sz);
    });
  });

  return (
    <Instances limit={STREAK_COUNT} range={STREAK_COUNT} geometry={streakGeom}>
      <meshBasicMaterial
        color="#E4F0EC"
        transparent
        opacity={0.35}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
        side={THREE.DoubleSide}
      />
      {streaks.map((_, i) => (
        <Instance
          key={`wind-streak-${i}`}
          ref={(el) => {
            instanceRefs.current[i] = el as THREE.Object3D | null;
          }}
        />
      ))}
    </Instances>
  );
}
