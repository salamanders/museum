import * as THREE from "three";
import { MASTERPIECE_BY_ID } from "app/data/masterpieces";
import { CYLINDER_RADIUS, shortestDeltaTheta, surfaceUp } from "app/world/cylinderMath";

// Warm burnished amber-gold for INBOUND influences (earlier masters -> this work)
const INBOUND_OUTER = new THREE.Color(0xc97b18);
const INBOUND_CORE = new THREE.Color(0xffe48f);

// Luminous jewel cerulean-teal for OUTBOUND influences (this work -> later artists)
const OUTBOUND_OUTER = new THREE.Color(0x0f7d99);
const OUTBOUND_CORE = new THREE.Color(0x8ff3ff);

// Ambient constellation gradient: rich burnished gold (from) -> jewel cerulean-teal (to)
const CONSTELLATION_FROM = new THREE.Color(0xcf7f16);
const CONSTELLATION_TO = new THREE.Color(0x0c7f9c);

const CONSTELLATION_TUBE_VERT = `
  attribute vec3 color;
  varying vec2 vUv;
  varying vec3 vColor;
  varying float vCamDist;

  void main() {
    vUv = uv;
    vColor = color;
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    vCamDist = length(mvPos.xyz);
    gl_Position = projectionMatrix * mvPos;
  }
`;

const CONSTELLATION_TUBE_FRAG = `
  uniform float uTime;
  uniform float uOpacity;
  uniform float uNearFade;

  varying vec2 vUv;
  varying vec3 vColor;
  varying float vCamDist;

  void main() {
    float endFade = smoothstep(0.0, 0.045, vUv.x) * smoothstep(1.0, 0.955, vUv.x);
    float wave = 0.5 + 0.5 * sin(vUv.x * 16.0 - uTime * 1.45);
    float shimmer = 0.80 + 0.20 * pow(wave, 1.8);
    // Softly hush chords right over the visitor's eyes while walking; reveal in full when floating
    float distAtten = mix(1.0, 0.28 + 0.72 * smoothstep(2.8, 12.5, vCamDist), uNearFade);
    vec3 col = mix(vColor, vec3(1.0, 0.95, 0.84), 0.16 * pow(wave, 2.2));
    float alpha = endFade * shimmer * distAtten * uOpacity;
    if (alpha < 0.004) discard;
    gl_FragColor = vec4(col, alpha);
  }
`;

const CONSTELLATION_MOTE_VERT = `
  attribute float aSize;
  attribute float aPhase;
  attribute float aT;
  uniform float uTime;
  uniform float uPixelRatio;

  varying float vTwinkle;
  varying float vT;

  void main() {
    vT = aT;
    vTwinkle = 0.52 + 0.48 * sin(uTime * 2.4 + aPhase * 6.28318);
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    float dist = max(1.2, -mvPos.z);
    gl_PointSize = clamp(aSize * uPixelRatio * (205.0 / dist), 3.0, 44.0);
    gl_Position = projectionMatrix * mvPos;
  }
`;

const CONSTELLATION_MOTE_FRAG = `
  uniform float uOpacity;
  uniform vec3 uFromColor;
  uniform vec3 uToColor;

  varying float vTwinkle;
  varying float vT;

  void main() {
    vec2 p = gl_PointCoord - vec2(0.5);
    float r = length(p) * 2.0;
    if (r > 1.0) discard;

    float halo = exp(-r * r * 3.0);
    float core = exp(-r * r * 14.0);
    vec3 baseCol = mix(uFromColor, uToColor, clamp(vT, 0.0, 1.0));
    vec3 col = mix(baseCol, vec3(1.0, 0.97, 0.88), clamp(core * 0.92, 0.0, 1.0));
    float alpha = (halo * 0.76 + core * 0.58) * vTwinkle * uOpacity;
    if (alpha < 0.005) discard;
    gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.96));
  }
`;

const MODE_LABELS = [
  "Lineage Constellation + Focus",
  "Lineage Focus Only",
  "Lineage Streams Hidden",
];

const RIBBON_VERT = `
  varying vec2 vUv;
  varying vec3 vNormalWorld;
  varying vec3 vViewDirWorld;

  void main() {
    vUv = uv;
    vec4 worldPos = modelMatrix * vec4(position, 1.0);
    vNormalWorld = normalize(mat3(modelMatrix) * normal);
    vViewDirWorld = normalize(cameraPosition - worldPos.xyz);
    gl_Position = projectionMatrix * viewMatrix * worldPos;
  }
`;

const RIBBON_FRAG = `
  uniform float uTime;
  uniform float uOpacity;
  uniform float uWaveFreq;
  uniform float uSpeed;
  uniform float uPhase;
  uniform float uIsCore;
  uniform vec3 uOuterColor;
  uniform vec3 uCoreColor;

  varying vec2 vUv;
  varying vec3 vNormalWorld;
  varying vec3 vViewDirWorld;

  void main() {
    // Taper gently into both canvases so bands emerge organically from paint
    float endFade = smoothstep(0.0, 0.055, vUv.x) * smoothstep(1.0, 0.945, vUv.x);

    // Silky view-facing cylindrical softness (no hard tube silhouette)
    float ndv = abs(dot(normalize(vNormalWorld), normalize(vViewDirWorld)));
    float fresnel = pow(clamp(ndv, 0.0, 1.0), uIsCore > 0.5 ? 0.65 : 1.45);

    // Traveling luminous energy waves moving strictly from source (u=0) -> target (u=1)
    float w1 = 0.5 + 0.5 * sin(vUv.x * uWaveFreq - uTime * uSpeed + uPhase);
    float w2 = 0.5 + 0.5 * sin(vUv.x * (uWaveFreq * 2.15) - uTime * (uSpeed * 1.65) + uPhase * 1.7);
    float pulse = pow(w1, 2.2) * 0.72 + pow(w2, 3.0) * 0.28;

    // Gentle longitudinal filament shimmer across ribbon circumference
    float strand = 0.78 + 0.22 * sin(vUv.y * 12.56637 + vUv.x * 14.0 - uTime * 1.6);

    vec3 col = mix(uOuterColor, uCoreColor, uIsCore > 0.5 ? (0.45 + 0.55 * pulse) : (0.18 + 0.52 * pulse));
    float baseAlpha = uIsCore > 0.5 ? (0.42 + 0.46 * pulse) : (0.14 + 0.24 * pulse);
    float alpha = endFade * fresnel * strand * baseAlpha * uOpacity;

    if (alpha < 0.004) discard;
    gl_FragColor = vec4(col, alpha);
  }
`;

