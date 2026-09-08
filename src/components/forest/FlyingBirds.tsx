'use client';

import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

// ── CUSTOM BIRD BODY GEOMETRY ─────────────────────────────────────────────
// Slim elongated diamond body — replaces the boxy cone
function createBodyGeom() {
  const g = new THREE.BufferGeometry();
  // Vertices: nose(front), belly, tail, top, left, right
  const v = new Float32Array([
    // Front half — dorsal & sides
     0,    0,     0.52,   // 0 nose
     0.12, 0.04,  0.18,   // 1 right-shoulder
     0,    0.10,  0,      // 2 top-back
    -0.12, 0.04,  0.18,   // 3 left-shoulder
     0,    -0.06, 0.18,   // 4 belly
    // Tail
     0,    0.02, -0.5,    // 5 tail
  ]);
  const idx = new Uint16Array([
    0,1,2, 0,2,3, 0,4,1, 0,3,4, // nose tip + shoulders
    1,2,5, 2,3,5, 1,5,4, 3,4,5, // sides to tail
  ]);
  g.setAttribute('position', new THREE.BufferAttribute(v, 3));
  g.setIndex(new THREE.BufferAttribute(idx, 1));
  g.computeVertexNormals();
  return g;
}

// ── CUSTOM WING GEOMETRY ──────────────────────────────────────────────────
// Single swept wing half — origin at body attachment point
// +X is wing-tip direction (will be mirrored for left)
function createWingGeom() {
  const g = new THREE.BufferGeometry();
  //  root-front, root-back, mid-tip, outer-tip
  const v = new Float32Array([
    0,    0,     0.18,   // 0 root front (near body)
    0,    0,    -0.12,   // 1 root back
    1.0,  0.02,  0.28,   // 2 mid forward sweep
    1.85, 0.04,  0.12,   // 3 outer tip-forward
    1.75, 0.03, -0.08,   // 4 outer tip-back
    0.9,  0.01, -0.18,   // 5 mid trailing edge
  ]);
  const idx = new Uint16Array([
    0,2,1, 1,2,5, 2,3,4, 2,4,5, // wing surface
    // back faces for double-sided silhouette
    1,2,0, 5,2,1, 4,3,2, 5,4,2,
  ]);
  g.setAttribute('position', new THREE.BufferAttribute(v, 3));
  g.setIndex(new THREE.BufferAttribute(idx, 1));
  g.computeVertexNormals();
  return g;
}

// ── REUSABLE GEOMS ────────────────────────────────────────────────────────
let _bodyGeom: THREE.BufferGeometry | null = null;
let _wingGeom: THREE.BufferGeometry | null = null;

function getBodyGeom() { return (_bodyGeom ??= createBodyGeom()); }
function getWingGeom() { return (_wingGeom ??= createWingGeom()); }

// ── SINGLE BIRD COMPONENT ─────────────────────────────────────────────────
interface BirdDef {
  center:    [number, number, number];
  radiusX:   number;
  radiusZ:   number;
  height:    number;
  orbitSpeed:number;
  phase:     number;
  flapSpeed: number;
  flapAmp:   number;     // max flap angle radians
  scale:     number;
  color:     string;
}

function Bird({ center, radiusX, radiusZ, height, orbitSpeed, phase, flapSpeed, flapAmp, scale, color }: BirdDef) {
  const bodyRef  = useRef<THREE.Group>(null);
  const leftRef  = useRef<THREE.Group>(null);
  const rightRef = useRef<THREE.Group>(null);
  const matRef   = useRef<THREE.MeshStandardMaterial>(null);

  useFrame(({ clock }) => {
    const t   = clock.getElapsedTime();
    const orb = t * orbitSpeed + phase;

    // Orbit position
    const x = center[0] + Math.sin(orb) * radiusX;
    const z = center[2] + Math.cos(orb) * radiusZ;
    const y = height + Math.sin(orb * 1.7) * 0.9;

    if (bodyRef.current) {
      bodyRef.current.position.set(x, y, z);

      // Align body to flight direction (tangent to orbit)
      const dx = Math.cos(orb) * radiusX;
      const dz = -Math.sin(orb) * radiusZ;
      bodyRef.current.rotation.y = Math.atan2(dx, dz);
      bodyRef.current.rotation.z = -Math.sin(orb) * 0.18; // gentle bank
    }

    // Wing flap — independent sinusoidal
    const flap = Math.sin(t * flapSpeed + phase * 2.7) * flapAmp;
    if (leftRef.current)  leftRef.current.rotation.z  =  flap;
    if (rightRef.current) rightRef.current.rotation.z = -flap;
  });

  const bGeom = useMemo(() => getBodyGeom(), []);
  const wGeom = useMemo(() => getWingGeom(), []);

  return (
    <group ref={bodyRef} scale={scale}>
      {/* Body */}
      <mesh geometry={bGeom}>
        <meshStandardMaterial ref={matRef} color={color} flatShading roughness={0.65} />
      </mesh>

      {/* Right wing — rotates around +X axis at its attachment point */}
      <group ref={rightRef} position={[0.13, 0.02, 0.08]}>
        <mesh geometry={wGeom}>
          <meshStandardMaterial color={color} flatShading roughness={0.65} />
        </mesh>
      </group>

      {/* Left wing — mirror of right via negative X scale */}
      <group ref={leftRef} position={[-0.13, 0.02, 0.08]} scale={[-1, 1, 1]}>
        <mesh geometry={wGeom}>
          <meshStandardMaterial color={color} flatShading roughness={0.65} />
        </mesh>
      </group>
    </group>
  );
}

// ── FLOCK CONFIG ──────────────────────────────────────────────────────────
const FLOCK: BirdDef[] = [
  // Group 1 — mid-walk canopy (z ≈ -38)
  { center:[-8,0,-38], radiusX:15, radiusZ:20, height:12.0, orbitSpeed:0.32, phase:0.00, flapSpeed:6.8, flapAmp:0.44, scale:0.80, color:'#283c34' },
  { center:[-6,0,-35], radiusX:16, radiusZ:21, height:12.6, orbitSpeed:0.32, phase:0.28, flapSpeed:7.1, flapAmp:0.40, scale:0.74, color:'#344b42' },
  { center:[-10,0,-41],radiusX:14, radiusZ:19, height:12.3, orbitSpeed:0.31, phase:0.55, flapSpeed:6.5, flapAmp:0.48, scale:0.70, color:'#24362f' },

  // Group 2 — deeper walk silhouette (z ≈ -65)
  { center:[10,0,-65],  radiusX:20, radiusZ:26, height:13.5, orbitSpeed:0.26, phase:1.60, flapSpeed:6.2, flapAmp:0.42, scale:0.85, color:'#3b5248' },
  { center:[12,0,-62],  radiusX:21, radiusZ:27, height:14.1, orbitSpeed:0.26, phase:1.90, flapSpeed:6.4, flapAmp:0.38, scale:0.78, color:'#2d433b' },

  // Single solitary high-flier (z ≈ -50)
  { center:[0, 0,-50],  radiusX:28, radiusZ:12, height:16.0, orbitSpeed:0.18, phase:0.80, flapSpeed:4.8, flapAmp:0.35, scale:1.05, color:'#1e2e28' },
];

export default function FlyingBirds() {
  return (
    <group>
      {FLOCK.map((b, i) => <Bird key={`bird-${i}`} {...b} />)}
    </group>
  );
}
