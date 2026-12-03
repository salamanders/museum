import * as THREE from "three";
import { buildArtworkInstallation } from "app/world/artworkBuilder";
import {
  CYLINDER_RADIUS,
  NUM_RINGS,
  NUM_SECTORS,
  RING_SPACING,
  RING_Z,
  SECTOR_THETA,
  Z_MAX,
  Z_MIN,
  cylinderToWorld,
  ringIndexForZ,
  sectorIndexForTheta,
  shortestDeltaTheta,
  surfaceQuaternion,
  surfaceUp,
  worldToCylinder,
  wrapTheta,
} from "app/world/cylinderMath";
import { ERA_RINGS, WORLD_SECTORS, getCylinderZone, getZoneAtThetaZ } from "app/world/wingThemes";

const RADIAL_SEGMENTS = 72;
const CIRCUMFERENCE = Math.PI * 2 * CYLINDER_RADIUS;
const MONOLITH_HEIGHT = 3.92;
const MONOLITH_DEPTH = 0.36;
const MONOLITH_EMBED = 0.36; // Embed monolith wall cleanly into outer cylinder shell
const RIB_ARCH_RADIUS = CYLINDER_RADIUS - 4.25; // 9.75m -> 19.5m open hollow core
const OCULUS_RADIUS = 8.0; // 16m central sunlit skylight oculus
const ZERO_VEC = new THREE.Vector3(0, 0, 0);

/**
 * Builds a curved architectural baseboard skirting that hugs the exact R=14m cylinder floor curve
 * in monolith local coordinates: yFloor(x) = R - sqrt(R^2 - x^2), eliminating any flat-plinth wedge.
 */
function buildCurvedMonolithSkirtGeo(width, depth, topAboveFloor = 0.11, embedBelowFloor = 0.16, segments = 16) {
  const halfW = width / 2;
  const halfD = depth / 2;
  const positions = [];
  const normals = [];
  const indices = [];

  const xs = [];
  const yTops = [];
  const yBots = [];
  for (let i = 0; i <= segments; i++) {
    const x = -halfW + (i / segments) * width;
    const yFloor = CYLINDER_RADIUS - Math.sqrt(Math.max(1, CYLINDER_RADIUS * CYLINDER_RADIUS - x * x));
    xs.push(x);
    yTops.push(yFloor + topAboveFloor);
    yBots.push(yFloor - embedBelowFloor);
  }

  const pushQuad = (a, b, c, d, nx, ny, nz) => {
    const base = positions.length / 3;
    positions.push(...a, ...b, ...c, ...d);
    for (let k = 0; k < 4; k++) normals.push(nx, ny, nz);
    indices.push(base, base + 1, base + 2, base, base + 2, base + 3);
  };

  for (let i = 0; i < segments; i++) {
    const x0 = xs[i];
    const x1 = xs[i + 1];
    const yt0 = yTops[i];
    const yt1 = yTops[i + 1];
    const yb0 = yBots[i];
    const yb1 = yBots[i + 1];

    // Front (+Z) face
    pushQuad([x0, yb0, halfD], [x1, yb1, halfD], [x1, yt1, halfD], [x0, yt0, halfD], 0, 0, 1);
    // Back (-Z) face
    pushQuad([x1, yb1, -halfD], [x0, yb0, -halfD], [x0, yt0, -halfD], [x1, yt1, -halfD], 0, 0, -1);
    // Top bevel (+Y)
    pushQuad([x0, yt0, halfD], [x1, yt1, halfD], [x1, yt1, -halfD], [x0, yt0, -halfD], 0, 1, 0);
  }

  // Left (-X) & Right (+X) end caps
  pushQuad(
    [-halfW, yBots[0], -halfD],
    [-halfW, yBots[0], halfD],
    [-halfW, yTops[0], halfD],
    [-halfW, yTops[0], -halfD],
    -1,
    0,
    0
  );
  pushQuad(
    [halfW, yBots[segments], halfD],
    [halfW, yBots[segments], -halfD],
    [halfW, yTops[segments], -halfD],
    [halfW, yTops[segments], halfD],
    1,
    0,
    0
  );

  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute("normal", new THREE.Float32BufferAttribute(normals, 3));
  geo.setIndex(indices);
  return geo;
}

/**
 * Builds an inward-facing curved floor band for one Era Ring [zStart, zEnd]
 * with exact inward normals (surfaceUp) and seamless circumference-wrapped meter UVs.
 */
