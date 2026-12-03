import * as THREE from "three";
import { lerpAngle } from "app/utils/math";

const COAT_PALETTE = [
  0x2c2e33,
  0xbca382,
  0xdbd5c9,
  0x2a394a,
  0x4f5a48,
  0x7a7670,
  0x4e3c34,
  0x6b3a3a,
  0x576670,
  0x9a8f80,
];

const PANTS_PALETTE = [
  0x1d1e21,
  0x2c3645,
  0x4a4742,
  0xd5cfc4,
  0x6d6255,
];

const SKIN_PALETTE = [
  0xf2d6c3,
  0xe4bc9e,
  0xc99672,
  0x9b6b4c,
  0x6e4733,
  0xe9c9b1,
];

const HAIR_PALETTE = [
  0x1d1a18,
  0x3b2b22,
  0x5c3e2b,
  0x8a6d4b,
  0xa99e92,
  0x703929,
];

let SHARED = null;

function getSharedAssets(contactShadowMat) {
  if (SHARED) return SHARED;

  const geo = {
    pelvis: new THREE.SphereGeometry(0.145, 14, 10),
    torsoShort: new THREE.CylinderGeometry(0.15, 0.135, 0.48, 16),
    torsoCoat: new THREE.CylinderGeometry(0.155, 0.185, 0.68, 16),
    shoulderCap: new THREE.SphereGeometry(0.056, 10, 8),
    neck: new THREE.CylinderGeometry(0.045, 0.052, 0.1, 10),
    head: new THREE.SphereGeometry(0.1, 24, 18),
    upperArm: new THREE.CapsuleGeometry(0.042, 0.23, 6, 10),
    foreArm: new THREE.CapsuleGeometry(0.036, 0.22, 6, 10),
    hand: new THREE.SphereGeometry(0.034, 8, 8),
    thigh: new THREE.CapsuleGeometry(0.06, 0.38, 6, 10),
    shin: new THREE.CapsuleGeometry(0.048, 0.38, 6, 10),
    shoe: new THREE.BoxGeometry(0.095, 0.06, 0.22),
    tote: new THREE.BoxGeometry(0.07, 0.32, 0.29),
    toteStrap: new THREE.BoxGeometry(0.025, 0.34, 0.03),
    hairCrop: new THREE.SphereGeometry(0.106, 24, 16, 0, Math.PI * 2, 0, Math.PI * 0.50),
    hairBun: new THREE.SphereGeometry(0.048, 12, 10),
    hairBob: new THREE.CylinderGeometry(0.107, 0.116, 0.155, 24, 1, true, Math.PI * 0.34, Math.PI * 1.32),
    hairBeanie: new THREE.SphereGeometry(0.108, 24, 16, 0, Math.PI * 2, 0, Math.PI * 0.50),
    beanieCuff: new THREE.TorusGeometry(0.105, 0.014, 10, 24),
    shadowDisc: new THREE.PlaneGeometry(0.76, 0.76),
    badgeCard: new THREE.BoxGeometry(0.068, 0.09, 0.008),
    lanyard: new THREE.TorusGeometry(0.11, 0.007, 6, 16, Math.PI),
    docentDiamond: new THREE.OctahedronGeometry(0.105, 0),
    hitCylinder: new THREE.CylinderGeometry(0.28, 0.28, 1.78, 8),
  };

  const makeMatMap = (hexList, roughness = 0.8, side = THREE.FrontSide) =>
    hexList.map(
      (color) =>
        new THREE.MeshStandardMaterial({
          color,
          roughness,
          metalness: 0.02,
          side,
        })
    );

  const mats = {
    coats: makeMatMap(COAT_PALETTE, 0.82),
    pants: makeMatMap(PANTS_PALETTE, 0.86),
    skins: makeMatMap(SKIN_PALETTE, 0.68),
    hairs: makeMatMap(HAIR_PALETTE, 0.76, THREE.DoubleSide),
    shoe: new THREE.MeshStandardMaterial({ color: 0x1e1d1b, roughness: 0.65, metalness: 0.05 }),
    tote: new THREE.MeshStandardMaterial({ color: 0xd8cfbe, roughness: 0.88, metalness: 0.0 }),
    beanie: new THREE.MeshStandardMaterial({ color: 0x2f353b, roughness: 0.9, metalness: 0.0, side: THREE.DoubleSide }),
    badgeWhite: new THREE.MeshStandardMaterial({ color: 0xfaf8f2, roughness: 0.6, metalness: 0.05 }),
    bronze: new THREE.MeshStandardMaterial({ color: 0x9b7c4a, roughness: 0.35, metalness: 0.65, emissive: 0x3b2c14, emissiveIntensity: 0.2 }),
    hitInvisible: new THREE.MeshBasicMaterial({ transparent: true, opacity: 0.0, depthWrite: false }),
    shadow: contactShadowMat,
  };

  SHARED = { geo, mats };
  return SHARED;
}

