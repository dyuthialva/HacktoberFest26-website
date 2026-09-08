'use client';

import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { CLEARING_Z } from './ForestScene';

interface PhoenixProps {
  progressRef: React.MutableRefObject<number>;
}

export default function Phoenix({ progressRef }: PhoenixProps) {
  const phoenixGroupRef = useRef<THREE.Group>(null);
  const leftWingRef = useRef<THREE.Group>(null);
  const rightWingRef = useRef<THREE.Group>(null);
  const tailGroupRef = useRef<THREE.Group>(null);
  const auraLightRef = useRef<THREE.PointLight>(null);
  const embersGroupRef = useRef<THREE.Group>(null);

  const PHOENIX_COLORS = {
    crest: '#FFF07C',
    head: '#FF9500',
    body: '#E53927',
    wingInner: '#E53927',
    wingMid: '#FF6F00',
    wingOuter: '#FFB703',
    wingTips: '#FFF3B0',
    tailRoot: '#E53927',
    tailTip: '#FFD166',
    glow: '#FF7A00',
  };

  const emberSeeds = useMemo(() => {
    return Array.from({ length: 20 }, (_, i) => ({
      offsetZ: -0.6 - (i * 0.32),
      spreadX: Math.sin(i * 1.7) * 0.45,
      spreadY: Math.cos(i * 1.3) * 0.3,
      scale: 0.08 + Math.sin(i) * 0.04,
      speed: 1.5 + (i % 5) * 0.4,
      phase: i * 0.6,
      color: i % 3 === 0 ? '#FFF3B0' : i % 2 === 0 ? '#FFB703' : '#FF5400',
    }));
  }, []);

  useFrame(({ clock }) => {
    if (!phoenixGroupRef.current) return;

    const t = clock.getElapsedTime();
    const p = progressRef.current;

    const currentCamZ = 26 + (-132 - 26) * p;
    const clearingBlend = THREE.MathUtils.smoothstep(p, 0.65, 0.95);

    const flightAngle = t * 0.55;
    const pathRadiusX = THREE.MathUtils.lerp(4.2, 17, clearingBlend);
    const pathRadiusZ = THREE.MathUtils.lerp(5.5, 17, clearingBlend);

    const targetX = Math.sin(flightAngle) * pathRadiusX;
    const targetY = THREE.MathUtils.lerp(
      6.2 + Math.sin(t * 1.1) * 1.2,
      13.5 + Math.sin(t * 0.8) * 1.8,
      clearingBlend
    );
    const targetZ =
      THREE.MathUtils.lerp(currentCamZ - 17, CLEARING_Z + 10, clearingBlend) +
      Math.cos(flightAngle) * pathRadiusZ;

    phoenixGroupRef.current.position.x += (targetX - phoenixGroupRef.current.position.x) * 0.08;
    phoenixGroupRef.current.position.y += (targetY - phoenixGroupRef.current.position.y) * 0.08;
    phoenixGroupRef.current.position.z += (targetZ - phoenixGroupRef.current.position.z) * 0.08;

    const dx = Math.cos(flightAngle) * pathRadiusX;
    const dz = -Math.sin(flightAngle) * pathRadiusZ;
    const yaw = Math.atan2(dx, dz);
    phoenixGroupRef.current.rotation.y = yaw;

    const bank = -Math.sin(flightAngle) * 0.45;
    phoenixGroupRef.current.rotation.z = bank;
    phoenixGroupRef.current.rotation.x = Math.cos(t * 0.9) * 0.12;

    const flapCycle = Math.sin(t * 3.5);
    const wingAngle = flapCycle * 0.55;

    if (leftWingRef.current) {
      leftWingRef.current.rotation.z = wingAngle;
      leftWingRef.current.rotation.y = -Math.abs(flapCycle) * 0.12;
    }
    if (rightWingRef.current) {
      rightWingRef.current.rotation.z = -wingAngle;
      rightWingRef.current.rotation.y = Math.abs(flapCycle) * 0.12;
    }

    if (tailGroupRef.current) {
      tailGroupRef.current.children.forEach((ribbon, idx) => {
        const wave = Math.sin(t * 4.2 - idx * 0.8) * 0.35;
        const sideWave = Math.cos(t * 3.2 - idx * 0.6) * 0.25;
        ribbon.rotation.x = wave;
        ribbon.rotation.y = sideWave;
      });
    }

    if (auraLightRef.current) {
      auraLightRef.current.intensity = 14 + Math.sin(t * 5) * 5;
    }

    if (embersGroupRef.current) {
      embersGroupRef.current.children.forEach((ember, i) => {
        const s = emberSeeds[i];
        ember.position.y = s.spreadY + Math.sin(t * s.speed + s.phase) * 0.3;
        ember.position.x = s.spreadX + Math.cos(t * s.speed * 0.8 + s.phase) * 0.35;
        ember.position.z = s.offsetZ - ((t * 2 + s.phase) % 5);
        const scale = s.scale * (1 + 0.35 * Math.sin(t * 6 + s.phase));
        ember.scale.set(scale, scale, scale);
      });
    }
  });

  return (
    <group ref={phoenixGroupRef} position={[0, 10, 0]}>
      <pointLight
        ref={auraLightRef}
        color={PHOENIX_COLORS.glow}
        intensity={16}
        distance={30}
        decay={2}
      />

      {/* Torso */}
      <mesh position={[0, 0, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <coneGeometry args={[0.5, 2.2, 6]} />
        <meshStandardMaterial
          color={PHOENIX_COLORS.body}
          emissive="#7A1207"
          emissiveIntensity={0.6}
          flatShading
          roughness={0.4}
        />
      </mesh>

      {/* Head & Neck */}
      <group position={[0, 0.3, 1.1]} rotation={[-0.2, 0, 0]}>
        <mesh position={[0, 0.15, 0.35]}>
          <dodecahedronGeometry args={[0.28, 0]} />
          <meshStandardMaterial
            color={PHOENIX_COLORS.head}
            emissive="#FF7700"
            emissiveIntensity={0.7}
            flatShading
          />
        </mesh>
        <mesh position={[0, 0.06, 0.7]} rotation={[Math.PI / 2, 0, 0]}>
          <coneGeometry args={[0.1, 0.48, 4]} />
          <meshStandardMaterial
            color={PHOENIX_COLORS.crest}
            emissive="#FFAA00"
            emissiveIntensity={0.9}
            flatShading
          />
        </mesh>
        <mesh position={[0, 0.45, 0.15]} rotation={[-0.6, 0, 0]}>
          <coneGeometry args={[0.16, 0.85, 4]} />
          <meshStandardMaterial
            color={PHOENIX_COLORS.crest}
            emissive="#FFDD00"
            emissiveIntensity={1.2}
            flatShading
          />
        </mesh>
      </group>

      {/* Left Wing */}
      <group ref={leftWingRef} position={[-0.3, 0.12, 0.15]}>
        <mesh position={[-1.0, 0, 0]} rotation={[0, 0.15, 0]}>
          <boxGeometry args={[1.6, 0.08, 0.75]} />
          <meshStandardMaterial
            color={PHOENIX_COLORS.wingInner}
            emissive="#991B1E"
            emissiveIntensity={0.6}
            flatShading
          />
        </mesh>
        <mesh position={[-2.1, -0.02, -0.1]} rotation={[0, 0.3, 0]}>
          <boxGeometry args={[1.3, 0.06, 0.6]} />
          <meshStandardMaterial
            color={PHOENIX_COLORS.wingMid}
            emissive="#D45A00"
            emissiveIntensity={0.8}
            flatShading
          />
        </mesh>
        <mesh position={[-3.0, -0.04, -0.25]} rotation={[0, 0.45, 0]}>
          <boxGeometry args={[1.1, 0.05, 0.5]} />
          <meshStandardMaterial
            color={PHOENIX_COLORS.wingOuter}
            emissive="#FF9900"
            emissiveIntensity={1.1}
            flatShading
          />
        </mesh>
        <mesh position={[-3.7, -0.06, -0.4]} rotation={[0, 0.6, -0.1]}>
          <coneGeometry args={[0.18, 0.95, 4]} />
          <meshStandardMaterial
            color={PHOENIX_COLORS.wingTips}
            emissive="#FFDF00"
            emissiveIntensity={1.4}
            flatShading
          />
        </mesh>
      </group>

      {/* Right Wing */}
      <group ref={rightWingRef} position={[0.3, 0.12, 0.15]}>
        <mesh position={[1.0, 0, 0]} rotation={[0, -0.15, 0]}>
          <boxGeometry args={[1.6, 0.08, 0.75]} />
          <meshStandardMaterial
            color={PHOENIX_COLORS.wingInner}
            emissive="#991B1E"
            emissiveIntensity={0.6}
            flatShading
          />
        </mesh>
        <mesh position={[2.1, -0.02, -0.1]} rotation={[0, -0.3, 0]}>
          <boxGeometry args={[1.3, 0.06, 0.6]} />
          <meshStandardMaterial
            color={PHOENIX_COLORS.wingMid}
            emissive="#D45A00"
            emissiveIntensity={0.8}
            flatShading
          />
        </mesh>
        <mesh position={[3.0, -0.04, -0.25]} rotation={[0, -0.45, 0]}>
          <boxGeometry args={[1.1, 0.05, 0.5]} />
          <meshStandardMaterial
            color={PHOENIX_COLORS.wingOuter}
            emissive="#FF9900"
            emissiveIntensity={1.1}
            flatShading
          />
        </mesh>
        <mesh position={[3.7, -0.06, -0.4]} rotation={[0, -0.6, 0.1]}>
          <coneGeometry args={[0.18, 0.95, 4]} />
          <meshStandardMaterial
            color={PHOENIX_COLORS.wingTips}
            emissive="#FFDF00"
            emissiveIntensity={1.4}
            flatShading
          />
        </mesh>
      </group>

      {/* Tail Ribbons */}
      <group ref={tailGroupRef} position={[0, -0.05, -1.0]}>
        <group position={[0, 0, 0]}>
          <mesh position={[0, 0, -1.0]} rotation={[0.1, 0, 0]}>
            <boxGeometry args={[0.26, 0.04, 1.9]} />
            <meshStandardMaterial
              color={PHOENIX_COLORS.tailRoot}
              emissive="#C0392B"
              emissiveIntensity={0.8}
              flatShading
            />
          </mesh>
          <mesh position={[0, -0.16, -2.4]} rotation={[0.2, 0, 0]}>
            <coneGeometry args={[0.22, 1.6, 4]} />
            <meshStandardMaterial
              color={PHOENIX_COLORS.tailTip}
              emissive="#FFD700"
              emissiveIntensity={1.4}
              flatShading
            />
          </mesh>
        </group>
        <group position={[-0.28, 0, 0]}>
          <mesh position={[-0.18, -0.15, -1.8]} rotation={[0.18, 0.2, -0.12]}>
            <coneGeometry args={[0.18, 1.5, 4]} />
            <meshStandardMaterial
              color={PHOENIX_COLORS.tailTip}
              emissive="#FFB703"
              emissiveIntensity={1.2}
              flatShading
            />
          </mesh>
        </group>
        <group position={[0.28, 0, 0]}>
          <mesh position={[0.18, -0.15, -1.8]} rotation={[0.18, -0.2, 0.12]}>
            <coneGeometry args={[0.18, 1.5, 4]} />
            <meshStandardMaterial
              color={PHOENIX_COLORS.tailTip}
              emissive="#FFB703"
              emissiveIntensity={1.2}
              flatShading
            />
          </mesh>
        </group>
      </group>

      {/* Embers */}
      <group ref={embersGroupRef}>
        {emberSeeds.map((s, idx) => (
          <mesh key={`ember-${idx}`} position={[s.spreadX, s.spreadY, s.offsetZ]}>
            <dodecahedronGeometry args={[1, 0]} />
            <meshBasicMaterial color={s.color} />
          </mesh>
        ))}
      </group>
    </group>
  );
}