const MOTE_VERT = `
  attribute float aSize;
  attribute float aPhase;
  attribute float aMix;
  uniform float uTime;
  uniform float uPixelRatio;

  varying float vTwinkle;
  varying float vMix;

  void main() {
    vMix = aMix;
    vTwinkle = 0.55 + 0.45 * sin(uTime * 3.1 + aPhase * 6.28318);
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    float dist = max(1.1, -mvPos.z);
    gl_PointSize = clamp(aSize * uPixelRatio * (190.0 / dist), 3.0, 48.0);
    gl_Position = projectionMatrix * mvPos;
  }
`;

const MOTE_FRAG = `
  uniform float uOpacity;
  uniform vec3 uOuterColor;
  uniform vec3 uCoreColor;

  varying float vTwinkle;
  varying float vMix;

  void main() {
    vec2 p = gl_PointCoord - vec2(0.5);
    float r = length(p) * 2.0;
    if (r > 1.0) discard;

    // Soft colored halo + crisp glowing starlight center
    float halo = exp(-r * r * 3.2);
    float core = exp(-r * r * 14.0);
    vec3 col = mix(uOuterColor, uCoreColor, clamp(core * 0.95 + vMix * 0.3, 0.0, 1.0));
    float alpha = (halo * 0.72 + core * 0.55) * vTwinkle * uOpacity;

    if (alpha < 0.005) discard;
    gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.96));
  }
`;