function createDocentNameplateSprite(docentName, tourShortTitle) {
  const w = 512;
  const h = 152;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");

  const pad = 10;
  const rw = w - pad * 2;
  const rh = h - pad * 2;
  const rad = 22;

  ctx.clearRect(0, 0, w, h);
  ctx.beginPath();
  ctx.roundRect(pad, pad, rw, rh, rad);
  ctx.fillStyle = "rgba(252, 251, 248, 0.94)";
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = "#8e7348";
  ctx.stroke();

  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillStyle = "#181816";
  ctx.font = "600 33px Inter, -apple-system, sans-serif";
  ctx.fillText(`◈  ${docentName}`, w / 2, h * 0.38);

  if (tourShortTitle) {
    ctx.fillStyle = "#8e7348";
    ctx.font = "500 24px Inter, -apple-system, sans-serif";
    ctx.fillText(tourShortTitle.toUpperCase(), w / 2, h * 0.71);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  const mat = new THREE.SpriteMaterial({
    map: tex,
    transparent: true,
    depthWrite: false,
  });
  const sprite = new THREE.Sprite(mat);
  sprite.scale.set(1.06, 0.315, 1);
  sprite.position.set(0, 2.34, 0);
  return sprite;
}

export class VisitorFigure {
  constructor(rng, contactShadowMat, options = {}) {
    const { geo, mats } = getSharedAssets(contactShadowMat);

    this.root = new THREE.Group();
    this.role = options.role || "visitor";
    this.heightScale = this.role === "docent" ? 0.98 + rng() * 0.08 : 0.93 + rng() * 0.16; // ~1.58m - 1.86m
    this.poseSeed = rng() * 10;
    this.admireStyle = Math.floor(rng() * 3); // 0: clasp-back, 1: folded/waist, 2: chin-contemplate
    this.walkPhase = rng() * Math.PI * 2;
    this.admirePhase = rng() * Math.PI * 2;

    let coatIdx = Math.floor(rng() * COAT_PALETTE.length);
    if (options.blazerHex !== undefined) {
      const found = COAT_PALETTE.indexOf(options.blazerHex);
      if (found >= 0) coatIdx = found;
    }
    const coatMat = mats.coats[coatIdx];

    const pantIdx = this.role === "docent" ? Math.floor(rng() * 3) : Math.floor(rng() * PANTS_PALETTE.length);
    const pantMat = mats.pants[pantIdx];

    const skinMat = mats.skins[Math.floor(rng() * mats.skins.length)];
    const hairMat = mats.hairs[Math.floor(rng() * mats.hairs.length)];
    const wearsLongCoat = this.role === "docent" ? false : rng() > 0.45;
    const hasTote = this.role === "docent" ? false : rng() < 0.36;
    const hairStyle = this.role === "docent" ? Math.floor(rng() * 3) : Math.floor(rng() * 5);

    // Ground contact shadow
    this.shadowDisc = new THREE.Mesh(geo.shadowDisc, mats.shadow);
    this.shadowDisc.rotation.x = -Math.PI / 2;
    this.shadowDisc.position.y = 0.005;
    this.root.add(this.shadowDisc);

    // Articulated body container scaled to human height
    this.bodyGroup = new THREE.Group();
    this.bodyGroup.scale.setScalar(this.heightScale);
    this.root.add(this.bodyGroup);

    this.pelvis = new THREE.Group();
    this.pelvis.position.y = 0.88;
    this.bodyGroup.add(this.pelvis);

    const pelvisMesh = new THREE.Mesh(geo.pelvis, pantMat);
    pelvisMesh.scale.set(1.02, 0.72, 0.84);
    this.pelvis.add(pelvisMesh);

    // Torso
    this.torso = new THREE.Group();
    this.pelvis.add(this.torso);

    const torsoMesh = new THREE.Mesh(wearsLongCoat ? geo.torsoCoat : geo.torsoShort, coatMat);
    torsoMesh.scale.set(1.05, 1.0, 0.74);
    torsoMesh.position.y = wearsLongCoat ? 0.16 : 0.235;
    this.torso.add(torsoMesh);

    // Smooth upper-chest yoke and tucked shoulders (fully encloses top cylinder rim)
    const chestYoke = new THREE.Mesh(geo.pelvis, coatMat);
    chestYoke.scale.set(1.07, 0.54, 0.76);
    chestYoke.position.y = 0.452;
    this.torso.add(chestYoke);

    for (const sx of [-0.155, 0.155]) {
      const sh = new THREE.Mesh(geo.shoulderCap, coatMat);
      sh.position.set(sx, 0.44, 0);
      this.torso.add(sh);
    }

    // Optional museum tote bag
    if (hasTote) {
      const side = rng() > 0.5 ? 1 : -1;
      const tote = new THREE.Mesh(geo.tote, mats.tote);
      tote.position.set(side * 0.2, 0.08, -0.02);
      const strap = new THREE.Mesh(geo.toteStrap, mats.tote);
      strap.position.set(side * 0.175, 0.32, 0);
      this.torso.add(tote, strap);
    }

    // Docent lanyard & museum ID card + floating bronze badge diamond & nameplate beacon
    this.docentEmblem = null;
    this.docentLabel = null;
    if (this.role === "docent") {
      const badge = new THREE.Mesh(geo.badgeCard, mats.badgeWhite);
      badge.position.set(0.03, 0.30, 0.132);
      const lanyard = new THREE.Mesh(geo.lanyard, mats.bronze);
      lanyard.rotation.x = Math.PI * 0.56;
      lanyard.rotation.z = Math.PI;
      lanyard.position.set(0, 0.48, 0.055);
      this.torso.add(badge, lanyard);

      this.docentEmblem = new THREE.Mesh(geo.docentDiamond, mats.bronze);
      this.docentEmblem.scale.set(1.0, 1.45, 0.48);
      this.docentEmblem.position.set(0, 2.04, 0);
      this.root.add(this.docentEmblem);

      if (options.docentName) {
        this.docentLabel = createDocentNameplateSprite(options.docentName, options.tourShortTitle || "");
        this.root.add(this.docentLabel);
      }
    }

    // Invisible raycast hit cylinder (visible=true with opacity=0 so Raycaster hits it)
    this.hitMesh = new THREE.Mesh(geo.hitCylinder, mats.hitInvisible);
    this.hitMesh.position.y = 0.9;
    this.root.add(this.hitMesh);

    // Head & Neck
    this.headPivot = new THREE.Group();
    this.headPivot.position.y = 0.52;
    this.torso.add(this.headPivot);

    const neck = new THREE.Mesh(geo.neck, skinMat);
    neck.position.y = 0.04;
    const head = new THREE.Mesh(geo.head, skinMat);
    head.scale.set(0.92, 1.12, 0.96);
    head.position.y = 0.16;
    this.headPivot.add(neck, head);

    // Sculpted open-front hair silhouettes tilted slightly back to keep face smooth & unclipped
    if (hairStyle === 0 || hairStyle === 1) {
      const crop = new THREE.Mesh(geo.hairCrop, hairMat);
      crop.position.set(0, 0.172, -0.012);
      crop.rotation.x = -0.22;
      crop.scale.set(0.99, 1.13, 1.03);
      this.headPivot.add(crop);
      if (hairStyle === 1) {
        const bun = new THREE.Mesh(geo.hairBun, hairMat);
        bun.position.set(0, 0.175, -0.116);
        this.headPivot.add(bun);
      }
    } else if (hairStyle === 2) {
      const crop = new THREE.Mesh(geo.hairCrop, hairMat);
      crop.position.set(0, 0.172, -0.011);
      crop.rotation.x = -0.20;
      crop.scale.set(1.0, 1.13, 1.03);
      const bob = new THREE.Mesh(geo.hairBob, hairMat);
      bob.position.set(0, 0.106, -0.010);
      bob.scale.set(1.01, 1.0, 1.02);
      this.headPivot.add(crop, bob);
    } else if (hairStyle === 3) {
      const beanie = new THREE.Mesh(geo.hairBeanie, mats.beanie);
      beanie.position.set(0, 0.178, -0.009);
      beanie.rotation.x = -0.18;
      beanie.scale.set(1.01, 1.12, 1.03);
      const cuff = new THREE.Mesh(geo.beanieCuff, mats.beanie);
      cuff.position.set(0, 0.176, -0.009);
      cuff.rotation.x = Math.PI / 2 - 0.18;
      cuff.scale.set(0.98, 1.01, 1.0);
      this.headPivot.add(beanie, cuff);
    } else {
      const crop = new THREE.Mesh(geo.hairCrop, hairMat);
      crop.position.set(0, 0.174, -0.014);
      crop.scale.set(0.99, 1.13, 1.03);
      crop.rotation.x = -0.32;
      this.headPivot.add(crop);
    }

    // Arms
    const buildArm = (side) => {
      const shoulder = new THREE.Group();
      shoulder.position.set(side * 0.162, 0.44, 0);
      this.torso.add(shoulder);

      const upper = new THREE.Mesh(geo.upperArm, coatMat);
      upper.position.y = -0.12;
      shoulder.add(upper);

      const elbow = new THREE.Group();
      elbow.position.y = -0.26;
      shoulder.add(elbow);

      const fore = new THREE.Mesh(geo.foreArm, coatMat);
      fore.position.y = -0.12;
      const hand = new THREE.Mesh(geo.hand, skinMat);
      hand.position.y = -0.25;
      elbow.add(fore, hand);

      return { shoulder, elbow };
    };

    this.armL = buildArm(-1);
    this.armR = buildArm(1);

    // Legs
    const buildLeg = (side) => {
      const hip = new THREE.Group();
      hip.position.set(side * 0.088, -0.02, 0);
      this.pelvis.add(hip);

      const thigh = new THREE.Mesh(geo.thigh, pantMat);
      thigh.position.y = -0.2;
      hip.add(thigh);

      const knee = new THREE.Group();
      knee.position.y = -0.4;
      hip.add(knee);

      const shin = new THREE.Mesh(geo.shin, pantMat);
      shin.position.y = -0.21;
      const shoe = new THREE.Mesh(geo.shoe, mats.shoe);
      shoe.position.set(0, -0.42, 0.042);
      knee.add(shin, shoe);

      return { hip, knee };
    };

    this.legL = buildLeg(-1);
    this.legR = buildLeg(1);

    this.currentYaw = 0;
  }

  updatePose(dt, mode, speed, targetYaw, gazeOffsetYaw = 0) {
    this.currentYaw = lerpAngle(this.currentYaw, targetYaw, Math.min(1, dt * 7.5));
    this.root.rotation.y = this.currentYaw;

    if (this.docentEmblem) {
      this.docentEmblem.rotation.y += dt * 1.4;
      const bob = Math.sin(this.admirePhase * 1.6) * 0.035;
      this.docentEmblem.position.y = 2.04 + bob;
      if (this.docentLabel) {
        this.docentLabel.position.y = 2.34 + bob * 0.6;
      }
    }

    const blend = Math.min(1, dt * 8.0);

    if (mode === "WALKING" && speed > 0.08) {
      this.walkPhase += dt * speed * 4.7;
      const s = Math.sin(this.walkPhase);
      const c = Math.cos(this.walkPhase);

      this.pelvis.position.y = THREE.MathUtils.lerp(this.pelvis.position.y, 0.88 + Math.abs(c) * 0.022, blend);
      this.torso.rotation.x = THREE.MathUtils.lerp(this.torso.rotation.x, 0.04, blend);

      // Leg stride
      this.legL.hip.rotation.x = THREE.MathUtils.lerp(this.legL.hip.rotation.x, s * 0.44, blend);
      this.legR.hip.rotation.x = THREE.MathUtils.lerp(this.legR.hip.rotation.x, -s * 0.44, blend);
      this.legL.knee.rotation.x = THREE.MathUtils.lerp(this.legL.knee.rotation.x, Math.max(0, -c) * 0.36, blend);
      this.legR.knee.rotation.x = THREE.MathUtils.lerp(this.legR.knee.rotation.x, Math.max(0, c) * 0.36, blend);

      // Opposite arm swing
      this.armL.shoulder.rotation.x = THREE.MathUtils.lerp(this.armL.shoulder.rotation.x, -s * 0.32, blend);
      this.armR.shoulder.rotation.x = THREE.MathUtils.lerp(this.armR.shoulder.rotation.x, s * 0.32, blend);
      this.armL.shoulder.rotation.z = THREE.MathUtils.lerp(this.armL.shoulder.rotation.z, -0.06, blend);
      this.armR.shoulder.rotation.z = THREE.MathUtils.lerp(this.armR.shoulder.rotation.z, 0.06, blend);
      this.armL.elbow.rotation.x = THREE.MathUtils.lerp(this.armL.elbow.rotation.x, -0.18, blend);
      this.armR.elbow.rotation.x = THREE.MathUtils.lerp(this.armR.elbow.rotation.x, -0.18, blend);

      this.headPivot.rotation.y = THREE.MathUtils.lerp(this.headPivot.rotation.y, Math.sin(this.walkPhase * 0.25) * 0.06, blend);
      this.headPivot.rotation.x = THREE.MathUtils.lerp(this.headPivot.rotation.x, 0.02, blend);
      this.headPivot.rotation.z = THREE.MathUtils.lerp(this.headPivot.rotation.z, 0, blend);
    } else if (mode === "SITTING") {
      this.admirePhase += dt * 0.85;
      this.pelvis.position.y = THREE.MathUtils.lerp(this.pelvis.position.y, 0.47, blend);
      this.torso.rotation.x = THREE.MathUtils.lerp(this.torso.rotation.x, -0.04, blend);

      this.legL.hip.rotation.x = THREE.MathUtils.lerp(this.legL.hip.rotation.x, -1.42, blend);
      this.legR.hip.rotation.x = THREE.MathUtils.lerp(this.legR.hip.rotation.x, -1.42, blend);
      this.legL.knee.rotation.x = THREE.MathUtils.lerp(this.legL.knee.rotation.x, 1.44, blend);
      this.legR.knee.rotation.x = THREE.MathUtils.lerp(this.legR.knee.rotation.x, 1.44, blend);

      this.armL.shoulder.rotation.x = THREE.MathUtils.lerp(this.armL.shoulder.rotation.x, -0.22, blend);
      this.armR.shoulder.rotation.x = THREE.MathUtils.lerp(this.armR.shoulder.rotation.x, -0.22, blend);
      this.armL.shoulder.rotation.z = THREE.MathUtils.lerp(this.armL.shoulder.rotation.z, 0.12, blend);
      this.armR.shoulder.rotation.z = THREE.MathUtils.lerp(this.armR.shoulder.rotation.z, -0.12, blend);
      this.armL.elbow.rotation.x = THREE.MathUtils.lerp(this.armL.elbow.rotation.x, -0.78, blend);
      this.armR.elbow.rotation.x = THREE.MathUtils.lerp(this.armR.elbow.rotation.x, -0.78, blend);

      this.headPivot.rotation.y = THREE.MathUtils.lerp(
        this.headPivot.rotation.y,
        Math.sin(this.admirePhase * 0.55) * 0.25,
        blend
      );
      this.headPivot.rotation.x = THREE.MathUtils.lerp(this.headPivot.rotation.x, -0.05, blend);
      this.headPivot.rotation.z = THREE.MathUtils.lerp(this.headPivot.rotation.z, 0, blend);
    } else if (mode === "LECTURING") {
      this.admirePhase += dt * 1.8;
      this.pelvis.position.y = THREE.MathUtils.lerp(this.pelvis.position.y, 0.88, blend);
      this.torso.rotation.x = THREE.MathUtils.lerp(this.torso.rotation.x, 0.02, blend);

      this.legL.hip.rotation.x = THREE.MathUtils.lerp(this.legL.hip.rotation.x, 0.04, blend);
      this.legR.hip.rotation.x = THREE.MathUtils.lerp(this.legR.hip.rotation.x, -0.04, blend);
      this.legL.knee.rotation.x = THREE.MathUtils.lerp(this.legL.knee.rotation.x, 0.04, blend);
      this.legR.knee.rotation.x = THREE.MathUtils.lerp(this.legR.knee.rotation.x, 0.03, blend);

      // Left arm relaxed, right arm gestures warmly toward painting & tour guests
      this.armL.shoulder.rotation.x = THREE.MathUtils.lerp(this.armL.shoulder.rotation.x, -0.18, blend);
      this.armL.shoulder.rotation.z = THREE.MathUtils.lerp(this.armL.shoulder.rotation.z, 0.12, blend);
      this.armL.elbow.rotation.x = THREE.MathUtils.lerp(this.armL.elbow.rotation.x, -0.65, blend);

      const gesture = Math.sin(this.admirePhase) * 0.14;
      this.armR.shoulder.rotation.x = THREE.MathUtils.lerp(this.armR.shoulder.rotation.x, -0.68 + gesture, blend);
      this.armR.shoulder.rotation.z = THREE.MathUtils.lerp(this.armR.shoulder.rotation.z, -0.26, blend);
      this.armR.elbow.rotation.x = THREE.MathUtils.lerp(this.armR.elbow.rotation.x, -0.52 + gesture * 0.5, blend);

      this.headPivot.rotation.y = THREE.MathUtils.lerp(
        this.headPivot.rotation.y,
        gazeOffsetYaw + Math.sin(this.admirePhase * 0.55) * 0.34,
        blend
      );
      this.headPivot.rotation.x = THREE.MathUtils.lerp(this.headPivot.rotation.x, -0.04, blend);
      this.headPivot.rotation.z = THREE.MathUtils.lerp(this.headPivot.rotation.z, Math.sin(this.admirePhase * 0.4) * 0.04, blend);
    } else {
      // ADMIRING / STANDING
      this.admirePhase += dt * 0.9;
      this.pelvis.position.y = THREE.MathUtils.lerp(this.pelvis.position.y, 0.88, blend);
      this.torso.rotation.x = THREE.MathUtils.lerp(this.torso.rotation.x, 0.015, blend);

      this.legL.hip.rotation.x = THREE.MathUtils.lerp(this.legL.hip.rotation.x, 0.03, blend);
      this.legR.hip.rotation.x = THREE.MathUtils.lerp(this.legR.hip.rotation.x, -0.03, blend);
      this.legL.knee.rotation.x = THREE.MathUtils.lerp(this.legL.knee.rotation.x, 0.04, blend);
      this.legR.knee.rotation.x = THREE.MathUtils.lerp(this.legR.knee.rotation.x, 0.02, blend);

      if (this.admireStyle === 0) {
        // Hands clasped gently behind back
        this.armL.shoulder.rotation.x = THREE.MathUtils.lerp(this.armL.shoulder.rotation.x, 0.26, blend);
        this.armR.shoulder.rotation.x = THREE.MathUtils.lerp(this.armR.shoulder.rotation.x, 0.26, blend);
        this.armL.shoulder.rotation.z = THREE.MathUtils.lerp(this.armL.shoulder.rotation.z, 0.16, blend);
        this.armR.shoulder.rotation.z = THREE.MathUtils.lerp(this.armR.shoulder.rotation.z, -0.16, blend);
        this.armL.elbow.rotation.x = THREE.MathUtils.lerp(this.armL.elbow.rotation.x, -0.68, blend);
        this.armR.elbow.rotation.x = THREE.MathUtils.lerp(this.armR.elbow.rotation.x, -0.68, blend);
      } else if (this.admireStyle === 1) {
        // Arms loosely folded in front
        this.armL.shoulder.rotation.x = THREE.MathUtils.lerp(this.armL.shoulder.rotation.x, -0.25, blend);
        this.armR.shoulder.rotation.x = THREE.MathUtils.lerp(this.armR.shoulder.rotation.x, -0.25, blend);
        this.armL.shoulder.rotation.z = THREE.MathUtils.lerp(this.armL.shoulder.rotation.z, 0.22, blend);
        this.armR.shoulder.rotation.z = THREE.MathUtils.lerp(this.armR.shoulder.rotation.z, -0.22, blend);
        this.armL.elbow.rotation.x = THREE.MathUtils.lerp(this.armL.elbow.rotation.x, -1.05, blend);
        this.armR.elbow.rotation.x = THREE.MathUtils.lerp(this.armR.elbow.rotation.x, -1.05, blend);
      } else {
        // Thoughtful right hand raised toward chin
        this.armL.shoulder.rotation.x = THREE.MathUtils.lerp(this.armL.shoulder.rotation.x, -0.14, blend);
        this.armL.shoulder.rotation.z = THREE.MathUtils.lerp(this.armL.shoulder.rotation.z, 0.12, blend);
        this.armL.elbow.rotation.x = THREE.MathUtils.lerp(this.armL.elbow.rotation.x, -0.7, blend);

        this.armR.shoulder.rotation.x = THREE.MathUtils.lerp(this.armR.shoulder.rotation.x, -0.58, blend);
        this.armR.shoulder.rotation.z = THREE.MathUtils.lerp(this.armR.shoulder.rotation.z, -0.24, blend);
        this.armR.elbow.rotation.x = THREE.MathUtils.lerp(this.armR.elbow.rotation.x, -1.62, blend);
      }

      // Contemplative head tilt + gaze scanning across painting
      const headScan = gazeOffsetYaw + Math.sin(this.admirePhase * 0.7) * 0.14;
      const headTilt = Math.sin(this.admirePhase * 0.45 + this.poseSeed) * 0.05;
      this.headPivot.rotation.y = THREE.MathUtils.lerp(this.headPivot.rotation.y, headScan, blend);
      this.headPivot.rotation.x = THREE.MathUtils.lerp(this.headPivot.rotation.x, -0.07, blend);
      this.headPivot.rotation.z = THREE.MathUtils.lerp(this.headPivot.rotation.z, headTilt, blend);
    }
  }
}
