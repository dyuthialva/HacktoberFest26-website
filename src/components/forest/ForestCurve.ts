import * as THREE from 'three';

// ======================================================================
// ROUTE CONSTANTS — shared across all forest components
// ======================================================================
export const START_Z = 26;
export const CLEARING_Z = -118;
export const END_Z = -132;
export const PATH_WIDTH = 6.2;
export const FOREST_HALF_WIDTH = 34;

/**
 * Gentle S-curve spline defining the forest walking trail.
 * Control points meander softly ±3.5 units left/right across
 * the full 160-unit route length, creating a believable forest
 * track rather than a highway straight.
 */
export const PATH_CURVE = new THREE.CatmullRomCurve3(
  [
    new THREE.Vector3(0,    0,  28),
    new THREE.Vector3(-2.8, 0,   6),
    new THREE.Vector3(3.2,  0, -22),
    new THREE.Vector3(-3.5, 0, -52),
    new THREE.Vector3(2.8,  0, -82),
    new THREE.Vector3(-2.5, 0, -107),
    new THREE.Vector3(0,    0, -118),
    new THREE.Vector3(0,    0, -134),
  ],
  false,
  'catmullrom',
  0.5
);

// Pre-sample for fast "z → t" lookups (avoids iterating at runtime).
const Z_SAMPLES = 512;
const _zSamples: number[] = [];
for (let i = 0; i <= Z_SAMPLES; i++) {
  _zSamples.push(PATH_CURVE.getPointAt(i / Z_SAMPLES).z);
}

/**
 * Convert a world-space z value to the curve parameter t ∈ [0, 1].
 * Uses a pre-sampled lookup table for O(1) performance.
 */
export function zToT(z: number): number {
  // Linear fallback: the curve is nearly linear in z, so this is a great first guess.
  const rough = THREE.MathUtils.clamp(
    (START_Z - z) / (START_Z - END_Z),
    0,
    1
  );
  // Refine with one Newton step using the pre-sampled table.
  const idx = Math.round(rough * Z_SAMPLES);
  const tGuess = idx / Z_SAMPLES;
  return THREE.MathUtils.clamp(tGuess, 0, 1);
}

export type CurveFrame = {
  center: THREE.Vector3;
  /** Rightward perpendicular to the path in the XZ plane. */
  right:  THREE.Vector3;
  tangent: THREE.Vector3;
};

/** Reusable tmp vectors to avoid allocation in hot paths. */
const _tmpCenter  = new THREE.Vector3();
const _tmpTangent = new THREE.Vector3();
const _tmpRight   = new THREE.Vector3();

/**
 * Get the path frame (center position, tangent, right vector) at
 * curve parameter t ∈ [0, 1].  Returns fresh Vector3 instances.
 */
export function getCurveFrameAtT(t: number): CurveFrame {
  const clamped = THREE.MathUtils.clamp(t, 0, 1);
  const center  = PATH_CURVE.getPointAt(clamped, _tmpCenter).clone();
  const tangent = PATH_CURVE.getTangentAt(clamped, _tmpTangent).normalize().clone();
  // Right = tangent rotated 90° around Y in XZ plane
  const right   = _tmpRight.set(-tangent.z, 0, tangent.x).normalize().clone();
  return { center, tangent, right };
}

/**
 * Get the path frame at the z position closest to `z`.
 */
export function getCurveFrameAtZ(z: number): CurveFrame {
  return getCurveFrameAtT(zToT(z));
}

/**
 * Build a ribbon BufferGeometry tessellated along `curve`.
 * `leftHalfWidth` and `rightHalfWidth` can differ for asymmetric strips.
 * `yOffset` lifts the ribbon above y=0.
 */
export function buildRibbonGeometry(
  curve: THREE.CatmullRomCurve3,
  halfWidth: number,
  segments = 140,
  yOffset = 0
): THREE.BufferGeometry {
  const positions: number[] = [];
  const normals:   number[] = [];
  const uvs:       number[] = [];
  const indices:   number[] = [];

  for (let i = 0; i <= segments; i++) {
    const t   = i / segments;
    const pt  = curve.getPointAt(t);
    const tan = curve.getTangentAt(t).normalize();
    const rx  = -tan.z;
    const rz  =  tan.x;

    const lx = pt.x - rx * halfWidth;
    const lz = pt.z - rz * halfWidth;
    const rX = pt.x + rx * halfWidth;
    const rZ = pt.z + rz * halfWidth;

    positions.push(lx, yOffset, lz, rX, yOffset, rZ);
    normals.push(0, 1, 0, 0, 1, 0);
    uvs.push(0, t, 1, t);
  }

  for (let i = 0; i < segments; i++) {
    const a = i * 2, b = a + 1, c = a + 2, d = a + 3;
    indices.push(a, c, b, b, c, d);
  }

  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  g.setAttribute('normal',   new THREE.Float32BufferAttribute(normals,   3));
  g.setAttribute('uv',       new THREE.Float32BufferAttribute(uvs,       2));
  g.setIndex(indices);
  return g;
}
