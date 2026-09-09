'use client';

import { useRef, useMemo, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import { useGLTF, useAnimations } from '@react-three/drei';
import * as THREE from 'three';
import { PATH_CURVE } from './ForestCurve';

interface PhoenixProps {
  progressRef: React.MutableRefObject<number>;
}

export default function Phoenix({ progressRef }: PhoenixProps) {
  const phoenixGroupRef = useRef<THREE.Group>(null);
  const auraLightRef = useRef<THREE.PointLight>(null);
  const embersGroupRef = useRef<THREE.Group>(null);

  // Load GLTF model and extract animations
  const { scene, animations } = useGLTF('/models/phoenix/scene.gltf');
  const { actions } = useAnimations(animations, phoenixGroupRef);

  // Play default animation
  useEffect(() => {
    if (actions && Object.keys(actions).length > 0) {
      const firstClipName = Object.keys(actions)[0];
      actions[firstClipName]?.reset().fadeIn(0.5).play();
    }
  }, [actions]);

  // Particle seeds for ember trail
  const emberSeeds = useMemo(() => {
    return Array.from({ length: 20 }, (_, i) => ({
      offsetZ: -0.6 - i * 0.32,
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

    // 1. Calculate path trajectory ahead of user scroll position
    const lookAheadU = Math.min(p + 0.08, 1.0);
    const pathPoint = PATH_CURVE.getPointAt(lookAheadU);
    const pathTangent = PATH_CURVE.getTangentAt(lookAheadU);

    // 2. ADJUSTED ALTITUDE: Raised path offset to +4.5 for ideal clearance
    const targetY = pathPoint.y + 4.5 + Math.sin(t * 1.2) * 1.0;
    const targetX = pathPoint.x + Math.sin(t * 0.6) * 1.4;
    const targetZ = pathPoint.z;

    // Smooth movement interpolation
    phoenixGroupRef.current.position.x += (targetX - phoenixGroupRef.current.position.x) * 0.08;
    phoenixGroupRef.current.position.y += (targetY - phoenixGroupRef.current.position.y) * 0.08;
    phoenixGroupRef.current.position.z += (targetZ - phoenixGroupRef.current.position.z) * 0.08;

    // 3. Orient Phoenix along trajectory curve tangent
    const yaw = Math.atan2(pathTangent.x, pathTangent.z) + Math.PI;
    phoenixGroupRef.current.rotation.y = yaw;
    phoenixGroupRef.current.rotation.z = -pathTangent.x * 0.55;
    phoenixGroupRef.current.rotation.x = Math.cos(t * 0.9) * 0.1;

    // Bank into trajectory curves smoothly
    const bank = -pathTangent.x * 0.55;
    phoenixGroupRef.current.rotation.z = bank;
    phoenixGroupRef.current.rotation.x = Math.cos(t * 0.9) * 0.1;

    // 4. Wing Flap Dynamics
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

    // 5. Tail Wave Dynamics
    if (tailGroupRef.current) {
      tailGroupRef.current.children.forEach((ribbon, idx) => {
        const wave = Math.sin(t * 4.2 - idx * 0.8) * 0.35;
        const sideWave = Math.cos(t * 3.2 - idx * 0.6) * 0.25;
        ribbon.rotation.x = wave;
        ribbon.rotation.y = sideWave;
      });
    }

    // 6. Light & Particles
    if (auraLightRef.current) {
      auraLightRef.current.intensity = 14 + Math.sin(t * 5) * 5;
    }

    // Embers Animation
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
    <group ref={phoenixGroupRef} position={[0, 4.5, 0]}>
      <pointLight
        ref={auraLightRef}
        color="#FF7A00"
        intensity={16}
        distance={30}
        decay={2}
      />

      {/* Phoenix GLTF model */}
      <primitive object={scene} scale={1.5} rotation={[0, Math.PI, 0]} />

      {/* Ember Particle Trail */}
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

useGLTF.preload('/models/phoenix/scene.gltf');