function buildCurvedRingShellGeo(radius, zStart, zEnd, tileMeters, radialSegments = RADIAL_SEGMENTS) {
  const cols = radialSegments + 1;
  const positions = new Float32Array(cols * 2 * 3);
  const normals = new Float32Array(cols * 2 * 3);
  const uvs = new Float32Array(cols * 2 * 2);
  const indices = [];

  for (let i = 0; i <= radialSegments; i++) {
    const frac = i / radialSegments;
    const theta = frac * Math.PI * 2;
    const sinT = Math.sin(theta);
    const cosT = Math.cos(theta);

    const x = radius * sinT;
    const y = -radius * cosT;
    const nx = -sinT;
    const ny = cosT;
    const u = (radius * theta) / tileMeters;

    const v0 = i * 2;
    const v1 = v0 + 1;

    positions[v0 * 3] = x;
    positions[v0 * 3 + 1] = y;
    positions[v0 * 3 + 2] = zStart;
    normals[v0 * 3] = nx;
    normals[v0 * 3 + 1] = ny;
    normals[v0 * 3 + 2] = 0;
    uvs[v0 * 2] = u;
    uvs[v0 * 2 + 1] = zStart / tileMeters;

    positions[v1 * 3] = x;
    positions[v1 * 3 + 1] = y;
    positions[v1 * 3 + 2] = zEnd;
    normals[v1 * 3] = nx;
    normals[v1 * 3 + 1] = ny;
    normals[v1 * 3 + 2] = 0;
    uvs[v1 * 2] = u;
    uvs[v1 * 2 + 1] = zEnd / tileMeters;
  }

  // Winding: (+Z) x (+tangent) = +surfaceUp (inward-facing FrontSide)
  for (let i = 0; i < radialSegments; i++) {
    const a = i * 2; // (theta_i, zStart)
    const b = a + 1; // (theta_i, zEnd)
    const c = (i + 1) * 2; // (theta_{i+1}, zStart)
    const d = c + 1; // (theta_{i+1}, zEnd)
    indices.push(a, b, d, a, d, c);
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  geo.setAttribute("normal", new THREE.BufferAttribute(normals, 3));
  geo.setAttribute("uv", new THREE.BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  return geo;
}

/**
 * Generates a luminous sunlit sky-glass gradient texture for the 16m end-cap oculi.
 */
function createOculusSkyTexture(warmTint = true) {
  const size = 512;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");

  const grad = ctx.createRadialGradient(size * 0.5, size * 0.5, size * 0.04, size * 0.5, size * 0.5, size * 0.52);
  if (warmTint) {
    // 1430 Renaissance end: warm sunlit alabaster-gold sky
    grad.addColorStop(0.0, "#fffef9");
    grad.addColorStop(0.45, "#fcf7ea");
    grad.addColorStop(0.82, "#efe8d8");
    grad.addColorStop(1.0, "#dcd4c3");
  } else {
    // 1945 Modernism end: crisp bright zenith daylight
    grad.addColorStop(0.0, "#ffffff");
    grad.addColorStop(0.45, "#f5f9fc");
    grad.addColorStop(0.82, "#e3edf4");
    grad.addColorStop(1.0, "#cedae3");
  }
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Generates a crisp architectural signage plaque texture for Time Rib headers & end-cap engravings.
 */
function createPlaqueTexture(title, subtitle, maxAnisotropy, options = {}) {
  const {
    width = 1024,
    height = 192,
    bgColor = "#f4efe6",
    borderColor = "#b59555",
    inkColor = "#1f1d19",
    subColor = "#5e574b",
    accentColor = null,
    transparentBg = false,
  } = options;

  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");

  if (!transparentBg) {
    ctx.fillStyle = bgColor;
    ctx.fillRect(0, 0, width, height);

    ctx.strokeStyle = borderColor;
    ctx.lineWidth = 4;
    ctx.strokeRect(6, 6, width - 12, height - 12);

    if (accentColor) {
      ctx.fillStyle = accentColor;
      ctx.fillRect(14, 14, 14, height - 28);
      ctx.fillRect(width - 28, 14, 14, height - 28);
    }
  } else {
    ctx.clearRect(0, 0, width, height);
    // Subtle engraved architectural rules above & below
    ctx.strokeStyle = borderColor;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(width * 0.14, 22);
    ctx.lineTo(width * 0.86, 22);
    ctx.moveTo(width * 0.14, height - 22);
    ctx.lineTo(width * 0.86, height - 22);
    ctx.stroke();
  }

  const maxTextW = width - 96;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";

  const upperTitle = String(title || "").toUpperCase();
  let titlePx = transparentBg ? 54 : 42;
  ctx.fillStyle = inkColor;
  ctx.font = `600 ${titlePx}px Inter, -apple-system, sans-serif`;
  while (titlePx > 24 && ctx.measureText(upperTitle).width > maxTextW) {
    titlePx -= 2;
    ctx.font = `600 ${titlePx}px Inter, -apple-system, sans-serif`;
  }
  ctx.fillText(upperTitle, width / 2, subtitle ? height * 0.39 : height * 0.5, maxTextW);

  if (subtitle) {
    const upperSub = String(subtitle).toUpperCase();
    let subPx = transparentBg ? 26 : 22;
    ctx.fillStyle = subColor;
    ctx.font = `500 ${subPx}px Inter, -apple-system, sans-serif`;
    while (subPx > 14 && ctx.measureText(upperSub).width > maxTextW) {
      subPx -= 1;
      ctx.font = `500 ${subPx}px Inter, -apple-system, sans-serif`;
    }
    ctx.fillText(upperSub, width / 2, height * 0.72, maxTextW);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAnisotropy;
  return tex;
}

/**
 * Builds a tasteful freestanding museum bench (local +Y = up, centered at y=0).
 */
function buildBenchMesh(width, depth, materials, disposables, isClassical = true) {
  const bench = new THREE.Group();
  const seatH = 0.44;
  const cushionThick = 0.09;
  const baseH = 0.06;

  const cushionGeo = new THREE.BoxGeometry(width, cushionThick, depth);
  const plinthGeo = new THREE.BoxGeometry(width - 0.06, baseH, depth - 0.06);
  const legGeo = new THREE.BoxGeometry(0.08, seatH - cushionThick - baseH, depth - 0.14);
  disposables.push(cushionGeo, plinthGeo, legGeo);

  const cushionMat = isClassical ? materials.oxbloodLeather : materials.leatherBench;
  const woodMat = isClassical ? materials.walnutBench : materials.oakBench;

  const cushion = new THREE.Mesh(cushionGeo, cushionMat);
  cushion.position.y = seatH - cushionThick / 2;

  const plinth = new THREE.Mesh(plinthGeo, woodMat);
  plinth.position.y = seatH - cushionThick - baseH / 2;

  const legL = new THREE.Mesh(legGeo, woodMat);
  legL.position.set(-width / 2 + 0.24, (seatH - cushionThick - baseH) / 2, 0);

  const legR = new THREE.Mesh(legGeo, woodMat);
  legR.position.set(width / 2 - 0.24, (seatH - cushionThick - baseH) / 2, 0);

  bench.add(cushion, plinth, legL, legR);
  return bench;
}

/**
 * Plans monolith placements and hanging slots for a bay given its curated masterpiece count.
 */
function planBayLayout(sectorIdx, ringIdx, curatedCount) {
  const sectorTheta = SECTOR_THETA[sectorIdx];
  const bayZ = RING_Z[ringIdx];

  if (curatedCount >= 5) {
    // Busy bay (e.g. Britain & France Ring 6 [12 works] or Italy & Spain Ring 3 [7 works]):
    // 3 monoliths leaving a generous 3.2m sunlit central vista corridor down the middle
    const offsetAngle = 4.05 / CYLINDER_RADIUS;
    const mono0Width = curatedCount >= 11 ? 6.8 : 6.2;
    const monoliths = [
      {
        theta: sectorTheta,
        z: bayZ + 5.3,
        widthM: mono0Width,
        depthM: MONOLITH_DEPTH,
        heightM: MONOLITH_HEIGHT,
      },
      {
        theta: wrapTheta(sectorTheta - offsetAngle),
        z: bayZ - 4.4,
        widthM: 4.9,
        depthM: MONOLITH_DEPTH,
        heightM: MONOLITH_HEIGHT,
      },
      {
        theta: wrapTheta(sectorTheta + offsetAngle),
        z: bayZ - 4.4,
        widthM: 4.9,
        depthM: MONOLITH_DEPTH,
        heightM: MONOLITH_HEIGHT,
      },
    ];

    const slots = [];
    if (curatedCount <= 6) {
      // 6 generous solo faces (e.g. 5 monumental works + 1 companion)
      slots.push(
        { monoIdx: 0, faceSign: -1, offsetX: 0, maxWidthM: 5.9, isHero: true },
        { monoIdx: 1, faceSign: 1, offsetX: 0, maxWidthM: 4.7, isHero: true },
        { monoIdx: 2, faceSign: 1, offsetX: 0, maxWidthM: 4.7, isHero: true },
        { monoIdx: 0, faceSign: 1, offsetX: 0, maxWidthM: 5.9, isHero: true },
        { monoIdx: 1, faceSign: -1, offsetX: 0, maxWidthM: 4.7, isHero: true },
        { monoIdx: 2, faceSign: -1, offsetX: 0, maxWidthM: 4.7, isHero: false }
      );
    } else if (curatedCount <= 10) {
      // Up to 10 works (e.g. Italy & Spain Ring 3 [7 works]):
      // 2 monumental solo faces on Monolith 0 + 8 paired gallery slots across Monoliths 1 & 2
      slots.push(
        { monoIdx: 0, faceSign: -1, offsetX: 0, maxWidthM: 5.9, isHero: true },
        { monoIdx: 0, faceSign: 1, offsetX: 0, maxWidthM: 5.9, isHero: true },
        { monoIdx: 1, faceSign: 1, offsetX: -1.24, maxWidthM: 2.35, isHero: true },
        { monoIdx: 2, faceSign: 1, offsetX: -1.24, maxWidthM: 2.35, isHero: true },
        { monoIdx: 1, faceSign: 1, offsetX: 1.24, maxWidthM: 2.35, isHero: false },
        { monoIdx: 2, faceSign: 1, offsetX: 1.24, maxWidthM: 2.35, isHero: false },
        { monoIdx: 1, faceSign: -1, offsetX: -1.24, maxWidthM: 2.35, isHero: false },
        { monoIdx: 2, faceSign: -1, offsetX: -1.24, maxWidthM: 2.35, isHero: false },
        { monoIdx: 1, faceSign: -1, offsetX: 1.24, maxWidthM: 2.35, isHero: false },
        { monoIdx: 2, faceSign: -1, offsetX: 1.24, maxWidthM: 2.35, isHero: false }
      );
    } else {
      // Up to 12 works (e.g. Britain & France Ring 6 [12 works]):
      // 4 spacious paired slots on 6.8m Monolith 0 (fitting 3.08m Grande Jatte & 2.76m Paris Street at true scale)
      // + 8 paired gallery slots across Monoliths 1 & 2
      slots.push(
        { monoIdx: 0, faceSign: -1, offsetX: -1.72, maxWidthM: 3.16, isHero: true },
        { monoIdx: 0, faceSign: -1, offsetX: 1.72, maxWidthM: 3.16, isHero: true },
        { monoIdx: 0, faceSign: 1, offsetX: -1.72, maxWidthM: 3.16, isHero: true },
        { monoIdx: 0, faceSign: 1, offsetX: 1.72, maxWidthM: 3.16, isHero: true },
        { monoIdx: 1, faceSign: 1, offsetX: -1.24, maxWidthM: 2.35, isHero: true },
        { monoIdx: 2, faceSign: 1, offsetX: -1.24, maxWidthM: 2.35, isHero: true },
        { monoIdx: 1, faceSign: 1, offsetX: 1.24, maxWidthM: 2.35, isHero: false },
        { monoIdx: 2, faceSign: 1, offsetX: 1.24, maxWidthM: 2.35, isHero: false },
        { monoIdx: 1, faceSign: -1, offsetX: -1.24, maxWidthM: 2.35, isHero: false },
        { monoIdx: 2, faceSign: -1, offsetX: -1.24, maxWidthM: 2.35, isHero: false },
        { monoIdx: 1, faceSign: -1, offsetX: 1.24, maxWidthM: 2.35, isHero: false },
        { monoIdx: 2, faceSign: -1, offsetX: 1.24, maxWidthM: 2.35, isHero: false }
      );
    }

    // Place bench off to the right plaza edge so central spawn vista stays 100% clear
    const bench = {
      theta: wrapTheta(sectorTheta + 3.45 / CYLINDER_RADIUS),
      z: bayZ + 0.3,
      widthM: 2.0,
      depthM: 0.76,
    };
    return { monoliths, slots, bench };
  }

  // Standard bay (0..4 curated works): 2 sleek double-sided monoliths with 8.6m central plaza
  const monoliths = [
    {
      theta: sectorTheta,
      z: bayZ + 4.5,
      widthM: 5.6,
      depthM: MONOLITH_DEPTH,
      heightM: MONOLITH_HEIGHT,
    },
    {
      theta: sectorTheta,
      z: bayZ - 4.5,
      widthM: 5.6,
      depthM: MONOLITH_DEPTH,
      heightM: MONOLITH_HEIGHT,
    },
  ];

  // Prioritize the two plaza-facing inner walls first, then outer faces
  const slots = [
    { monoIdx: 1, faceSign: 1, offsetX: 0, maxWidthM: 5.4, isHero: true },
    { monoIdx: 0, faceSign: -1, offsetX: 0, maxWidthM: 5.4, isHero: true },
    { monoIdx: 0, faceSign: 1, offsetX: 0, maxWidthM: 5.4, isHero: false },
    { monoIdx: 1, faceSign: -1, offsetX: 0, maxWidthM: 5.4, isHero: false },
  ];

  const bench = {
    theta: sectorTheta,
    z: bayZ,
    widthM: 2.1,
    depthM: 0.78,
  };

  return { monoliths, slots, bench };
}

export class CylinderWorld {
  constructor(scene, materials, artworkService) {
    this.scene = scene;
    this.materials = materials;
    this.artworkService = artworkService;

    this.rootGroup = new THREE.Group();
    this.rootGroup.name = "TimeWorldCylinder";
    this.scene.add(this.rootGroup);

    this.artworksById = new Map();
    this.allArtworks = [];
    this.benches = [];
    this.colliders = []; // Unwrapped cylinder AABBs: { theta, z, halfArcX, halfZ }
    this.wallFootprints = []; // For MapOverlay: { theta, z, widthM, depthM, sector, ring, mapColor }
    this.bays = new Map(); // `bay-${sector}-${ring}` -> bay state including pending slots
    this.disposables = [];

    this.currentZone = getCylinderZone(1, 3);
    this.onZoneChanged = null;
    this._lastPlayerSector = -1;
    this._lastPlayerRing = -1;
    this._bgStreamAccum = 0;
    this._allBaysFilled = false;

    this._buildFloorRings();
    this._buildTimeRibsAndSignage();
    this._buildBrassMeridians();
    this._buildOculusEndCaps();
    this._buildAllExhibitionBays();
  }

  _buildFloorRings() {
    const floorGroup = new THREE.Group();
    floorGroup.name = "EraFloorRings";

    // Choose exact integer repeats around the 87.96m circumference for seamless UV wrap
    const standardTileM = CIRCUMFERENCE / 44; // ~1.999m
    const marbleTileM = CIRCUMFERENCE / 30; // ~2.932m

    for (let r = 0; r < NUM_RINGS; r++) {
      const ring = ERA_RINGS[r];
      const zStart = ring.z - RING_SPACING / 2;
      const zEnd = ring.z + RING_SPACING / 2;

      let floorMat = this.materials.concreteFloor;
      let tileM = standardTileM;
      if (ring.floor === "marble") {
        floorMat = this.materials.marbleFloor;
        tileM = marbleTileM;
      } else if (ring.floor === "parquet") {
        floorMat = this.materials.parquetFloor;
      } else if (ring.floor === "oak") {
        floorMat = this.materials.oakFloor;
      }

      const geo = buildCurvedRingShellGeo(CYLINDER_RADIUS, zStart, zEnd, tileM, RADIAL_SEGMENTS);
      this.disposables.push(geo);
      const mesh = new THREE.Mesh(geo, floorMat);
      mesh.receiveShadow = true;
      floorGroup.add(mesh);
    }

    this.rootGroup.add(floorGroup);
  }

  _buildTimeRibsAndSignage() {
    const ribGroup = new THREE.Group();
    ribGroup.name = "ArchitecturalTimeRibs";

    // NUM_RINGS + 1 rib boundaries running from Z_MAX (+99m) down to Z_MIN (-99m)
    const ribZs = [];
    for (let i = 0; i <= NUM_RINGS; i++) {
      ribZs.push(Z_MAX - i * RING_SPACING);
    }

    const archTorusGeo = new THREE.TorusGeometry(RIB_ARCH_RADIUS, 0.19, 10, 72);
    const archBrassGeo = new THREE.TorusGeometry(RIB_ARCH_RADIUS - 0.17, 0.042, 8, 72);
    const pierHeight = CYLINDER_RADIUS - RIB_ARCH_RADIUS; // 4.25m
    const pierGeo = new THREE.BoxGeometry(0.36, pierHeight, 0.36);
    const pierBrassGeo = new THREE.BoxGeometry(0.06, pierHeight - 0.2, 0.38);
    const pierBaseGeo = new THREE.BoxGeometry(0.44, 0.16, 0.44);
    const plaqueBoardGeo = new THREE.BoxGeometry(3.52, 0.62, 0.06);
    const plaqueFaceGeo = new THREE.PlaneGeometry(3.42, 0.54);
    const plaqueTrimGeo = new THREE.BoxGeometry(3.58, 0.036, 0.08);
    this.disposables.push(
      archTorusGeo,
      archBrassGeo,
      pierGeo,
      pierBrassGeo,
      pierBaseGeo,
      plaqueBoardGeo,
      plaqueFaceGeo,
      plaqueTrimGeo
    );

    const tileBandM = CIRCUMFERENCE / 44;

    for (let ribIdx = 0; ribIdx < ribZs.length; ribIdx++) {
      const z = ribZs[ribIdx];
      const isEndCap = ribIdx === 0 || ribIdx === ribZs.length - 1;

      // 1. Flush floor threshold band + inlaid brass expansion strip circling full 360°
      const stoneBandGeo = buildCurvedRingShellGeo(CYLINDER_RADIUS - 0.008, z - 0.21, z + 0.21, tileBandM, 72);
      const brassBandGeo = buildCurvedRingShellGeo(CYLINDER_RADIUS - 0.013, z - 0.036, z + 0.036, tileBandM, 72);
      this.disposables.push(stoneBandGeo, brassBandGeo);

      const stoneBand = new THREE.Mesh(stoneBandGeo, this.materials.portalLimestone);
      const brassBand = new THREE.Mesh(brassBandGeo, this.materials.brassRail);
      ribGroup.add(stoneBand, brassBand);

      // 2. Sculptural overhead limestone + brass arch ring (framing open 19.5m hollow core)
      const archRing = new THREE.Mesh(archTorusGeo, this.materials.portalLimestone);
      archRing.position.z = z;
      const archBrass = new THREE.Mesh(archBrassGeo, this.materials.brassRail);
      archBrass.position.z = z;
      ribGroup.add(archRing, archBrass);

      // 3. 6 slender architectural piers at sector meridian boundaries (30°, 90°, ..., 330°)
      for (let s = 0; s < NUM_SECTORS; s++) {
        const meridianTheta = wrapTheta(SECTOR_THETA[s] + Math.PI / 6);
        const pierContainer = new THREE.Group();
        pierContainer.position.copy(cylinderToWorld(meridianTheta, z, 0));
        pierContainer.quaternion.copy(surfaceQuaternion(meridianTheta, 0, 0));

        const pierMesh = new THREE.Mesh(pierGeo, this.materials.portalLimestone);
        pierMesh.position.y = pierHeight / 2;
        const pierFlute = new THREE.Mesh(pierBrassGeo, this.materials.brassRail);
        pierFlute.position.y = pierHeight / 2;
        const pierBase = new THREE.Mesh(pierBaseGeo, this.materials.shadowReveal);
        pierBase.position.y = 0.08;

        pierContainer.add(pierMesh, pierFlute, pierBase);
        ribGroup.add(pierContainer);

        if (!isEndCap) {
          this.colliders.push({
            theta: meridianTheta,
            z,
            halfArcX: 0.24,
            halfZ: 0.24,
          });
        }
      }

      // 4. Overhead Era x Sector signage plaques mounted along the rib arch for each sector
      for (let s = 0; s < NUM_SECTORS; s++) {
        const sectorTheta = SECTOR_THETA[s];
        const mountPos = cylinderToWorld(sectorTheta, z, pierHeight - 0.02);

        // +Z face (seen walking forward in time -Z): announces the ring on the -Z side (ringIdx = ribIdx)
        if (ribIdx < NUM_RINGS) {
          const forwardZone = getCylinderZone(s, ribIdx);
          this._mountRibPlaque(
            ribGroup,
            mountPos,
            sectorTheta,
            0,
            0.22,
            forwardZone,
            plaqueBoardGeo,
            plaqueFaceGeo,
            plaqueTrimGeo
          );
        }

        // -Z face (seen walking backward in time +Z): announces the ring on the +Z side (ringIdx = ribIdx - 1)
        if (ribIdx > 0) {
          const backwardZone = getCylinderZone(s, ribIdx - 1);
          this._mountRibPlaque(
            ribGroup,
            mountPos,
            sectorTheta,
            Math.PI,
            0.22,
            backwardZone,
            plaqueBoardGeo,
            plaqueFaceGeo,
            plaqueTrimGeo
          );
        }
      }
    }

    this.rootGroup.add(ribGroup);
  }

  _mountRibPlaque(parent, mountPos, sectorTheta, localYaw, zOffset, zone, boardGeo, faceGeo, trimGeo) {
    const plaqueGroup = new THREE.Group();
    plaqueGroup.position.copy(mountPos);
    plaqueGroup.quaternion.copy(surfaceQuaternion(sectorTheta, localYaw, 0));

    // Move along local +Z so plaque sits cleanly on the front side of the rib arch
    const holder = new THREE.Group();
    holder.position.set(0, 0, zOffset);

    const board = new THREE.Mesh(boardGeo, this.materials.portalLimestone);
    const topTrim = new THREE.Mesh(trimGeo, this.materials.brassRail);
    topTrim.position.y = 0.31;
    const botTrim = new THREE.Mesh(trimGeo, this.materials.brassRail);
    botTrim.position.y = -0.31;

    const tex = createPlaqueTexture(
      `${zone.eraLabel}  ·  ${zone.sectorShortName}`,
      zone.eraName,
      this.materials.maxAnisotropy,
      {
        bgColor: zone.architecture === "modern" ? "#f7f6f2" : "#f2ece0",
        borderColor: "#b59555",
        inkColor: "#1d1b18",
        subColor: "#635a4c",
        accentColor: zone.mapColor,
      }
    );
    const faceMat = new THREE.MeshStandardMaterial({
      map: tex,
      roughness: 0.72,
      metalness: 0.02,
    });
    this.disposables.push(tex, faceMat);

    const face = new THREE.Mesh(faceGeo, faceMat);
    face.position.z = 0.032;

    holder.add(board, topTrim, botTrim, face);
    plaqueGroup.add(holder);
    parent.add(plaqueGroup);
  }

  _buildBrassMeridians() {
    const meridianGroup = new THREE.Group();
    meridianGroup.name = "BrassMeridianInlays";

    const length = Z_MAX - Z_MIN; // 108m
    const stoneStripGeo = new THREE.PlaneGeometry(0.24, length);
    const brassStripGeo = new THREE.PlaneGeometry(0.068, length);
    stoneStripGeo.rotateX(-Math.PI / 2);
    brassStripGeo.rotateX(-Math.PI / 2);
    this.disposables.push(stoneStripGeo, brassStripGeo);

    for (let s = 0; s < NUM_SECTORS; s++) {
      const meridianTheta = wrapTheta(SECTOR_THETA[s] + Math.PI / 6);

      const container = new THREE.Group();
      container.position.copy(cylinderToWorld(meridianTheta, 0, 0));
      container.quaternion.copy(surfaceQuaternion(meridianTheta, 0, 0));

      const stone = new THREE.Mesh(stoneStripGeo, this.materials.portalLimestone);
      stone.position.y = 0.006;
      const brass = new THREE.Mesh(brassStripGeo, this.materials.brassRail);
      brass.position.y = 0.011;

      container.add(stone, brass);
      meridianGroup.add(container);
    }

    this.rootGroup.add(meridianGroup);
  }

  _buildOculusEndCaps() {
    const capsGroup = new THREE.Group();
    capsGroup.name = "OculusSkylightEndCaps";

    const wallRingGeo = new THREE.RingGeometry(OCULUS_RADIUS, CYLINDER_RADIUS + 0.35, 72);
    const oculusRimGeo = new THREE.TorusGeometry(OCULUS_RADIUS, 0.28, 12, 72);
    const oculusBrassGeo = new THREE.TorusGeometry(OCULUS_RADIUS - 0.22, 0.065, 8, 72);
    const skyDiscGeo = new THREE.CircleGeometry(OCULUS_RADIUS + 0.08, 64);
    const innerRing1Geo = new THREE.TorusGeometry(3.0, 0.055, 8, 48);
    const innerRing2Geo = new THREE.TorusGeometry(5.6, 0.065, 8, 64);
    const spokeGeo = new THREE.BoxGeometry(0.085, OCULUS_RADIUS * 2, 0.1);
    const hubGeo = new THREE.CylinderGeometry(0.45, 0.45, 0.14, 24);
    hubGeo.rotateX(Math.PI / 2);
    const engravingGeo = new THREE.PlaneGeometry(5.6, 1.15);

    this.disposables.push(
      wallRingGeo,
      oculusRimGeo,
      oculusBrassGeo,
      skyDiscGeo,
      innerRing1Geo,
      innerRing2Geo,
      spokeGeo,
      hubGeo,
      engravingGeo
    );

    const capSpecs = [
      {
        z: Z_MAX, // +99m -> c. 45,000 BCE First Human Art end-cap (faces -Z inward)
        inwardSign: -1,
        wallMat: this.materials.wallByKey.limestone,
        mullionMat: this.materials.brassRail,
        warmSky: true,
        title: "c. 45,000 BCE · FIRST HUMAN ART",
        subtitle: "CAVE OCHRE · HAND STENCILS · ORIGINS OF IMAGE",
        inkColor: "#30281d",
        subColor: "#635542",
        ruleColor: "#a88749",
      },
      {
        z: Z_MIN, // -99m -> 2026 Present-Day end-cap (faces +Z inward)
        inwardSign: 1,
        wallMat: this.materials.wallByKey["gallery-white"],
        mullionMat: this.materials.mullionAlum,
        warmSky: false,
        title: "2026 · THE PRESENT",
        subtitle: "CONTEMPORARY · DEEP-SPACE LENS · GENERATIVE CODE",
        inkColor: "#1f2328",
        subColor: "#535b64",
        ruleColor: "#989da3",
      },
    ];

    for (const spec of capSpecs) {
      const cap = new THREE.Group();
      cap.position.z = spec.z;

      // Outer monumental wall annulus facing inward
      const annulus = new THREE.Mesh(wallRingGeo, spec.wallMat);
      if (spec.inwardSign < 0) {
        annulus.rotation.y = Math.PI;
      }
      cap.add(annulus);

      // Sculpted limestone + brass oculus surround
      const rim = new THREE.Mesh(oculusRimGeo, this.materials.portalLimestone);
      rim.position.z = spec.inwardSign * 0.08;
      const bezel = new THREE.Mesh(oculusBrassGeo, this.materials.brassRail);
      bezel.position.z = spec.inwardSign * 0.14;
      cap.add(rim, bezel);

      // Luminous sunlit skylight disc recessed slightly outward behind mullions
      const skyTex = createOculusSkyTexture(spec.warmSky);
      const skyMat = new THREE.MeshBasicMaterial({ map: skyTex });
      this.disposables.push(skyTex, skyMat);
      const skyDisc = new THREE.Mesh(skyDiscGeo, skyMat);
      skyDisc.position.z = -spec.inwardSign * 0.18;
      if (spec.inwardSign < 0) {
        skyDisc.rotation.y = Math.PI;
      }
      cap.add(skyDisc);

      // Architectural skylight mullions (6 diametral bars = 12 radial spokes + 2 concentric rings + hub)
      const mullionZ = -spec.inwardSign * 0.04;
      for (let i = 0; i < 6; i++) {
        const spoke = new THREE.Mesh(spokeGeo, spec.mullionMat);
        spoke.rotation.z = (i * Math.PI) / 6;
        spoke.position.z = mullionZ;
        cap.add(spoke);
      }
      const ring1 = new THREE.Mesh(innerRing1Geo, spec.mullionMat);
      ring1.position.z = mullionZ;
      const ring2 = new THREE.Mesh(innerRing2Geo, spec.mullionMat);
      ring2.position.z = mullionZ;
      const hub = new THREE.Mesh(hubGeo, this.materials.brassRail);
      hub.position.z = mullionZ;
      cap.add(ring1, ring2, hub);

      // Crisp engraved architectural title repeated in all 6 sectors (upright in every sector's local gravity!)
      const engraveTex = createPlaqueTexture(spec.title, spec.subtitle, this.materials.maxAnisotropy, {
        width: 1280,
        height: 256,
        inkColor: spec.inkColor,
        subColor: spec.subColor,
        borderColor: spec.ruleColor,
        transparentBg: true,
      });
      const engraveMat = new THREE.MeshBasicMaterial({
        map: engraveTex,
        transparent: true,
        depthWrite: false,
      });
      this.disposables.push(engraveTex, engraveMat);

      const friezeHeightAboveFloor = 3.1; // r = 10.9m, centered between 14m floor and 8m oculus
      const faceYaw = spec.inwardSign > 0 ? 0 : Math.PI;

      for (let s = 0; s < NUM_SECTORS; s++) {
        const sectorTheta = SECTOR_THETA[s];
        const plaque = new THREE.Mesh(engravingGeo, engraveMat);
        plaque.position.copy(cylinderToWorld(sectorTheta, spec.inwardSign * 0.04, friezeHeightAboveFloor));
        plaque.quaternion.copy(surfaceQuaternion(sectorTheta, faceYaw, 0));
        cap.add(plaque);
      }

      capsGroup.add(cap);
    }

    this.rootGroup.add(capsGroup);
  }

  _buildAllExhibitionBays() {
    const baysGroup = new THREE.Group();
    baysGroup.name = "ExhibitionBays";

    for (let s = 0; s < NUM_SECTORS; s++) {
      for (let r = 0; r < NUM_RINGS; r++) {
        const bayRecord = this._buildBay(s, r, baysGroup);
        this.bays.set(`bay-${s}-${r}`, bayRecord);
      }
    }

    this.rootGroup.add(baysGroup);
  }

  _buildBay(sectorIdx, ringIdx, parentGroup) {
    const zone = getCylinderZone(sectorIdx, ringIdx);
    const isClassical = zone.architecture === "classical";
    const curated = this.artworkService.getBayCuratedMasterpieces(sectorIdx, ringIdx);
    const layout = planBayLayout(sectorIdx, ringIdx, curated.length);

    const wallMat = this.materials.wallByKey?.[zone.wallKey] || this.materials.wallPlaster;
    const capMat =
      zone.trimKey === "cedar"
        ? this.materials.trimCedar
        : isClassical
          ? this.materials.trimCream
          : this.materials.portalLimestone;

    const monoGroups = [];

    // 1. Build freestanding open-air monolithic gallery walls
    for (const mSpec of layout.monoliths) {
      const monoGroup = new THREE.Group();
      monoGroup.position.copy(cylinderToWorld(mSpec.theta, mSpec.z, 0));
      monoGroup.quaternion.copy(surfaceQuaternion(mSpec.theta, 0, 0));

      // Main monolith body extended downward by MONOLITH_EMBED into outer cylinder shell (zero floating gap)
      const bodyHeight = mSpec.heightM + MONOLITH_EMBED;
      const bodyGeo = new THREE.BoxGeometry(mSpec.widthM, bodyHeight, mSpec.depthM);
      const skirtGeo = buildCurvedMonolithSkirtGeo(mSpec.widthM + 0.03, mSpec.depthM + 0.03, 0.11, 0.2);
      const capGeo = new THREE.BoxGeometry(mSpec.widthM + 0.06, 0.08, mSpec.depthM + 0.06);
      this.disposables.push(bodyGeo, skirtGeo, capGeo);

      const body = new THREE.Mesh(bodyGeo, wallMat);
      body.position.y = (mSpec.heightM - MONOLITH_EMBED) / 2;
      body.receiveShadow = true;

      const skirt = new THREE.Mesh(skirtGeo, capMat);

      const cap = new THREE.Mesh(capGeo, capMat);
      cap.position.y = mSpec.heightM + 0.04;

      monoGroup.add(body, skirt, cap);

      if (isClassical) {
        const brassTrimGeo = new THREE.BoxGeometry(mSpec.widthM + 0.04, 0.026, mSpec.depthM + 0.04);
        this.disposables.push(brassTrimGeo);
        const brassTrim = new THREE.Mesh(brassTrimGeo, this.materials.brassRail);
        brassTrim.position.y = mSpec.heightM - 0.015;
        monoGroup.add(brassTrim);
      }

      parentGroup.add(monoGroup);
      monoGroup.updateMatrixWorld(true);
      monoGroups.push({ group: monoGroup, spec: mSpec });

      // Register collision footprint & MapOverlay footprint
      this.colliders.push({
        theta: mSpec.theta,
        z: mSpec.z,
        halfArcX: mSpec.widthM / 2,
        halfZ: mSpec.depthM / 2,
      });

      this.wallFootprints.push({
        theta: mSpec.theta,
        z: mSpec.z,
        widthM: mSpec.widthM,
        depthM: mSpec.depthM,
        sector: sectorIdx,
        ring: ringIdx,
        mapColor: zone.mapColor,
      });
    }

    // 2. Assign curated & companion artworks to this bay's monolith faces
    const assignments = this.artworkService.assignBayArtworks(sectorIdx, ringIdx, layout.slots.length, zone);
    const slotDefs = layout.slots.map((slot, slotIdx) => ({
      slotIdx,
      monoEntry: monoGroups[slot.monoIdx],
      faceSign: slot.faceSign,
      offsetX: slot.offsetX,
      maxWidthM: slot.maxWidthM,
      isHero: slot.isHero,
      filled: false,
      record: null,
    }));

    for (let i = 0; i < slotDefs.length; i++) {
      const assigned = assignments[i];
      if (assigned && !assigned.pending) {
        this._mountArtworkOnSlot(slotDefs[i], assigned, sectorIdx, ringIdx, isClassical);
      }
    }

    // 3. Place 1 museum bench in open promenade space
    const bSpec = layout.bench;
    const benchGroup = buildBenchMesh(bSpec.widthM, bSpec.depthM, this.materials, this.disposables, isClassical);
    const benchPos = cylinderToWorld(bSpec.theta, bSpec.z, 0);
    benchGroup.position.copy(benchPos);
    benchGroup.quaternion.copy(surfaceQuaternion(bSpec.theta, 0, 0));
    parentGroup.add(benchGroup);

    this.benches.push({
      theta: bSpec.theta,
      z: bSpec.z,
      pos: benchPos.clone(),
      up: surfaceUp(bSpec.theta),
      localYaw: 0,
      occupiedBy: null,
    });

    this.colliders.push({
      theta: bSpec.theta,
      z: bSpec.z,
      halfArcX: bSpec.widthM / 2,
      halfZ: bSpec.depthM / 2,
    });

    return {
      sector: sectorIdx,
      ring: ringIdx,
      zone,
      isClassical,
      slotDefs,
    };
  }

  _mountArtworkOnSlot(slotDef, artwork, sectorIdx, ringIdx, isClassical) {
    if (slotDef.filled) return null;
    slotDef.filled = true;

    const { group: monoGroup, spec: mSpec } = slotDef.monoEntry;
    const faceSign = slotDef.faceSign;
    const faceZ = faceSign * (mSpec.depthM / 2 + 0.004);

    const builderSlot = {
      localPos: new THREE.Vector3(slotDef.offsetX, 0, faceZ),
      normal: new THREE.Vector3(0, 0, faceSign),
      maxWidthM: slotDef.maxWidthM,
      maxHeightM: mSpec.heightM - 0.65,
      ceilingH: mSpec.heightM,
      isHero: slotDef.isHero,
      isClassical,
    };

    const bay = this.bays.get(`bay-${sectorIdx}-${ringIdx}`);
    const record = buildArtworkInstallation(
      builderSlot,
      artwork,
      this.materials,
      this.artworkService,
      ZERO_VEC,
      (failedRec) => {
        if (!failedRec) return;
        monoGroup.remove(failedRec.group);
        for (const d of failedRec.disposables || []) {
          d?.dispose?.();
        }
        const idx = this.allArtworks.indexOf(failedRec);
        if (idx >= 0) this.allArtworks.splice(idx, 1);
        if (failedRec.artwork?.id) {
          this.artworksById.delete(failedRec.artwork.id);
        }
        slotDef.filled = false;
        slotDef.record = null;
        this._allBaysFilled = false;

        if (artwork.isStreamed && (slotDef.retryCount || 0) < 2) {
          slotDef.retryCount = (slotDef.retryCount || 0) + 1;
          this.artworkService
            .fetchReplacementArtwork(sectorIdx, ringIdx, slotDef.slotIdx, bay?.zone)
            .then((rep) => {
              if (rep && !slotDef.filled) {
                this._mountArtworkOnSlot(slotDef, rep, sectorIdx, ringIdx, isClassical);
              }
            });
        }
      }
    );

    // Convert ceiling-hung track canister from artworkBuilder into a wall-mounted picture sconce
    // so nothing floats disconnected in our open-air ceiling-free cylinder!
    for (const child of record.group.children) {
      if (child.isMesh && child.position.z > 0.8) {
        const sconceY = mSpec.heightM - 0.1;
        child.position.set(0, sconceY, 0.28);
        child.rotation.x = Math.atan2(0.28, Math.max(0.4, sconceY - record.centerY)) - Math.PI / 2;

        const armGeo = new THREE.BoxGeometry(0.024, 0.024, 0.28);
        record.disposables.push(armGeo);
        const arm = new THREE.Mesh(armGeo, isClassical ? this.materials.brassRail : this.materials.trackBlack);
        arm.position.set(0, sconceY + 0.02, 0.14);
        record.group.add(arm);
        break;
      }
    }

    monoGroup.add(record.group);
    monoGroup.updateMatrixWorld(true);

    // Compute exact world-space geometry & cylinder coordinates from monoGroup.matrixWorld
    const localCenter = new THREE.Vector3(
      slotDef.offsetX,
      record.centerY,
      faceSign * (mSpec.depthM / 2 + 0.044)
    );
    const centerWorld = localCenter.clone().applyMatrix4(monoGroup.matrixWorld);
    const normal = new THREE.Vector3(0, 0, faceSign).transformDirection(monoGroup.matrixWorld).normalize();
    const upWorld = new THREE.Vector3(0, 1, 0).transformDirection(monoGroup.matrixWorld).normalize();
    const rightWorld = new THREE.Vector3(faceSign, 0, 0).transformDirection(monoGroup.matrixWorld).normalize();

    const fovRad = (52 * Math.PI) / 180;
    const inspectDist = Math.min(
      3.6,
      Math.max(0.95, (record.outerH * 0.76) / Math.tan(fovRad / 2), (record.outerW * 0.56) / Math.tan(fovRad / 2))
    );
    const inspectTargetPos = centerWorld.clone();
    const inspectCameraPos = centerWorld.clone().addScaledVector(normal, inspectDist);

    const cylCoords = worldToCylinder(centerWorld);
    const viewDist = Math.min(3.0, Math.max(1.65, record.outerW * 0.72 + 0.85));
    const viewTheta = cylCoords.theta;
    const viewZ = Math.max(Z_MIN + 1.8, Math.min(Z_MAX - 1.8, mSpec.z + faceSign * (mSpec.depthM / 2 + viewDist)));
    const viewPoint = cylinderToWorld(viewTheta, viewZ, 0);

    // Viewer yaw in local surface gravity facing straight at this painting's front face
    const localYaw = faceSign > 0 ? 0 : Math.PI;

    record.centerWorld = centerWorld;
    record.normal = normal;
    record.upWorld = upWorld;
    record.rightWorld = rightWorld;
    record.tangent = rightWorld.clone();
    record.inspectCameraPos = inspectCameraPos;
    record.inspectTargetPos = inspectTargetPos;
    record.viewPoint = viewPoint;
    record.viewTheta = viewTheta;
    record.viewZ = viewZ;
    record.localYaw = localYaw;
    record.faceSign = faceSign;
    record.theta = cylCoords.theta;
    record.z = centerWorld.z;
    record.sector = sectorIdx;
    record.ring = ringIdx;
    record.canvasW = record.artW;
    record.canvasH = record.artH;

    // Ensure artwork metadata also carries its authoritative cylinder bay
    record.artwork.sector = sectorIdx;
    record.artwork.ring = ringIdx;

    slotDef.record = record;
    this.allArtworks.push(record);
    this.artworksById.set(artwork.id, record);
    return record;
  }

  /**
   * Updates current cylinder zone based on player (theta, z), fires `onZoneChanged`
   * when crossing into a new (sector, ring) bay, and lazily fills pending Wikimedia
   * companion slots in the surrounding bays.
   */
  updateAroundPlayer(theta, z) {
    const s = sectorIndexForTheta(theta);
    const r = ringIndexForZ(z);
    const changed = s !== this._lastPlayerSector || r !== this._lastPlayerRing;

    if (!changed) return;

    this._lastPlayerSector = s;
    this._lastPlayerRing = r;

    const nextZone = getCylinderZone(s, r);
    const prevZone = this.currentZone;
    this.currentZone = nextZone;

    if (prevZone && prevZone.id !== nextZone.id) {
      this.onZoneChanged?.(nextZone);
    }

    // Lazily populate spare Wikimedia faces in this bay + immediate neighbors
    for (let ds = -1; ds <= 1; ds++) {
      const ns = ((s + ds) % NUM_SECTORS + NUM_SECTORS) % NUM_SECTORS;
      for (let dr = -1; dr <= 1; dr++) {
        const nr = r + dr;
        if (nr < 0 || nr >= NUM_RINGS) continue;
        const bay = this.bays.get(`bay-${ns}-${nr}`);
        if (!bay) continue;

        const hasUnfilled = bay.slotDefs.some((sd) => !sd.filled);
        if (!hasUnfilled) continue;

        this.artworkService.fillPendingBaySlots(ns, nr, bay.zone, (slotIdx, artwork) => {
          const slotDef = bay.slotDefs[slotIdx];
          if (slotDef && !slotDef.filled && artwork) {
            this._mountArtworkOnSlot(slotDef, artwork, ns, nr, bay.isClassical);
          }
        });
      }
    }
  }

  /**
   * Progressively populates remaining unfilled bays across the cylinder outward from the player,
   * so distant walls across the open skylight fill in without waiting to walk right into them.
   */
  tickBackgroundStreaming(dt, playerTheta, playerZ) {
    if (this._allBaysFilled) return;
    this._bgStreamAccum += Math.min(0.05, Number.isFinite(dt) ? dt : 0);
    if (this._bgStreamAccum < 0.85) return;
    this._bgStreamAccum = 0;

    const candidates = [];
    for (const bay of this.bays.values()) {
      const bayKey = `bay-${bay.sector}-${bay.ring}`;
      if (this.artworkService.fillingBays.has(bayKey)) continue;
      const list = this.artworkService.bayAssignments.get(bayKey);
      const hasPending = Array.isArray(list)
        ? list.some((entry, idx) => entry?.pending && !bay.slotDefs[idx]?.filled)
        : bay.slotDefs.some((sd) => !sd.filled);
      if (!hasPending) continue;

      const bayTheta = SECTOR_THETA[bay.sector];
      const bayZ = RING_Z[bay.ring];
      const dArc = shortestDeltaTheta(bayTheta, playerTheta) * CYLINDER_RADIUS;
      const dist = Math.hypot(dArc, bayZ - playerZ);
      candidates.push({ bay, dist });
    }

    if (candidates.length === 0) {
      if (this.artworkService.fillingBays.size === 0) {
        this._allBaysFilled = true;
      }
      return;
    }

    candidates.sort((a, b) => a.dist - b.dist);
    const wave = candidates.slice(0, 2);
    for (const { bay } of wave) {
      this.artworkService.fillPendingBaySlots(bay.sector, bay.ring, bay.zone, (slotIdx, artwork) => {
        const slotDef = bay.slotDefs[slotIdx];
        if (slotDef && !slotDef.filled && artwork) {
          this._mountArtworkOnSlot(slotDef, artwork, bay.sector, bay.ring, bay.isClassical);
        }
      });
    }
  }

  getZoneAt(theta, z) {
    return getZoneAtThetaZ(theta, z);
  }

  getCurrentZone() {
    return this.currentZone;
  }

  getArtworkRecord(artworkId) {
    return this.artworksById.get(artworkId) || null;
  }

  getNearbyArtworkMeshes(worldPos, maxDist = 24) {
    const maxDistSq = maxDist * maxDist;
    const meshes = [];
    for (const rec of this.allArtworks) {
      if (!rec?.canvasMesh || !rec.group?.visible) continue;
      if (rec.centerWorld.distanceToSquared(worldPos) <= maxDistSq) {
        meshes.push(rec.canvasMesh);
      }
    }
    return meshes;
  }

  /**
   * Resolves circle vs. monolith/bench/pier footprints in unwrapped cylinder (arcX, z)
   * coordinates, mutating `state.theta` and `state.z` in-place (handling 2*PI wrap cleanly)
   * and clamping `state.z` inside [Z_MIN + 1.4, Z_MAX - 1.4].
   */
  resolveCylinderCollision(state, radius = 0.38) {
    const zMin = Z_MIN + 1.4;
    const zMax = Z_MAX - 1.4;
    state.z = Math.max(zMin, Math.min(zMax, state.z));
    state.theta = wrapTheta(state.theta);

    const rSq = radius * radius;
    for (let iter = 0; iter < 2; iter++) {
      for (let i = 0; i < this.colliders.length; i++) {
        const col = this.colliders[i];
        const dz = state.z - col.z;
        if (Math.abs(dz) >= col.halfZ + radius) continue;

        const dTheta = shortestDeltaTheta(col.theta, state.theta);
        const dx = dTheta * CYLINDER_RADIUS;
        if (Math.abs(dx) >= col.halfArcX + radius) continue;

        const clampedX = Math.max(-col.halfArcX, Math.min(col.halfArcX, dx));
        const clampedZ = Math.max(-col.halfZ, Math.min(col.halfZ, dz));
        const offX = dx - clampedX;
        const offZ = dz - clampedZ;
        const distSq = offX * offX + offZ * offZ;

        if (distSq < rSq) {
          if (distSq > 1e-8) {
            const dist = Math.sqrt(distSq);
            const push = radius - dist;
            state.theta = wrapTheta(state.theta + ((offX / dist) * push) / CYLINDER_RADIUS);
            state.z += (offZ / dist) * push;
          } else {
            const penX = col.halfArcX + radius - Math.abs(dx);
            const penZ = col.halfZ + radius - Math.abs(dz);
            if (penX < penZ) {
              const dirX = dx >= 0 ? 1 : -1;
              state.theta = wrapTheta(col.theta + (dirX * (col.halfArcX + radius)) / CYLINDER_RADIUS);
            } else {
              const dirZ = dz >= 0 ? 1 : -1;
              state.z = col.z + dirZ * (col.halfZ + radius);
            }
          }
        }
      }
    }

    state.z = Math.max(zMin, Math.min(zMax, state.z));
    state.theta = wrapTheta(state.theta);
    return state;
  }

  /**
   * Returns unwrapped cylinder layout data for MapOverlay.
   */
  getBayFootprints() {
    return {
      sectors: WORLD_SECTORS,
      rings: ERA_RINGS,
      walls: this.wallFootprints,
    };
  }
}
