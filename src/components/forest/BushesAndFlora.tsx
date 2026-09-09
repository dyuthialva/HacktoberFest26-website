'use client';

import { useMemo } from 'react';
import { Instance, Instances } from '@react-three/drei';
import * as THREE from 'three';
import { START_Z, CLEARING_Z, PATH_WIDTH, getCurveFrameAtZ } from './ForestCurve';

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

const BUSH_PALETTE = [
  '#2a4a34', // Deep pine
  '#385d43', // Forest green
  '#4a7857', // Rich moss
  '#5d8b67', // Sage foliage
  '#74a37f', // Pale lichen green
  '#8f743c', // Autumn bronze bush
  '#a35639', // Autumn russet bush
];

const ROCK_PALETTE = [
  '#415247',
  '#516257',
  '#637469',
  '#37443d',
];

type BushDef = {
  x: number;
  y: number;
  z: number;
  scaleX: number;
  scaleY: number;
  scaleZ: number;
  rotX: number;
  rotY: number;
  rotZ: number;
  color: string;
};

type RockDef = {
  x: number;
  y: number;
  z: number;
  scaleX: number;
  scaleY: number;
  scaleZ: number;
  rotX: number;
  rotY: number;
  rotZ: number;
  color: string;
};

type MushroomDef = {
  x: number;
  y: number;
  z: number;
  scale: number;
  rotY: number;
};

