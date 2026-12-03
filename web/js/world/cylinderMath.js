import * as THREE from "three";

export const CYLINDER_RADIUS = 14.0;
export const RING_SPACING = 18.0;
export const NUM_SECTORS = 6;
export const NUM_RINGS = 11;
export const Z_MIN = -99.0; // 2026 Present-Day end-cap
export const Z_MAX = 99.0; // c. 45,000 BCE First Human Art end-cap

// Ring 0 = 45,000–3,000 BCE (z=+90) ... Ring 6 = 1865–1889 (z=-18) ... Ring 10 = 1990–2026 (z=-90)
export const RING_Z = [90, 72, 54, 36, 18, 0, -18, -36, -54, -72, -90];

// 6 World Sectors spaced every 60° around the 360° cylinder interior
export const SECTOR_THETA = [
  0,
  Math.PI / 3,
  (2 * Math.PI) / 3,
  Math.PI,
  (4 * Math.PI) / 3,
  (5 * Math.PI) / 3,
];

const TWO_PI = Math.PI * 2;
const SECTOR_ARC = Math.PI / 3;
const HALF_SECTOR_ARC = Math.PI / 6;

const Z_AXIS = new THREE.Vector3(0, 0, 1);
const _qSurf = new THREE.Quaternion();
const _qLoc = new THREE.Quaternion();
const _euler = new THREE.Euler(0, 0, 0, "YXZ");

/**
 * Wraps an angle in radians into [0, 2*PI).
 */
export function wrapTheta(theta) {
  const t = theta % TWO_PI;
  return t < 0 ? t + TWO_PI : t;
}

/**
 * Signed shortest angular delta from `from` to `to` in [-PI, PI].
 */
export function shortestDeltaTheta(from, to) {
  let d = (to - from) % TWO_PI;
  if (d > Math.PI) d -= TWO_PI;
  if (d < -Math.PI) d += TWO_PI;
  return d;
}

/**
 * Maps interior cylinder coordinates (theta, z, heightAboveFloor) to 3D world space.
 * At theta = 0, floor sits at (0, -R, z), surfaceUp = +Y, surfaceTangent = +X.
 */
export function cylinderToWorld(theta, z, heightAboveFloor = 0, out = new THREE.Vector3()) {
  const r = CYLINDER_RADIUS - heightAboveFloor;
  return out.set(r * Math.sin(theta), -r * Math.cos(theta), z);
}

/**
 * Inverse mapping from 3D world space to cylinder interior coordinates.
 */
export function worldToCylinder(pos) {
  return {
    theta: wrapTheta(Math.atan2(pos.x, -pos.y)),
    z: pos.z,
    heightAboveFloor: CYLINDER_RADIUS - Math.hypot(pos.x, pos.y),
  };
}

/**
 * Radially inward unit vector ("up" in local surface gravity) at angle theta.
 */
export function surfaceUp(theta, out = new THREE.Vector3()) {
  return out.set(-Math.sin(theta), Math.cos(theta), 0);
}

/**
 * Circumferential unit tangent vector (direction of increasing theta) at angle theta.
 */
export function surfaceTangent(theta, out = new THREE.Vector3()) {
  return out.set(Math.cos(theta), Math.sin(theta), 0);
}

/**
 * Local-gravity orientation quaternion at angle theta with localYaw & localPitch:
 * qSurf = Rz(theta); qLoc = Euler(localPitch, localYaw, 0, "YXZ"); return qSurf * qLoc.
 */
export function surfaceQuaternion(theta, localYaw = 0, localPitch = 0, out = new THREE.Quaternion()) {
  _qSurf.setFromAxisAngle(Z_AXIS, theta);
  _euler.set(localPitch, localYaw, 0, "YXZ");
  _qLoc.setFromEuler(_euler);
  return out.copy(_qSurf).multiply(_qLoc);
}

/**
 * Nearest world sector index 0..5 for angle theta.
 */
export function sectorIndexForTheta(theta) {
  const shifted = wrapTheta(theta + HALF_SECTOR_ARC);
  return Math.floor(shifted / SECTOR_ARC) % NUM_SECTORS;
}

/**
 * Clamped era ring index 0..5 for axial coordinate z (z=+45 -> 0, z=-45 -> 5).
 */
export function ringIndexForZ(z) {
  const idx = Math.floor((Z_MAX - z) / RING_SPACING);
  return Math.max(0, Math.min(NUM_RINGS - 1, idx));
}
