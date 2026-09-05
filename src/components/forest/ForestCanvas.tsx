'use client';

import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { audioManager } from './AudioManager';

interface ForestCanvasProps {
  progress: number; // 0.0 to 1.0
  velocity: number;
  mousePos: { x: number; y: number };
}

export const ForestCanvas: React.FC<ForestCanvasProps> = ({
  progress,
  velocity,
  mousePos,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const stateRef = useRef({
    progress: 0,
    velocity: 0,
    mousePos: { x: 0, y: 0 },
    cameraBobTime: 0,
  });

  useEffect(() => {
    stateRef.current.progress = progress;
    stateRef.current.velocity = velocity;
    stateRef.current.mousePos = mousePos;
  }, [progress, velocity, mousePos]);

  useEffect(() => {
    if (!containerRef.current) return;
    const container = containerRef.current;

    // --- SCENE SETUP ---
    const scene = new THREE.Scene();
    const primaryFogColor = new THREE.Color('#10201D');
    const midFogColor = new THREE.Color('#3D5F58');
    const clearingFogColor = new THREE.Color('#4E7870');
    scene.background = primaryFogColor.clone();
    
    // Atmospheric volumetric fog
    const sceneFog = new THREE.FogExp2(primaryFogColor.getHex(), 0.016);
    scene.fog = sceneFog;

    // --- CAMERA ---
    const camera = new THREE.PerspectiveCamera(
      62,
      container.clientWidth / container.clientHeight,
      0.1,
      1000
    );

    // --- RENDERER ---
    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      powerPreference: 'high-performance',
      alpha: false,
    });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    renderer.shadowMap.enabled = false;
    container.appendChild(renderer.domElement);

    // --- 3D ORGANIC WINDING SPLINE TRAIL ---
    // Defined with organic bends, elevation rises/dips, and sightline breaks
    const splinePoints = [
      new THREE.Vector3(0, 0.0, 12),       // Entrance: straight misty opening
      new THREE.Vector3(-4.5, 0.4, -20),   // Curves LEFT, climbs slight elevation
      new THREE.Vector3(-10.5, 1.1, -55),  // Sharp turn around tree cluster, cresting ridge
      new THREE.Vector3(-6.2, 0.7, -95),   // HOME destination: widens slightly into clearing
      new THREE.Vector3(2.5, 0.2, -135),   // Bends RIGHT across gentle valley dip
      new THREE.Vector3(9.8, -0.3, -180),  // Deep RIGHT bend hidden behind dense pine grove
      new THREE.Vector3(5.5, 0.5, -225),   // ABOUT destination: secluded mossy alcove
      new THREE.Vector3(-3.0, 0.9, -270),  // Curves LEFT over rising mossy bank, TIMELINE 1
      new THREE.Vector3(-11.0, 0.3, -315), // Deep S-BEND around ancient boulder, TIMELINE 2 & 3
      new THREE.Vector3(-4.0, -0.4, -360), // Slopes downward into misty hollow, TIMELINE 4
      new THREE.Vector3(5.0, 0.2, -405),   // Final bend rounding the dense tree line
      new THREE.Vector3(0, 0.0, -455),     // Enters wide open Clearing
    ];

    const pathSpline = new THREE.CatmullRomCurve3(splinePoints, false, 'centripetal', 0.5);

    // Helper to get trail center position & elevation at any Z
    const getPathInfoAtDistance = (u: number) => {
      const clampedU = Math.max(0, Math.min(u, 1));
      const pt = pathSpline.getPointAt(clampedU);
      const tangent = pathSpline.getTangentAt(clampedU);
      return { pt, tangent };
    };

    // --- LIGHTING SYSTEM ---
    const ambientLight = new THREE.AmbientLight('#26443E', 1.5);
    scene.add(ambientLight);

    // Directional moon god-rays through trees
    const moonLight = new THREE.DirectionalLight('#8BB2DE', 2.4);
    moonLight.position.set(30, 50, 15);
    scene.add(moonLight);

    const fillLight = new THREE.DirectionalLight('#3D5F58', 1.0);
    fillLight.position.set(-35, 30, -60);
    scene.add(fillLight);

    // Milestone glowing lights positioned organically at trail bends
    const homeLight = new THREE.PointLight('#8BB2DE', 3.8, 38);
    homeLight.position.set(-4.5, 3.5, -95);
    scene.add(homeLight);

    const aboutLight = new THREE.PointLight('#E97B77', 3.2, 36);
    aboutLight.position.set(7.5, 3.0, -225);
    scene.add(aboutLight);

    const timelineLight1 = new THREE.PointLight('#8BB2DE', 3.0, 30);
    timelineLight1.position.set(-1.5, 2.8, -270);
    scene.add(timelineLight1);

    const timelineLight2 = new THREE.PointLight('#E53927', 3.6, 32);
    timelineLight2.position.set(-12.5, 2.8, -315);
    scene.add(timelineLight2);

    const clearingLight = new THREE.PointLight('#F7F7F2', 4.5, 90);
    clearingLight.position.set(0, 14, -450);
    scene.add(clearingLight);

    // --- ORGANIC GROUND TERRAIN ---
    // High-resolution uneven ground with hills and dips hugging the organic spline
    const terrainWidth = 180;
    const terrainLength = 580;
    const terrainSegmentsX = 100;
    const terrainSegmentsZ = 240;
    const terrainGeo = new THREE.PlaneGeometry(terrainWidth, terrainLength, terrainSegmentsX, terrainSegmentsZ);
    terrainGeo.rotateX(-Math.PI / 2);
    terrainGeo.translate(0, 0, -230);

    const terrainPos = terrainGeo.attributes.position;
    for (let i = 0; i < terrainPos.count; i++) {
      const vx = terrainPos.getX(i);
      const vz = terrainPos.getZ(i);

      // Map Z (-470 to 10) to spline progress u (1 to 0)
      const u = Math.max(0, Math.min((12 - vz) / 467, 1));
      const splinePt = pathSpline.getPointAt(u);

      // Distance from organic trail center
      const distFromTrail = Math.hypot(vx - splinePt.x, vz - splinePt.z);

      // Multi-octave natural terrain hills
      let hillHeight = 0;
      if (distFromTrail > 3.0) {
        const hillNoise1 = Math.sin(vx * 0.08) * Math.cos(vz * 0.04) * 2.8;
        const hillNoise2 = Math.sin(vx * 0.03 + vz * 0.025) * 3.8;
        const hillNoise3 = Math.cos(vx * 0.15 + vz * 0.1) * 0.8;
        const blend = Math.min((distFromTrail - 3.0) / 6.0, 1.0);
        hillHeight = (hillNoise1 + hillNoise2 + hillNoise3) * blend;
      }

      // Trail base elevation matching spline Y
      const baseElevation = splinePt.y - 0.15;
      terrainPos.setY(i, baseElevation + hillHeight);
    }
    terrainGeo.computeVertexNormals();

    const terrainMat = new THREE.MeshStandardMaterial({
      color: 0x10201D,
      roughness: 0.95,
      metalness: 0.05,
      flatShading: true,
    });
    const terrainMesh = new THREE.Mesh(terrainGeo, terrainMat);
    scene.add(terrainMesh);

    // --- ORGANIC TRAIL RIBBON (CUSTOM MESH FOLLOWING THE SPLINE) ---
    // Extruded organic path ribbon with variable width and natural irregularities
    const pathSamples = 300;
    const pathRibbonGeo = new THREE.BufferGeometry();
    const ribbonPositions = new Float32Array((pathSamples + 1) * 2 * 3);
    const ribbonUvs = new Float32Array((pathSamples + 1) * 2 * 2);
    const ribbonIndices: number[] = [];

    const up = new THREE.Vector3(0, 1, 0);

    for (let i = 0; i <= pathSamples; i++) {
      const u = i / pathSamples;
      const pt = pathSpline.getPointAt(u);
      const tangent = pathSpline.getTangentAt(u);
      const normal = new THREE.Vector3().crossVectors(tangent, up).normalize();

      // Organic variable path width: narrows to 2.4m in dense turns, widens to 5m in open spots
      const isDestination = Math.abs(u - 0.22) < 0.06 || Math.abs(u - 0.48) < 0.06 || u > 0.85;
      const width = isDestination ? 4.8 : 2.6 + Math.sin(u * 28) * 0.4;

      const leftPt = new THREE.Vector3().copy(pt).addScaledVector(normal, -width / 2);
      const rightPt = new THREE.Vector3().copy(pt).addScaledVector(normal, width / 2);

      leftPt.y += 0.06;
      rightPt.y += 0.06;

      const idx = i * 2;
      ribbonPositions[idx * 3] = leftPt.x;
      ribbonPositions[idx * 3 + 1] = leftPt.y;
      ribbonPositions[idx * 3 + 2] = leftPt.z;

      ribbonPositions[(idx + 1) * 3] = rightPt.x;
      ribbonPositions[(idx + 1) * 3 + 1] = rightPt.y;
      ribbonPositions[(idx + 1) * 3 + 2] = rightPt.z;

      ribbonUvs[idx * 2] = 0;
      ribbonUvs[idx * 2 + 1] = u * 20;

      ribbonUvs[(idx + 1) * 2] = 1;
      ribbonUvs[(idx + 1) * 2 + 1] = u * 20;

      if (i < pathSamples) {
        ribbonIndices.push(idx, idx + 1, idx + 2);
        ribbonIndices.push(idx + 1, idx + 3, idx + 2);
      }
    }

    pathRibbonGeo.setAttribute('position', new THREE.BufferAttribute(ribbonPositions, 3));
    pathRibbonGeo.setAttribute('uv', new THREE.BufferAttribute(ribbonUvs, 2));
    pathRibbonGeo.setIndex(ribbonIndices);
    pathRibbonGeo.computeVertexNormals();

    const pathRibbonMat = new THREE.MeshStandardMaterial({
      color: 0x1b3530, // Mossy dark teal dirt
      roughness: 0.9,
      metalness: 0.05,
    });
    const pathRibbonMesh = new THREE.Mesh(pathRibbonGeo, pathRibbonMat);
    scene.add(pathRibbonMesh);

    // --- ORGANIC TREES CLUSTERED AROUND THE WINDING TRAIL ---
    // Trees follow the spline curve with natural clusters, leaning angles, and branch overhangs
    const treeCount = 380;
    const trunkGeo = new THREE.CylinderGeometry(0.32, 0.75, 19, 7);
    const trunkMat = new THREE.MeshStandardMaterial({
      color: 0x0a1614,
      roughness: 0.92,
    });
    const trunkInstanced = new THREE.InstancedMesh(trunkGeo, trunkMat, treeCount);

    const foliageGeo = new THREE.ConeGeometry(4.0, 15, 7);
    const foliageMat = new THREE.MeshStandardMaterial({
      color: 0x152924,
      roughness: 0.88,
      flatShading: true,
    });
    const foliageInstanced = new THREE.InstancedMesh(foliageGeo, foliageMat, treeCount);

    const dummyTrunk = new THREE.Object3D();
    const dummyFoliage = new THREE.Object3D();

    let treeIdx = 0;
    // Generate trees in organic clusters along the spline
    for (let u = 0; u <= 1.0; u += 0.0035) {
      if (treeIdx >= treeCount) break;

      const pt = pathSpline.getPointAt(u);
      const tangent = pathSpline.getTangentAt(u);
      const normal = new THREE.Vector3().crossVectors(tangent, up).normalize();

      // Trees on left and right sides
      const isClearing = u > 0.88;
      const minOffset = isClearing ? 26 : 3.6; // Close framing along bends, opens at clearing

      // Place 2 to 3 trees per sample slice
      const treesInSlice = isClearing ? 1 : Math.random() > 0.35 ? 2 : 1;

      for (let t = 0; t < treesInSlice; t++) {
        if (treeIdx >= treeCount) break;

        const side = t === 0 ? (Math.random() > 0.5 ? 1 : -1) : (Math.random() > 0.5 ? 1 : -1);
        const dist = minOffset + Math.random() * 22;
        const treePos = new THREE.Vector3().copy(pt).addScaledVector(normal, side * dist);

        // Calculate ground elevation at tree location
        const uTree = Math.max(0, Math.min((12 - treePos.z) / 467, 1));
        const basePt = pathSpline.getPointAt(uTree);
        const distFromCenter = Math.hypot(treePos.x - basePt.x, treePos.z - basePt.z);
        let treeGroundY = basePt.y - 0.15;
        if (distFromCenter > 3.0) {
          const hill = Math.sin(treePos.x * 0.08) * Math.cos(treePos.z * 0.04) * 2.8 + Math.sin(treePos.x * 0.03 + treePos.z * 0.025) * 3.8;
          treeGroundY += hill * Math.min((distFromCenter - 3.0) / 6.0, 1.0);
        }

        const scaleY = 0.75 + Math.random() * 0.65;
        const treeHeight = 19 * scaleY;
        const trunkY = treeGroundY + treeHeight / 2 - 1.0;

        // Natural organic lean towards the path for foreground trees
        const leanAngle = (Math.random() - 0.5) * 0.16 + (side * -0.06); // Lean subtly inward

        dummyTrunk.position.set(treePos.x, trunkY, treePos.z);
        dummyTrunk.scale.set(1 + Math.random() * 0.3, scaleY, 1 + Math.random() * 0.3);
        dummyTrunk.rotation.y = Math.random() * Math.PI * 2;
        dummyTrunk.rotation.z = leanAngle;
        dummyTrunk.rotation.x = (Math.random() - 0.5) * 0.08;
        dummyTrunk.updateMatrix();
        trunkInstanced.setMatrixAt(treeIdx, dummyTrunk.matrix);

        dummyFoliage.position.set(treePos.x + Math.sin(leanAngle) * 5, trunkY + 4.5 * scaleY, treePos.z);
        dummyFoliage.scale.set(1 + Math.random() * 0.4, scaleY * 1.15, 1 + Math.random() * 0.4);
        dummyFoliage.rotation.y = Math.random() * Math.PI * 2;
        dummyFoliage.rotation.z = leanAngle * 1.2;
        dummyFoliage.updateMatrix();
        foliageInstanced.setMatrixAt(treeIdx, dummyFoliage.matrix);

        treeIdx++;
      }
    }

    trunkInstanced.instanceMatrix.needsUpdate = true;
    foliageInstanced.instanceMatrix.needsUpdate = true;
    scene.add(trunkInstanced);
    scene.add(foliageInstanced);

    // --- MISTY BOULDERS & ENVIRONMENTAL PROPS ALONG THE TRAIL ---
    // Mossy rocks placed at corners to physically justify trail curves
    const boulderCount = 45;
    const boulderGeo = new THREE.DodecahedronGeometry(1.4, 1);
    const boulderMat = new THREE.MeshStandardMaterial({
      color: 0x162622,
      roughness: 0.95,
      flatShading: true,
    });
    const boulderInstanced = new THREE.InstancedMesh(boulderGeo, boulderMat, boulderCount);
    const dummyBoulder = new THREE.Object3D();

    for (let b = 0; b < boulderCount; b++) {
      const u = (b / boulderCount) * 0.88 + 0.03;
      const pt = pathSpline.getPointAt(u);
      const tangent = pathSpline.getTangentAt(u);
      const normal = new THREE.Vector3().crossVectors(tangent, up).normalize();

      const side = b % 2 === 0 ? 1 : -1;
      const dist = 2.4 + Math.random() * 4.5; // right at the edge of the path bend
      const boulderPos = new THREE.Vector3().copy(pt).addScaledVector(normal, side * dist);
      boulderPos.y = pt.y + 0.4;

      dummyBoulder.position.copy(boulderPos);
      dummyBoulder.scale.set(1 + Math.random() * 0.8, 0.7 + Math.random() * 0.6, 1 + Math.random() * 0.8);
      dummyBoulder.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, Math.random() * Math.PI);
      dummyBoulder.updateMatrix();
      boulderInstanced.setMatrixAt(b, dummyBoulder.matrix);
    }
    boulderInstanced.instanceMatrix.needsUpdate = true;
    scene.add(boulderInstanced);

    // --- BIOLUMINESCENT SPORES & MIST PARTICLES ---
    const particleCount = 850;
    const particleGeo = new THREE.BufferGeometry();
    const particlePositions = new Float32Array(particleCount * 3);
    const particleColors = new Float32Array(particleCount * 3);

    const pColor1 = new THREE.Color('#8BB2DE'); // Powder blue
    const pColor2 = new THREE.Color('#E97B77'); // Coral
    const pColor3 = new THREE.Color('#F7F7F2'); // Cream

    for (let i = 0; i < particleCount; i++) {
      const u = Math.random();
      const pt = pathSpline.getPointAt(u);

      particlePositions[i * 3] = pt.x + (Math.random() - 0.5) * 36;
      particlePositions[i * 3 + 1] = pt.y + 0.5 + Math.random() * 8.5;
      particlePositions[i * 3 + 2] = pt.z + (Math.random() - 0.5) * 15;

      const choice = Math.random();
      const col = choice < 0.6 ? pColor1 : choice < 0.82 ? pColor3 : pColor2;
      particleColors[i * 3] = col.r;
      particleColors[i * 3 + 1] = col.g;
      particleColors[i * 3 + 2] = col.b;
    }

    particleGeo.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
    particleGeo.setAttribute('color', new THREE.BufferAttribute(particleColors, 3));

    const particleMat = new THREE.PointsMaterial({
      size: 0.32,
      vertexColors: true,
      transparent: true,
      opacity: 0.8,
      blending: THREE.AdditiveBlending,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // --- 3D MONOLITHS & BEACONS HIDDEN AROUND SPLINE BENDS ---
    const createMonolith = (x: number, y: number, z: number, colorHex: number, height: number = 3.6) => {
      const group = new THREE.Group();
      const geo = new THREE.OctahedronGeometry(0.85, 1);
      const mat = new THREE.MeshStandardMaterial({
        color: colorHex,
        emissive: colorHex,
        emissiveIntensity: 0.7,
        roughness: 0.2,
        metalness: 0.8,
      });
      const crystal = new THREE.Mesh(geo, mat);
      crystal.position.set(0, y + 1.3, 0);
      group.add(crystal);

      const pillarGeo = new THREE.BoxGeometry(0.65, height, 0.65);
      const pillarMat = new THREE.MeshStandardMaterial({
        color: 0x10201D,
        roughness: 0.9,
      });
      const pillar = new THREE.Mesh(pillarGeo, pillarMat);
      pillar.position.set(0, height / 2, 0);
      group.add(pillar);

      group.position.set(x, 0, z);
      scene.add(group);
      return { group, crystal };
    };

    const monoliths = [
      createMonolith(-4.5, 1.2, -95, 0x8bb2de, 3.2),  // Home: around bend 1
      createMonolith(7.5, 0.8, -225, 0xe97b77, 3.4),   // About: inside secluded alcove
      createMonolith(-1.5, 1.2, -270, 0x8bb2de, 2.8),  // Timeline 1: ridge crest
      createMonolith(-12.5, 0.8, -315, 0xe53927, 3.0), // Timeline 2: S-bend corner
      createMonolith(-2.5, 0.2, -360, 0x8bb2de, 2.6),  // Timeline 3: descent slope
    ];

    // --- RESIZE HANDLER ---
    const handleResize = () => {
      if (!container) return;
      const width = container.clientWidth;
      const height = container.clientHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };
    window.addEventListener('resize', handleResize);

    // --- RENDER & FIRST-PERSON TRAVERSAL LOOP ---
    let animationFrameId: number;
    let lastTime = performance.now();
    let currentU = 0;
    let currentLookTarget = new THREE.Vector3();
    let lastChimeProgress = -1;

    const render = () => {
      animationFrameId = requestAnimationFrame(render);
      const now = performance.now();
      const delta = Math.min((now - lastTime) / 1000, 0.1);
      lastTime = now;

      const p = stateRef.current.progress;
      const vel = stateRef.current.velocity;
      const mouse = stateRef.current.mousePos;

      // Map progress (0.0 to 0.94) to spline traversal progress (0.0 to 1.0)
      const clampedP = Math.min(Math.max(p, 0), 1);
      const targetU = Math.min(clampedP / 0.94, 1.0);

      // Smooth cinematic camera traversal lerp along the organic spline
      currentU += (targetU - currentU) * 0.16;

      // Get exact camera position on the winding path
      const splineInfo = getPathInfoAtDistance(currentU);
      const camBasePos = splineInfo.pt;
      const tangent = splineInfo.tangent;

      // Calculate look-ahead point along the curve (breaks line of sight around bends)
      // Look-ahead distance adapts smoothly so user gazes naturally into oncoming curves
      const lookAheadU = Math.min(currentU + 0.048, 1.0);
      const lookAheadInfo = getPathInfoAtDistance(lookAheadU);
      const rawLookTarget = lookAheadInfo.pt.clone();

      // Human walking head bob: sinusoidal oscillation tied to velocity
      const isWalking = Math.abs(vel) > 0.0001;
      if (isWalking && currentU < 0.98) {
        stateRef.current.cameraBobTime += Math.abs(vel) * delta * 24 + delta * 2;
        audioManager.setWalkingVelocity(vel);
      }

      const bobTime = stateRef.current.cameraBobTime;
      const bobAmount = Math.min(Math.abs(vel) * 4, 1.0) * (currentU < 0.95 ? 1 : 0.2);
      const bobY = Math.sin(bobTime * 6) * 0.07 * bobAmount;
      const bobX = Math.cos(bobTime * 3) * 0.04 * bobAmount;

      // First-person eye level height (1.7m)
      const eyeHeight = 1.7;
      camera.position.set(
        camBasePos.x + bobX,
        camBasePos.y + eyeHeight + bobY,
        camBasePos.z
      );

      // Mouse Parallax Gaze & look target smoothing
      rawLookTarget.x += mouse.x * 2.8;
      rawLookTarget.y += eyeHeight * 0.85 + mouse.y * 1.6;

      currentLookTarget.lerp(rawLookTarget, 0.18);
      camera.lookAt(currentLookTarget);

      // Subtle natural bank roll into curves
      const normalVector = new THREE.Vector3().crossVectors(tangent, up).normalize();
      const curveTilt = tangent.x * -0.06;
      camera.rotation.z = curveTilt + bobX * 0.2;

      // Volumetric Fog & Atmospheric transitions according to depth
      if (currentU < 0.20) {
        // Entrance: Thick mysterious dark fog
        sceneFog.density = 0.019 - currentU * 0.015;
        scene.background = primaryFogColor;
      } else if (currentU < 0.82) {
        // Mid-forest: Atmospheric muted teal
        const midT = (currentU - 0.20) / 0.62;
        sceneFog.density = 0.013 - midT * 0.004;
        sceneFog.color.lerpColors(primaryFogColor, midFogColor, midT);
      } else {
        // The Clearing: Fog recedes completely, warm cream light enters
        const clearT = Math.min((currentU - 0.82) / 0.18, 1.0);
        sceneFog.density = Math.max(0.009 - clearT * 0.006, 0.003);
        sceneFog.color.lerpColors(midFogColor, clearingFogColor, clearT);
        ambientLight.intensity = 1.5 + clearT * 1.3;
        moonLight.intensity = 2.4 + clearT * 1.6;
      }

      // Spore drift animation
      const pPositions = particleGeo.attributes.position.array as Float32Array;
      for (let i = 0; i < particleCount; i++) {
        pPositions[i * 3 + 1] += Math.sin(now * 0.001 + i) * 0.003;
        pPositions[i * 3] += Math.cos(now * 0.0008 + i) * 0.003;
      }
      particleGeo.attributes.position.needsUpdate = true;

      // Animate monolith crystals floating at bends
      monoliths.forEach((m, idx) => {
        m.crystal.rotation.y += 0.015 * (idx % 2 === 0 ? 1 : -1);
        m.crystal.rotation.x = Math.sin(now * 0.002 + idx) * 0.15;
        m.crystal.position.y = 1.3 + Math.sin(now * 0.003 + idx) * 0.15;
      });

      // Audio milestone triggers
      if (Math.abs(currentU - 0.15) < 0.03 && lastChimeProgress !== 1) {
        audioManager.playDiscoveryChime('blue');
        lastChimeProgress = 1;
      } else if (Math.abs(currentU - 0.45) < 0.03 && lastChimeProgress !== 2) {
        audioManager.playDiscoveryChime('coral');
        lastChimeProgress = 2;
      } else if (Math.abs(currentU - 0.75) < 0.03 && lastChimeProgress !== 3) {
        audioManager.playDiscoveryChime('blue');
        lastChimeProgress = 3;
      }

      renderer.render(scene, camera);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      renderer.dispose();
      terrainGeo.dispose();
      terrainMat.dispose();
      pathRibbonGeo.dispose();
      pathRibbonMat.dispose();
      trunkGeo.dispose();
      trunkMat.dispose();
      foliageGeo.dispose();
      foliageMat.dispose();
      boulderGeo.dispose();
      boulderMat.dispose();
      particleGeo.dispose();
      particleMat.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 w-full h-full pointer-events-none z-0"
      style={{ overflow: 'hidden' }}
    />
  );
};