export default function BushesAndFlora() {
  const { bushes, rocks, mushrooms } = useMemo(() => {
    const rand = mulberry32(5514);
    const bushesList: BushDef[] = [];
    const rocksList: RockDef[] = [];
    const mushroomList: MushroomDef[] = [];

    const startZ = START_Z + 6; // 32
    const totalZ = Math.abs(CLEARING_Z - startZ) + 5; // ~155 units

    // Helper: compute world position offset from curve frame
    function curveOffset(rawZ: number, lateralOffset: number): [number, number] {
      const { center, right } = getCurveFrameAtZ(rawZ);
      return [
        center.x + right.x * lateralOffset,
        center.z + right.z * lateralOffset,
      ];
    }

    // 1. Bushes along the path edges (foreground depth, closer than trees)
    // Distributed evenly in z-steps so there are zero empty stretches
    const bushSteps = 95;
    for (let i = 0; i < bushSteps; i++) {
      const rawZ = startZ - (i / bushSteps) * totalZ + (rand() - 0.5) * 2.5;
      const side = rand() < 0.5 ? -1 : 1;
      const lat = side * (PATH_WIDTH / 2 + 0.35 + rand() * 1.8);
      const [wx, wz] = curveOffset(rawZ, lat);
      const s = 0.45 + rand() * 0.7;
      const color = BUSH_PALETTE[Math.floor(rand() * BUSH_PALETTE.length)];

      bushesList.push({
        x: wx,
        y: (s * 0.7) / 2,
        z: wz,
        scaleX: s * (0.85 + rand() * 0.3),
        scaleY: s * (0.7 + rand() * 0.35),
        scaleZ: s * (0.85 + rand() * 0.3),
        rotX: (rand() - 0.5) * 0.25,
        rotY: rand() * Math.PI * 2,
        rotZ: (rand() - 0.5) * 0.25,
        color,
      });
    }

    // 2. Additional bushes nestled under trees
    for (let i = 0; i < 65; i++) {
      const rawZ = startZ - rand() * totalZ;
      const side = rand() < 0.5 ? -1 : 1;
      const lat = side * (PATH_WIDTH / 2 + 2.8 + rand() * 18);
      const [wx, wz] = curveOffset(rawZ, lat);
      const s = 0.6 + rand() * 0.9;
      const color = BUSH_PALETTE[Math.floor(rand() * 5)];

      bushesList.push({
        x: wx,
        y: (s * 0.7) / 2,
        z: wz,
        scaleX: s * (0.85 + rand() * 0.3),
        scaleY: s * (0.7 + rand() * 0.35),
        scaleZ: s * (0.85 + rand() * 0.3),
        rotX: (rand() - 0.5) * 0.25,
        rotY: rand() * Math.PI * 2,
        rotZ: (rand() - 0.5) * 0.25,
        color,
      });
    }

    // 3. Small mossy rocks lining the trail border
    for (let i = 0; i < 50; i++) {
      const rawZ = startZ - (i / 50) * totalZ + (rand() - 0.5) * 3.0;
      const side = rand() < 0.5 ? -1 : 1;
      const lat = side * (PATH_WIDTH / 2 + 0.15 + rand() * 1.4);
      const [wx, wz] = curveOffset(rawZ, lat);
      const sx = 0.22 + rand() * 0.4;
      const sy = 0.14 + rand() * 0.25;
      const sz = 0.22 + rand() * 0.4;
      const color = ROCK_PALETTE[Math.floor(rand() * ROCK_PALETTE.length)];

      rocksList.push({
        x: wx,
        y: sy * 0.5,
        z: wz,
        scaleX: sx,
        scaleY: sy,
        scaleZ: sz,
        rotX: rand() * Math.PI,
        rotY: rand() * Math.PI * 2,
        rotZ: rand() * Math.PI,
        color,
      });
    }

    // 4. Wild forest mushrooms in small clumps along the verge
    for (let i = 0; i < 30; i++) {
      const rawZ = startZ - rand() * (totalZ - 10);
      const side = rand() < 0.5 ? -1 : 1;
      const lat = side * (PATH_WIDTH / 2 + 0.45 + rand() * 1.8);
      const [wx, wz] = curveOffset(rawZ, lat);
      const x = wx;
      const z = wz;

      mushroomList.push({
        x,
        y: 0,
        z,
        scale: 0.18 + rand() * 0.16,
        rotY: rand() * Math.PI * 2,
      });
    }

    return { bushes: bushesList, rocks: rocksList, mushrooms: mushroomList };
  }, []);

  return (
    <group>
      {/* Low-poly instanced bushes */}
      <Instances limit={bushes.length} range={bushes.length}>
        <dodecahedronGeometry args={[0.9, 0]} />
        <meshStandardMaterial flatShading roughness={0.9} />
        {bushes.map((b, i) => (
          <Instance
            key={`bush-${i}`}
            position={[b.x, b.y, b.z]}
            rotation={[b.rotX, b.rotY, b.rotZ]}
            scale={[b.scaleX, b.scaleY, b.scaleZ]}
            color={b.color}
          />
        ))}
      </Instances>

      {/* Low-poly instanced rocks */}
      <Instances limit={rocks.length} range={rocks.length}>
        <dodecahedronGeometry args={[0.8, 0]} />
        <meshStandardMaterial flatShading roughness={0.95} />
        {rocks.map((r, i) => (
          <Instance
            key={`rock-${i}`}
            position={[r.x, r.y, r.z]}
            rotation={[r.rotX, r.rotY, r.rotZ]}
            scale={[r.scaleX, r.scaleY, r.scaleZ]}
            color={r.color}
          />
        ))}
      </Instances>

      {/* Wild forest mushrooms */}
      <group>
        {mushrooms.map((m, i) => (
          <group
            key={`mush-${i}`}
            position={[m.x, m.y, m.z]}
            rotation={[0, m.rotY, 0]}
            scale={m.scale}
          >
            {/* Stem */}
            <mesh position={[0, 0.4, 0]}>
              <cylinderGeometry args={[0.12, 0.16, 0.8, 5]} />
              <meshStandardMaterial color="#E8E2D0" flatShading roughness={0.8} />
            </mesh>
            {/* Cap */}
            <mesh position={[0, 0.8, 0]}>
              <coneGeometry args={[0.45, 0.45, 6]} />
              <meshStandardMaterial color="#E53927" flatShading roughness={0.6} />
            </mesh>
            {/* Tiny accent cap */}
            <mesh position={[0.25, 0.25, 0.1]} scale={0.65}>
              <coneGeometry args={[0.38, 0.35, 5]} />
              <meshStandardMaterial color="#F5B726" flatShading roughness={0.6} />
            </mesh>
          </group>
        ))}
      </group>
    </group>
  );
}