function shortArtistName(artist) {
  const raw = artist || "";
  if (/Fayum/i.test(raw)) return "Fayum";
  if (/Thebes/i.test(raw)) return "Nebamun";
  if (/Campania/i.test(raw)) return "Boscoreale";
  if (/Gu Kaizhi/i.test(raw)) return "Gu Kaizhi";
  if (/Sesshū/i.test(raw)) return "Sesshū";
  if (/Fang\b|Gabon/i.test(raw)) return "Fang (Gabon)";
  if (/Hilma\s+af\s+Klint/i.test(raw)) return "af Klint";
  if (/Lascaux/i.test(raw)) return "Lascaux";
  if (/Altamira/i.test(raw)) return "Altamira";
  if (/Sulawesi/i.test(raw)) return "Sulawesi";
  if (/Ravenna|Byzantine/i.test(raw)) return "Ravenna";
  if (/Limbourg/i.test(raw)) return "Limbourg";
  if (/Giotto/i.test(raw)) return "Giotto";
  if (/Fan Kuan/i.test(raw)) return "Fan Kuan";
  if (/James Webb|JWST/i.test(raw)) return "JWST";
  if (/Apollo 8/i.test(raw)) return "Apollo 8";
  if (/Hubble/i.test(raw)) return "Hubble";
  if (/Molnár|Nake/i.test(raw)) return "1968 Plotter";
  if (/Procedural Generative/i.test(raw)) return "2026 Generative";
  const clean = raw.split("(")[0].trim();
  if (!clean) return "";
  if (/^Rembrandt\b/i.test(clean)) return "Rembrandt";
  if (/^Leonardo\b/i.test(clean)) return "Leonardo";
  if (/^El Greco\b/i.test(clean)) return "El Greco";
  if (/^Grant Wood\b/i.test(clean)) return "Grant Wood";
  if (/^Juan Gris\b/i.test(clean)) return "Juan Gris";
  if (/Mirza\s+'?Ali/i.test(clean)) return "Mirza 'Ali";
  if (/Abu'?l\s+Hasan/i.test(clean)) return "Abu'l Hasan";
  if (/Mughal\s+School/i.test(clean)) return "Mughal School";
  const m = clean.match(/\b(van|von|de|da|del|di)\s+\S+$/i);
  if (m) {
    return m[0].replace(/^van\b/i, "Van");
  }
  const parts = clean.split(/\s+/);
  return parts[parts.length - 1];
}

function getRecordBasis(rec) {
  const theta = rec.theta ?? Math.atan2(rec.centerWorld.x, -rec.centerWorld.y);
  const z = rec.z ?? rec.centerWorld.z;
  const normal = rec.normal.clone().normalize();
  const up = rec.upWorld ? rec.upWorld.clone().normalize() : surfaceUp(theta);
  const right = rec.rightWorld
    ? rec.rightWorld.clone().normalize()
    : new THREE.Vector3().crossVectors(up, normal).normalize();
  return {
    theta,
    z,
    normal,
    up,
    right,
    widthM: rec.canvasW || 1.2,
    heightM: rec.canvasH || 1.0,
  };
}

export function buildCylinderArc(fromRec, toRec, laneIdx = 0, totalLanes = 0) {
  const fromB = getRecordBasis(fromRec);
  const toB = getRecordBasis(toRec);

  const laneSign = laneIdx === 0 ? 0 : laneIdx % 2 === 1 ? 1 : -1;
  const laneMag = Math.ceil(laneIdx / 2);

  // Fan anchors smoothly across each painting's full top crown so mega-hubs fan like harp strings
  let fromSpread;
  let toSpread;
  if (totalLanes > 1) {
    const frac = (laneIdx / (totalLanes - 1)) * 2 - 1; // [-1 .. +1]
    fromSpread = frac * Math.min(fromB.widthM * 0.42, 0.9);
    toSpread = -frac * Math.min(toB.widthM * 0.34, 0.7);
  } else {
    fromSpread = laneSign * Math.min(fromB.widthM * 0.28, laneMag * 0.16);
    toSpread = -laneSign * Math.min(toB.widthM * 0.28, laneMag * 0.16);
  }

  const startPos = fromRec.centerWorld
    .clone()
    .addScaledVector(fromB.up, fromB.heightM * 0.49 + 0.05)
    .addScaledVector(fromB.normal, 0.08)
    .addScaledVector(fromB.right, fromSpread);

  const endPos = toRec.centerWorld
    .clone()
    .addScaledVector(toB.up, toB.heightM * 0.49 + 0.05)
    .addScaledVector(toB.normal, 0.08)
    .addScaledVector(toB.right, toSpread);

  // Launch radially inward along local up (+0.85m) and forward along canvas normal (+0.7m)
  const launchPos = startPos
    .clone()
    .addScaledVector(fromB.up, 0.85)
    .addScaledVector(fromB.normal, 0.7);

  const approachPos = endPos
    .clone()
    .addScaledVector(toB.up, 0.85)
    .addScaledVector(toB.normal, 0.7);

  const dTheta = shortestDeltaTheta(fromB.theta, toB.theta);
  const absDTheta = Math.abs(dTheta);
  const absDz = Math.abs(toB.z - fromB.z);
  const zT = THREE.MathUtils.clamp(absDz / 72.0, 0, 1);

  let baseRMid;
  if (absDTheta >= 1.2) {
    // Cross-world links soar dramatically across the open central skylight core (r_mid ~ 2.2m-5.0m)
    const crossT = THREE.MathUtils.clamp((absDTheta - 1.2) / (Math.PI - 1.2), 0, 1);
    baseRMid = THREE.MathUtils.lerp(4.9, 2.35, crossT) - zT * 0.35;
    baseRMid = THREE.MathUtils.clamp(baseRMid, 2.2, 5.0);
  } else {
    // Nearby links arch gracefully above the 3.85m monolithic walls (r_mid ~ 6.8m-9.2m)
    const nearT = THREE.MathUtils.clamp(absDTheta / 1.2, 0, 1);
    baseRMid = THREE.MathUtils.lerp(9.1, 6.8, nearT) - zT * 0.85;
    baseRMid = THREE.MathUtils.clamp(baseRMid, 6.2, 9.2);
  }

  // Subtle harp fanning so parallel threads separate gracefully (capped for 20+ degree hubs)
  const cappedMag = Math.min(laneMag, 7);
  const rFan = laneSign * cappedMag * 0.28;
  const thetaFan = laneSign * cappedMag * 0.036;
  const zFan = ((laneIdx % 3) - 1) * 0.45;

  const rMid = THREE.MathUtils.clamp(baseRMid + rFan, 1.9, CYLINDER_RADIUS - 4.6);
  const midTheta = fromB.theta + dTheta * 0.5 + thetaFan;
  const midZ = (fromB.z + toB.z) * 0.5 + zFan;

  const midPos = new THREE.Vector3(
    rMid * Math.sin(midTheta),
    -rMid * Math.cos(midTheta),
    midZ
  );

  const pts = [startPos, launchPos, midPos, approachPos, endPos];

  // Keep only finite, non-coincident control points so CatmullRomCurve3 tangents stay rock-solid
  const cleanPts = [];
  for (let i = 0; i < pts.length; i++) {
    const p = pts[i];
    if (!p || !Number.isFinite(p.x) || !Number.isFinite(p.y) || !Number.isFinite(p.z)) continue;
    if (cleanPts.length === 0 || p.distanceToSquared(cleanPts[cleanPts.length - 1]) > 0.04) {
      cleanPts.push(p);
    }
  }
  if (cleanPts.length < 2) {
    const base = cleanPts[0] ? cleanPts[0].clone() : new THREE.Vector3(0, 0, 0);
    return new THREE.CatmullRomCurve3([base, base.clone().add(new THREE.Vector3(0, 1, 0))], false, "centripetal", 0.5);
  }
  return new THREE.CatmullRomCurve3(cleanPts, false, "centripetal", 0.5);
}

export class LineageField {
  constructor(scene, worldManager) {
    this.scene = scene;
    this.worldManager = worldManager;

    // 3-Mode L Cycle: 0 = Constellation + Focus (default), 1 = Focus Only, 2 = Off
    this.mode = 0;
    this.enabled = true;

    this.rootGroup = new THREE.Group();
    this.rootGroup.name = "LineageEnergyField";
    this.scene.add(this.rootGroup);

    // Sub-group for focused painting ribbons + motes + aura
    this.group = new THREE.Group();
    this.group.name = "LineageFocusStreams";
    this.rootGroup.add(this.group);

    // Sub-group for permanent ambient constellation + float-mode raycast hit tubes
    this.constellationGroup = new THREE.Group();
    this.constellationGroup.name = "LineageConstellation";
    this.rootGroup.add(this.constellationGroup);

    this.time = 0;
    this.activeArtworkId = null;
    this.activeRecord = null;
    this.lingerTimer = 0;
    this.fade = 0;

    this.streams = []; // { conn, curve, length, outerMesh, coreMesh, motes, moteMeta, targetId }
    this.aura = null;  // { points, material, meta, center, normal, right, up }
    this.pixelRatio = Math.min(window.devicePixelRatio || 1, 2);

    // Ambient constellation state (batched slim glowing tubes + drifting starlight motes)
    this.constellationMesh = null;
    this.constellationMat = null;
    this.constellationMotes = null;
    this.constellationMoteMat = null;
    this.constellationMoteMeta = [];
    this.constellationCurves = [];
    this.constellationHitMeshes = [];
    this.constellationHitMat = new THREE.MeshBasicMaterial({
      transparent: true,
      opacity: 0,
      depthWrite: false,
      colorWrite: false,
    });
    this.constellationOpacity = 0;
    this._constellationConnectedCount = 0;

    this._hudState = {
      enabled: true,
      mode: 0,
      modeLabel: MODE_LABELS[0],
      visible: false,
      artworkTitle: "",
      inbound: [],
      outbound: [],
    };
  }

  getArtworkRecord(id) {
    if (!id || !this.worldManager) return null;
    if (typeof this.worldManager.getArtworkRecord === "function") {
      return this.worldManager.getArtworkRecord(id);
    }
    return this.worldManager.artworksById?.get?.(id) || null;
  }

  cycleMode() {
    this.mode = (this.mode + 1) % 3;
    this.enabled = this.mode !== 2;
    this._hudState.mode = this.mode;
    this._hudState.modeLabel = MODE_LABELS[this.mode];
    this._hudState.enabled = this.enabled;
    if (!this.enabled) {
      this._hudState.visible = false;
    } else {
      this._hudState.visible = this.streams.length > 0 && this.fade > 0.02;
    }
    return { mode: this.mode, label: MODE_LABELS[this.mode] };
  }

  toggleEnabled() {
    if (this.mode === 2) {
      this.mode = 0;
      this.enabled = true;
    } else {
      this.mode = 2;
      this.enabled = false;
    }
    this._hudState.mode = this.mode;
    this._hudState.modeLabel = MODE_LABELS[this.mode];
    this._hudState.enabled = this.enabled;
    if (!this.enabled) {
      this._hudState.visible = false;
    }
    return this.enabled;
  }

  getHudState() {
    return this._hudState;
  }

  getHitMeshes(isFloating = false) {
    if (this.mode === 2) return [];
    const hits = [];
    if (this.group.visible && this.fade >= 0.15) {
      for (const s of this.streams) {
        hits.push(s.outerMesh);
      }
    }
    if (isFloating && this.mode === 0 && this.constellationHitMeshes.length > 0) {
      for (const m of this.constellationHitMeshes) {
        hits.push(m);
      }
    }
    return hits;
  }

  clearConstellation() {
    if (this.constellationMesh) {
      this.constellationGroup.remove(this.constellationMesh);
      this.constellationMesh.geometry.dispose();
      this.constellationMat?.dispose();
      this.constellationMesh = null;
      this.constellationMat = null;
    }
    if (this.constellationMotes) {
      this.constellationGroup.remove(this.constellationMotes);
      this.constellationMotes.geometry.dispose();
      this.constellationMoteMat?.dispose();
      this.constellationMotes = null;
      this.constellationMoteMat = null;
    }
    this.constellationMoteMeta = [];
    this.constellationCurves = [];
    for (const m of this.constellationHitMeshes) {
      this.constellationGroup.remove(m);
      m.geometry.dispose();
    }
    this.constellationHitMeshes = [];
  }

  buildConstellation() {
    this.clearConstellation();
    const allArtworks = this.worldManager?.allArtworks;
    if (!Array.isArray(allArtworks) || allArtworks.length === 0) {
      this._constellationConnectedCount = 0;
      return;
    }

    const seenPairs = new Set();
    const laneCounts = new Map();
    const uniqueEdges = [];
    let connectedCount = 0;

    for (const rec of allArtworks) {
      const conns = rec?.artwork?.connections;
      if (!Array.isArray(conns) || conns.length === 0) continue;
      connectedCount++;

      for (const conn of conns) {
        const isInbound = conn.dir === "in";
        const fromId = isInbound ? conn.targetId : rec.artwork.id;
        const toId = isInbound ? rec.artwork.id : conn.targetId;
        if (!fromId || !toId || fromId === toId) continue;

        const pairKey = fromId < toId ? `${fromId}::${toId}` : `${toId}::${fromId}`;
        if (seenPairs.has(pairKey)) continue;

        const fromRec = this.getArtworkRecord(fromId);
        const toRec = this.getArtworkRecord(toId);
        if (!fromRec || !toRec) continue;

        seenPairs.add(pairKey);
        const laneIdx = laneCounts.get(fromId) || 0;
        laneCounts.set(fromId, laneIdx + 1);

        uniqueEdges.push({ fromRec, toRec, conn, laneIdx });
      }
    }
    this._constellationConnectedCount = connectedCount;

    if (uniqueEdges.length === 0) return;

    // Build slim glowing tubes for every chord and merge into ONE batched BufferGeometry
    const TUBE_SEGMENTS = 28;
    const RADIAL_SEGMENTS = 5;
    const TUBE_RADIUS = 0.017;
    const tempGeos = [];
    let totalVerts = 0;
    let totalIndices = 0;

    for (const edge of uniqueEdges) {
      const { fromRec, toRec, conn, laneIdx } = edge;
      const curve = buildCylinderArc(fromRec, toRec, laneIdx);
      const rawLength = curve.getLength();
      const length = Number.isFinite(rawLength) && rawLength > 0 ? Math.max(2, rawLength) : 10;
      this.constellationCurves.push({ curve, length });

      const tubeGeo = new THREE.TubeGeometry(curve, TUBE_SEGMENTS, TUBE_RADIUS, RADIAL_SEGMENTS, false);
      totalVerts += tubeGeo.attributes.position.count;
      totalIndices += tubeGeo.index ? tubeGeo.index.count : 0;
      tempGeos.push(tubeGeo);

      // Lightweight invisible raycast tube so Float Mode aiming reveals rich curatorial tooltip
      const hitGeo = new THREE.TubeGeometry(curve, 16, 0.22, 5, false);
      const hitMesh = new THREE.Mesh(hitGeo, this.constellationHitMat);
      hitMesh.frustumCulled = false;

      const fromShort = shortArtistName(fromRec.artwork.artist) || fromRec.artwork.title;
      const toShort = shortArtistName(toRec.artwork.artist) || toRec.artwork.title;
      hitMesh.userData.lineageStream = {
        dir: "out",
        fromArtist: fromShort,
        toArtist: toShort,
        targetId: toRec.artwork.id,
        targetTitle: toRec.artwork.title,
        targetArtist: toShort,
        label: conn.label,
        note: conn.note,
      };

      this.constellationGroup.add(hitMesh);
      this.constellationHitMeshes.push(hitMesh);
    }

    const positions = new Float32Array(totalVerts * 3);
    const uvs = new Float32Array(totalVerts * 2);
    const colors = new Float32Array(totalVerts * 3);
    const indices = new Uint32Array(totalIndices);
    const tmpCol = new THREE.Color();

    let vOffset = 0;
    let iOffset = 0;

    for (const geo of tempGeos) {
      const posAttr = geo.attributes.position;
      const uvAttr = geo.attributes.uv;
      const vCount = posAttr.count;

      positions.set(posAttr.array, vOffset * 3);
      uvs.set(uvAttr.array, vOffset * 2);

      for (let i = 0; i < vCount; i++) {
        const u = THREE.MathUtils.clamp(uvAttr.getX(i), 0, 1);
        tmpCol.copy(CONSTELLATION_FROM).lerp(CONSTELLATION_TO, u);
        const ci = (vOffset + i) * 3;
        colors[ci] = tmpCol.r;
        colors[ci + 1] = tmpCol.g;
        colors[ci + 2] = tmpCol.b;
      }

      if (geo.index) {
        const idxArr = geo.index.array;
        for (let i = 0; i < idxArr.length; i++) {
          indices[iOffset + i] = idxArr[i] + vOffset;
        }
        iOffset += idxArr.length;
      }

      vOffset += vCount;
      geo.dispose();
    }

    const mergedGeo = new THREE.BufferGeometry();
    mergedGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    mergedGeo.setAttribute("uv", new THREE.BufferAttribute(uvs, 2));
    mergedGeo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    mergedGeo.setIndex(new THREE.BufferAttribute(indices, 1));

    const initialOpacity = this.mode === 0 ? 0.18 : 0;
    this.constellationMat = new THREE.ShaderMaterial({
      vertexShader: CONSTELLATION_TUBE_VERT,
      fragmentShader: CONSTELLATION_TUBE_FRAG,
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      blending: THREE.NormalBlending,
      uniforms: {
        uTime: { value: this.time },
        uOpacity: { value: initialOpacity },
        uNearFade: { value: 1.0 },
      },
    });

    this.constellationMesh = new THREE.Mesh(mergedGeo, this.constellationMat);
    this.constellationMesh.frustumCulled = false;
    this.constellationMesh.renderOrder = 8;
    this.constellationOpacity = initialOpacity;
    this.constellationMesh.visible = this.mode === 0;
    this.constellationGroup.add(this.constellationMesh);

    // Slow drifting ambient starlight motes scaled to the constellation's chord density
    const numCurves = this.constellationCurves.length;
    const moteCount = Math.min(260, Math.max(64, Math.round(numCurves * 0.95)));
    const motePositions = new Float32Array(moteCount * 3);
    const moteSizes = new Float32Array(moteCount);
    const motePhases = new Float32Array(moteCount);
    const moteTs = new Float32Array(moteCount);

    for (let i = 0; i < moteCount; i++) {
      const curveIdx = i % numCurves;
      const t0 = ((i * 0.6180339887) % 1 + 1) % 1;
      const speedMul = 0.72 + ((i * 31) % 9) * 0.07;
      moteSizes[i] = 0.24 + ((i * 23) % 8) * 0.025;
      motePhases[i] = (i * 0.381966) % 1;
      moteTs[i] = t0;
      this.constellationMoteMeta.push({ curveIdx, t0, speedMul });
    }

    const moteGeo = new THREE.BufferGeometry();
    moteGeo.setAttribute("position", new THREE.BufferAttribute(motePositions, 3));
    moteGeo.setAttribute("aSize", new THREE.BufferAttribute(moteSizes, 1));
    moteGeo.setAttribute("aPhase", new THREE.BufferAttribute(motePhases, 1));
    moteGeo.setAttribute("aT", new THREE.BufferAttribute(moteTs, 1));

    this.constellationMoteMat = new THREE.ShaderMaterial({
      vertexShader: CONSTELLATION_MOTE_VERT,
      fragmentShader: CONSTELLATION_MOTE_FRAG,
      transparent: true,
      depthWrite: false,
      blending: THREE.NormalBlending,
      uniforms: {
        uTime: { value: this.time },
        uOpacity: { value: Math.min(0.95, initialOpacity * 1.65) },
        uPixelRatio: { value: this.pixelRatio },
        uFromColor: { value: CONSTELLATION_FROM.clone() },
        uToColor: { value: CONSTELLATION_TO.clone() },
      },
    });

    this.constellationMotes = new THREE.Points(moteGeo, this.constellationMoteMat);
    this.constellationMotes.frustumCulled = false;
    this.constellationMotes.renderOrder = 9;
    this.constellationMotes.visible = this.mode === 0;
    this.constellationGroup.add(this.constellationMotes);
    this.animateConstellationMotes();
  }

  clearStreams() {
    for (const s of this.streams) {
      this.group.remove(s.outerMesh, s.coreMesh, s.motes);
      s.outerMesh.geometry.dispose();
      s.outerMesh.material.dispose();
      s.coreMesh.geometry.dispose();
      s.coreMesh.material.dispose();
      s.motes.geometry.dispose();
      s.motes.material.dispose();
    }
    this.streams = [];

    if (this.aura) {
      this.group.remove(this.aura.points);
      this.aura.points.geometry.dispose();
      this.aura.material.dispose();
      this.aura = null;
    }
  }

  buildForArtwork(record) {
    this.clearStreams();
    this.activeRecord = record;
    this.activeArtworkId = record?.artwork?.id || null;
    if (!record?.artwork?.connections?.length) {
      this._hudState = {
        enabled: this.enabled,
        mode: this.mode,
        modeLabel: MODE_LABELS[this.mode],
        visible: false,
        artworkTitle: "",
        inbound: [],
        outbound: [],
      };
      return;
    }

    const inboundNames = [];
    const outboundNames = [];
    const totalConns = record.artwork.connections.length;
    const outerRadius = totalConns >= 13 ? 0.066 : totalConns >= 7 ? 0.082 : 0.105;
    const coreRadius = totalConns >= 13 ? 0.017 : totalConns >= 7 ? 0.020 : 0.024;
    const moteScale = totalConns >= 13 ? 0.48 : totalConns >= 7 ? 0.72 : 1.0;

    record.artwork.connections.forEach((conn, idx) => {
      const targetMeta = MASTERPIECE_BY_ID.get(conn.targetId);
      const targetRec = this.getArtworkRecord(conn.targetId);
      if (!targetMeta || !targetRec) return;

      const isInbound = conn.dir === "in";
      const fromRec = isInbound ? targetRec : record;
      const toRec = isInbound ? record : targetRec;

      const shortArtist = shortArtistName(targetMeta.artist);
      if (isInbound) inboundNames.push(shortArtist || targetMeta.title);
      else outboundNames.push(shortArtist || targetMeta.title);

      const curve = buildCylinderArc(fromRec, toRec, idx, totalConns);
      const rawLength = curve.getLength();
      const length = Number.isFinite(rawLength) && rawLength > 0 ? Math.max(2, rawLength) : 10;
      const tubularSegments = Math.min(180, Math.max(44, Math.round(length * 4.2)));

      const outerColor = isInbound ? INBOUND_OUTER : OUTBOUND_OUTER;
      const coreColor = isInbound ? INBOUND_CORE : OUTBOUND_CORE;
      const waveFreq = Math.max(8, length * 1.45);
      const speed = 3.2;

      const makeRibbonMat = (isCore) =>
        new THREE.ShaderMaterial({
          vertexShader: RIBBON_VERT,
          fragmentShader: RIBBON_FRAG,
          transparent: true,
          depthWrite: false,
          side: THREE.DoubleSide,
          blending: THREE.NormalBlending,
          uniforms: {
            uTime: { value: this.time },
            uOpacity: { value: 0 },
            uWaveFreq: { value: waveFreq },
            uSpeed: { value: speed },
            uPhase: { value: idx * 1.9 },
            uIsCore: { value: isCore ? 1.0 : 0.0 },
            uOuterColor: { value: outerColor.clone() },
            uCoreColor: { value: coreColor.clone() },
          },
        });

      const outerGeo = new THREE.TubeGeometry(curve, tubularSegments, outerRadius, 10, false);
      const coreGeo = new THREE.TubeGeometry(curve, tubularSegments, coreRadius, 8, false);
      const outerMesh = new THREE.Mesh(outerGeo, makeRibbonMat(false));
      const coreMesh = new THREE.Mesh(coreGeo, makeRibbonMat(true));
      outerMesh.frustumCulled = false;
      coreMesh.frustumCulled = false;
      outerMesh.renderOrder = 10;
      coreMesh.renderOrder = 11;

      const srcShort = shortArtistName(record.artwork.artist) || record.artwork.title;
      outerMesh.userData.lineageStream = {
        dir: isInbound ? "in" : "out",
        fromArtist: isInbound ? shortArtist : srcShort,
        toArtist: isInbound ? srcShort : shortArtist,
        targetId: conn.targetId,
        targetTitle: targetMeta.title,
        targetArtist: shortArtist,
        label: conn.label,
        note: conn.note,
      };

      // Drifting glowing motes along the hollow-cylinder spline (scaled calmly on mega-hubs)
      const moteCount = Math.min(72, Math.max(16, Math.round(length * 2.1 * moteScale)));
      const positions = new Float32Array(moteCount * 3);
      const sizes = new Float32Array(moteCount);
      const phases = new Float32Array(moteCount);
      const mixes = new Float32Array(moteCount);
      const moteMeta = [];

      for (let i = 0; i < moteCount; i++) {
        const t0 = i / moteCount;
        const speedMul = 0.8 + ((i * 37) % 10) * 0.045;
        const swirlRadius = 0.045 + ((i * 19) % 11) * 0.015;
        const swirlAngle = (i * 2.39996) % (Math.PI * 2);
        const swirlFreq = 1.2 + (i % 5) * 0.35;
        sizes[i] = 0.22 + ((i * 29) % 10) * 0.035;
        phases[i] = (i * 0.6180339) % 1;
        mixes[i] = (i % 3) * 0.35;
        moteMeta.push({ t0, speedMul, swirlRadius, swirlAngle, swirlFreq });
      }

      const moteGeo = new THREE.BufferGeometry();
      moteGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
      moteGeo.setAttribute("aSize", new THREE.BufferAttribute(sizes, 1));
      moteGeo.setAttribute("aPhase", new THREE.BufferAttribute(phases, 1));
      moteGeo.setAttribute("aMix", new THREE.BufferAttribute(mixes, 1));

      const moteMat = new THREE.ShaderMaterial({
        vertexShader: MOTE_VERT,
        fragmentShader: MOTE_FRAG,
        transparent: true,
        depthWrite: false,
        blending: THREE.NormalBlending,
        uniforms: {
          uTime: { value: this.time },
          uOpacity: { value: 0 },
          uPixelRatio: { value: this.pixelRatio },
          uOuterColor: { value: outerColor.clone() },
          uCoreColor: { value: coreColor.clone() },
        },
      });

      const motes = new THREE.Points(moteGeo, moteMat);
      motes.frustumCulled = false;
      motes.renderOrder = 12;

      this.group.add(outerMesh, coreMesh, motes);
      this.streams.push({
        conn,
        curve,
        length,
        outerMesh,
        coreMesh,
        motes,
        moteMeta,
        targetId: conn.targetId,
      });
    });

    // Perimeter canvas aura motes oriented in the painting's exact local rightWorld & upWorld basis
    const hasOut = outboundNames.length > 0;
    const hasIn = inboundNames.length > 0;
    if (hasOut || hasIn) {
      const basis = getRecordBasis(record);
      const count = 22;
      const positions = new Float32Array(count * 3);
      const sizes = new Float32Array(count);
      const phases = new Float32Array(count);
      const mixes = new Float32Array(count);
      const auraMeta = [];

      for (let i = 0; i < count; i++) {
        const angle = (i / count) * Math.PI * 2;
        const rx = (0.56 + ((i * 13) % 7) * 0.03) * (basis.widthM + 0.34);
        const ry = (0.56 + ((i * 17) % 7) * 0.03) * (basis.heightM + 0.34);
        const depth = 0.1 + (i % 5) * 0.05;
        sizes[i] = 0.18 + (i % 6) * 0.028;
        phases[i] = (i * 0.37) % 1;
        mixes[i] = (i % 4) * 0.28;
        auraMeta.push({ angle, rx, ry, depth, drift: 0.22 + (i % 4) * 0.09 });
      }

      const auraGeo = new THREE.BufferGeometry();
      auraGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
      auraGeo.setAttribute("aSize", new THREE.BufferAttribute(sizes, 1));
      auraGeo.setAttribute("aPhase", new THREE.BufferAttribute(phases, 1));
      auraGeo.setAttribute("aMix", new THREE.BufferAttribute(mixes, 1));

      const auraMat = new THREE.ShaderMaterial({
        vertexShader: MOTE_VERT,
        fragmentShader: MOTE_FRAG,
        transparent: true,
        depthWrite: false,
        blending: THREE.NormalBlending,
        uniforms: {
          uTime: { value: this.time },
          uOpacity: { value: 0 },
          uPixelRatio: { value: this.pixelRatio },
          uOuterColor: { value: (hasOut && !hasIn ? OUTBOUND_OUTER : INBOUND_OUTER).clone() },
          uCoreColor: { value: (hasOut && !hasIn ? OUTBOUND_CORE : INBOUND_CORE).clone() },
        },
      });

      const points = new THREE.Points(auraGeo, auraMat);
      points.frustumCulled = false;
      points.renderOrder = 12;
      this.group.add(points);
      this.aura = {
        points,
        material: auraMat,
        meta: auraMeta,
        center: record.centerWorld.clone(),
        normal: basis.normal,
        right: basis.right,
        up: basis.up,
      };
    }

    this._hudState = {
      enabled: this.enabled,
      mode: this.mode,
      modeLabel: MODE_LABELS[this.mode],
      visible: this.enabled && this.streams.length > 0,
      artworkTitle: record.artwork.title,
      inbound: [...new Set(inboundNames)],
      outbound: [...new Set(outboundNames)],
    };
  }

  pickFocusArtwork(playerPos, playerForward, hoveredArtwork, inspectRecord, isFloating = false) {
    if (inspectRecord?.artwork?.connections?.length) {
      return inspectRecord;
    }
    if (hoveredArtwork?.artwork?.connections?.length) {
      return hoveredArtwork;
    }
    if (isFloating) {
      return null;
    }

    const artworks = this.worldManager?.allArtworks;
    if (!Array.isArray(artworks) || artworks.length === 0) return null;

    let best = null;
    let bestScore = Infinity;
    const toArt = new THREE.Vector3();

    for (const rec of artworks) {
      if (!rec?.artwork?.connections?.length) continue;
      const dist = playerPos.distanceTo(rec.centerWorld);
      if (dist > 6.2) continue;

      toArt.subVectors(rec.centerWorld, playerPos);
      const len = toArt.length();
      const dot = len > 0.01 ? toArt.dot(playerForward) / len : 1;

      // Prefer paintings in front of the visitor, or very close beside them
      if (dot < 0.12 && dist > 3.6) continue;
      const score = dist - dot * 1.4;
      if (score < bestScore) {
        bestScore = score;
        best = rec;
      }
    }
    return best;
  }

  update(dt, playerPos, playerForward, hoveredArtwork, inspectRecord, isFloating = false) {
    const clampedDt = Number.isFinite(dt) ? THREE.MathUtils.clamp(dt, 0, 0.05) : 0;
    this.time += clampedDt;

    // Build ambient constellation once CylinderWorld's connected artworks are populated
    const allArtworks = this.worldManager?.allArtworks;
    if (Array.isArray(allArtworks) && allArtworks.length > 0) {
      let connectedCount = 0;
      for (let i = 0; i < allArtworks.length; i++) {
        if (allArtworks[i]?.artwork?.connections?.length > 0) connectedCount++;
      }
      if (connectedCount > 0 && connectedCount !== this._constellationConnectedCount) {
        this.buildConstellation();
      }
    }

    if (this.mode === 2) {
      this.fade = Math.max(0, this.fade - clampedDt * 2.5);
      this.constellationOpacity = Math.max(0, this.constellationOpacity - clampedDt * 2.5);
      this.group.visible = this.fade > 0.005;
      if (this.constellationMesh && this.constellationMat) {
        this.constellationMat.uniforms.uTime.value = this.time;
        this.constellationMat.uniforms.uOpacity.value = this.constellationOpacity;
        this.constellationMesh.visible = this.constellationOpacity > 0.004;
      }
      if (this.constellationMotes && this.constellationMoteMat) {
        this.constellationMoteMat.uniforms.uTime.value = this.time;
        this.constellationMoteMat.uniforms.uOpacity.value = Math.min(0.95, this.constellationOpacity * 1.65);
        this.constellationMotes.visible = this.constellationOpacity > 0.004;
      }
      if (this.group.visible) {
        this.applyUniforms();
      }
      this._hudState.enabled = false;
      this._hudState.visible = false;
      return;
    }

    const candidate = this.pickFocusArtwork(
      playerPos,
      playerForward,
      hoveredArtwork,
      inspectRecord,
      isFloating
    );
    if (candidate) {
      this.lingerTimer = 12.0; // Stay alive for 12s after stepping away so you can walk under a ribbon across the world
      if (candidate.artwork.id !== this.activeArtworkId) {
        this.buildForArtwork(candidate);
        this.fade = 0.08;
      }
    } else if (this.activeArtworkId) {
      // Distance-aware linger: decay quickly if floating > 20m away from the focused painting
      if (isFloating && this.activeRecord?.centerWorld && playerPos) {
        if (playerPos.distanceTo(this.activeRecord.centerWorld) > 20.0) {
          this.lingerTimer = Math.min(this.lingerTimer, 0.35);
        }
      }
      this.lingerTimer -= clampedDt;
      if (this.lingerTimer <= 0) {
        this.fade = Math.max(0, this.fade - clampedDt * (isFloating ? 3.2 : 1.4));
        if (this.fade <= 0.005) {
          this.clearStreams();
          this.activeArtworkId = null;
          this.activeRecord = null;
          this._hudState = {
            enabled: this.enabled,
            mode: this.mode,
            modeLabel: MODE_LABELS[this.mode],
            visible: false,
            artworkTitle: "",
            inbound: [],
            outbound: [],
          };
        }
      }
    }

    if (this.streams.length > 0 && this.lingerTimer > 0) {
      // Soften slightly during Inspect Mode or on dense mega-hubs so ribbons stay luminous, never blown out
      const hubFade = this.streams.length >= 13 ? 0.84 : 1.0;
      const targetFade = inspectRecord ? 0.52 : hubFade;
      this.fade = THREE.MathUtils.lerp(this.fade, targetFade, Math.min(1, clampedDt * 3.8));
      this._hudState.visible = this.enabled && this.fade > 0.02;
    }

    // Update permanent ambient constellation opacity & starlight motes (Mode 0 only)
    if (this.constellationMesh && this.constellationMat) {
      let targetConstellation = 0;
      if (this.mode === 0) {
        if (isFloating) {
          targetConstellation = 0.36;
        } else if (this.streams.length > 0 && this.fade > 0.2) {
          targetConstellation = 0.08;
        } else {
          targetConstellation = 0.18;
        }
      }
      this.constellationOpacity = THREE.MathUtils.lerp(
        this.constellationOpacity,
        targetConstellation,
        Math.min(1, clampedDt * 4.0)
      );
      const visible = this.constellationOpacity > 0.004;
      this.constellationMat.uniforms.uTime.value = this.time;
      this.constellationMat.uniforms.uOpacity.value = this.constellationOpacity;
      if (this.constellationMat.uniforms.uNearFade) {
        const targetNearFade = isFloating ? 0.0 : 1.0;
        this.constellationMat.uniforms.uNearFade.value = THREE.MathUtils.lerp(
          this.constellationMat.uniforms.uNearFade.value,
          targetNearFade,
          Math.min(1, clampedDt * 4.5)
        );
      }
      this.constellationMesh.visible = visible;

      if (this.constellationMotes && this.constellationMoteMat) {
        this.constellationMoteMat.uniforms.uTime.value = this.time;
        this.constellationMoteMat.uniforms.uOpacity.value = Math.min(0.95, this.constellationOpacity * 1.65);
        this.constellationMotes.visible = visible;
        if (visible) {
          this.animateConstellationMotes();
        }
      }
    }

    this.group.visible = this.fade > 0.005 && this.streams.length > 0;
    if (!this.group.visible) return;

    this.applyUniforms();
    this.animateMotes();
  }

  animateConstellationMotes() {
    if (!this.constellationMotes || this.constellationCurves.length === 0) return;
    const posAttr = this.constellationMotes.geometry.attributes.position;
    const tAttr = this.constellationMotes.geometry.attributes.aT;
    const arr = posAttr.array;
    const tArr = tAttr.array;
    const pt = new THREE.Vector3();

    for (let i = 0; i < this.constellationMoteMeta.length; i++) {
      const m = this.constellationMoteMeta[i];
      const entry = this.constellationCurves[m.curveIdx];
      if (!entry?.curve?.points || entry.curve.points.length < 2) continue;

      const tRate = 1.15 / Math.max(6.0, entry.length);
      const rawT = m.t0 + this.time * tRate * m.speedMul;
      const wrapped = Number.isFinite(rawT) ? ((rawT % 1.0) + 1.0) % 1.0 : 0.0;
      const t = THREE.MathUtils.clamp(wrapped, 0.0, 0.999999);

      entry.curve.getPointAt(t, pt);
      arr[i * 3] = pt.x;
      arr[i * 3 + 1] = pt.y;
      arr[i * 3 + 2] = pt.z;
      tArr[i] = t;
    }
    posAttr.needsUpdate = true;
    tAttr.needsUpdate = true;
  }

  applyUniforms() {
    for (const s of this.streams) {
      s.outerMesh.material.uniforms.uTime.value = this.time;
      s.outerMesh.material.uniforms.uOpacity.value = this.fade;
      s.coreMesh.material.uniforms.uTime.value = this.time;
      s.coreMesh.material.uniforms.uOpacity.value = this.fade;
      s.motes.material.uniforms.uTime.value = this.time;
      s.motes.material.uniforms.uOpacity.value = this.fade;
    }
    if (this.aura) {
      this.aura.material.uniforms.uTime.value = this.time;
      this.aura.material.uniforms.uOpacity.value = this.fade * 0.85;
    }
  }

  animateMotes() {
    const pt = new THREE.Vector3();
    const tan = new THREE.Vector3();
    const up = new THREE.Vector3(0, 1, 0);
    const sideA = new THREE.Vector3();
    const sideB = new THREE.Vector3();

    for (const s of this.streams) {
      if (!s.curve?.points || s.curve.points.length < 2) continue;
      const posAttr = s.motes.geometry.attributes.position;
      const arr = posAttr.array;
      // Constant physical travel speed (~2.4 m/s) regardless of ribbon length
      const safeLength = Number.isFinite(s.length) && s.length > 0 ? s.length : 10.0;
      const tRate = 2.35 / Math.max(4.0, safeLength);

      for (let i = 0; i < s.moteMeta.length; i++) {
        const m = s.moteMeta[i];
        const rawT = m.t0 + this.time * tRate * m.speedMul;
        const wrapped = Number.isFinite(rawT) ? ((rawT % 1.0) + 1.0) % 1.0 : 0.0;
        const t = THREE.MathUtils.clamp(wrapped, 0.0, 0.999999);
        s.curve.getPointAt(t, pt);
        s.curve.getTangentAt(t, tan);

        sideA.crossVectors(tan, up);
        if (sideA.lengthSq() < 0.001) sideA.set(1, 0, 0);
        else sideA.normalize();
        sideB.crossVectors(tan, sideA).normalize();

        const swirl = m.swirlAngle + this.time * m.swirlFreq + t * 8.0;
        const envelope = Math.sin(t * Math.PI); // Tuck tightly into frame at endpoints
        const r = m.swirlRadius * (0.35 + 0.65 * envelope);

        arr[i * 3] = pt.x + (sideA.x * Math.cos(swirl) + sideB.x * Math.sin(swirl)) * r;
        arr[i * 3 + 1] = pt.y + (sideA.y * Math.cos(swirl) + sideB.y * Math.sin(swirl)) * r;
        arr[i * 3 + 2] = pt.z + (sideA.z * Math.cos(swirl) + sideB.z * Math.sin(swirl)) * r;
      }
      posAttr.needsUpdate = true;
    }

    if (this.aura) {
      const { points, meta, center, normal, right, up: localUp } = this.aura;
      const posAttr = points.geometry.attributes.position;
      const arr = posAttr.array;
      for (let i = 0; i < meta.length; i++) {
        const m = meta[i];
        const a = m.angle + this.time * m.drift;
        const pulse = 1.0 + 0.08 * Math.sin(this.time * 1.8 + i);
        const xOff = Math.cos(a) * m.rx * pulse;
        const yOff = Math.sin(a) * m.ry * pulse;
        const zOff = m.depth + 0.08 * Math.sin(this.time * 1.4 + i * 1.3);
        arr[i * 3] = center.x + right.x * xOff + localUp.x * yOff + normal.x * zOff;
        arr[i * 3 + 1] = center.y + right.y * xOff + localUp.y * yOff + normal.y * zOff;
        arr[i * 3 + 2] = center.z + right.z * xOff + localUp.z * yOff + normal.z * zOff;
      }
      posAttr.needsUpdate = true;
    }
  }
}
