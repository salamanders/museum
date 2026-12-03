import * as THREE from "three";
import { MUSEUM_CONFIG } from "app/config";
import { hashFloat, mulberry32 } from "app/utils/prng";
import { getPortalSignage, getWingForCell, hasEastPortal } from "app/world/wingThemes";
import { buildArtworkInstallation } from "app/world/artworkBuilder";

const PW = MUSEUM_CONFIG.PORTAL_WIDTH;
const PH = MUSEUM_CONFIG.PORTAL_HEIGHT;
const HALF_PW = PW / 2;
const HALF_CELL = MUSEUM_CONFIG.HALF_CELL;
const WALL_T = MUSEUM_CONFIG.WALL_THICKNESS;

export function getCellPortals(gx, gz) {
  return {
    north: true,
    south: true,
    east: hasEastPortal(gx, gz),
    west: hasEastPortal(gx - 1, gz),
  };
}

export function getRoomLayoutSpec(gx, gz) {
  const wing = getWingForCell(gx, gz);
  const portals = getCellPortals(gx, gz);

  let archetype = "salon";
  let hx = 8.2;
  let hz = 6.2;
  let ceilingH = 5.2;

  const inCore = Math.abs(gx) <= 1 && gz >= -1 && gz <= 2;

  if (gx === 0 && gz === 0) {
    archetype = "atrium";
    hx = 8.2;
    hz = 8.2;
    ceilingH = 6.6;
  } else if (inCore) {
    if (gz === 0 || (gx === 0 && gz === 2)) {
      archetype = "grand";
      hx = 8.2;
      hz = 8.2;
      ceilingH = 5.6;
    } else {
      archetype = "salon";
      hx = 8.2;
      hz = 6.4;
      ceilingH = 5.2;
    }
  } else if (gx % 3 === 0 && gz % 3 === 0) {
    archetype = "atrium";
    hx = 8.2;
    hz = 8.2;
    ceilingH = 6.1;
  } else {
    const r = hashFloat(gx, gz, 517);
    if (r < 0.34) {
      archetype = "grand";
      hx = 8.2;
      hz = 8.2;
      ceilingH = 5.5;
    } else if (r < 0.56) {
      archetype = "cabinet";
      hx = 6.2;
      hz = 6.2;
      ceilingH = 4.95;
    } else if (r < 0.78) {
      archetype = "salon";
      hx = 8.2;
      hz = 6.2;
      ceilingH = 5.2;
    } else {
      archetype = "salon";
      hx = 6.2;
      hz = 8.2;
      ceilingH = 5.2;
    }
  }

  return {
    gx,
    gz,
    wing,
    portals,
    archetype,
    hx,
    hz,
    ceilingH,
    floorType: wing.floor,
  };
}

function applyWorldAlignedFloorUV(geo, worldCenterX, worldCenterZ, tileMeters = 2.0) {
  const pos = geo.attributes.position;
  const uv = geo.attributes.uv;
  const scale = 1 / tileMeters;
  // PlaneGeometry rotated -PI/2 around X has local x -> world x, local y -> -world z
  for (let i = 0; i < pos.count; i++) {
    const lx = pos.getX(i);
    const ly = pos.getY(i);
    const wx = worldCenterX + lx;
    const wz = worldCenterZ - ly;
    uv.setXY(i, wx * scale, wz * scale);
  }
  uv.needsUpdate = true;
}

function createSignageTexture(labelText, subText, maxAnisotropy, inkColor = "#222220") {
  const w = 1024;
  const h = 192;
  const maxTextW = w - 64;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");

  ctx.clearRect(0, 0, w, h);

  ctx.fillStyle = inkColor;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";

  const upperTitle = labelText.toUpperCase();
  let titlePx = 42;
  ctx.font = `500 ${titlePx}px Inter, -apple-system, sans-serif`;
  while (titlePx > 26 && ctx.measureText(upperTitle).width > maxTextW) {
    titlePx -= 2;
    ctx.font = `500 ${titlePx}px Inter, -apple-system, sans-serif`;
  }
  ctx.fillText(upperTitle, w / 2, subText ? 74 : h / 2, maxTextW);

  if (subText) {
    const upperSub = subText.toUpperCase();
    let subPx = 23;
    ctx.font = `400 ${subPx}px Inter, -apple-system, sans-serif`;
    while (subPx > 16 && ctx.measureText(upperSub).width > maxTextW) {
      subPx -= 1;
      ctx.font = `400 ${subPx}px Inter, -apple-system, sans-serif`;
    }
    ctx.globalAlpha = 0.72;
    ctx.fillText(upperSub, w / 2, 134, maxTextW);
    ctx.globalAlpha = 1.0;
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAnisotropy;
  return tex;
}

function buildBench(width, depth, materials, disposables, isClassical = false) {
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

export function buildRoom(gx, gz, materials, artworkService) {
  const spec = getRoomLayoutSpec(gx, gz);
  const { wing, portals, archetype, hx, hz, ceilingH, floorType } = spec;
  const isClassical = wing.architecture === "classical";
  const wallMat = materials.wallByKey?.[wing.wallKey] || materials.wallPlaster;
  const trimMat = wing.trimKey === "cedar" ? materials.trimCedar : materials.trimCream;
  const outerCeilMat = isClassical ? materials.classicalCeiling : materials.ceilingSoffit;

  const worldX = gx * MUSEUM_CONFIG.CELL_SIZE;
  const worldZ = gz * MUSEUM_CONFIG.CELL_SIZE;

  const group = new THREE.Group();
  group.position.set(worldX, 0, worldZ);

  const disposables = [];
  const colliders = []; // World-space AABB { minX, maxX, minZ, maxZ }
  const benches = []; // World-space seat slots { pos, lookDir, occupiedBy }
  const wallSlots = [];

  let floorMat = materials.concreteFloor;
  let floorTileM = 2.0;
  if (floorType === "oak") floorMat = materials.oakFloor;
  else if (floorType === "parquet") floorMat = materials.parquetFloor;
  else if (floorType === "marble") {
    floorMat = materials.marbleFloor;
    floorTileM = 3.0;
  }

  const addWorldCollider = (lx, lz, w, d) => {
    colliders.push({
      minX: worldX + lx - w / 2,
      maxX: worldX + lx + w / 2,
      minZ: worldZ + lz - d / 2,
      maxZ: worldZ + lz + d / 2,
    });
  };

  // --- 1. Main Room Floor ---
  const mainFloorGeo = new THREE.PlaneGeometry(hx * 2, hz * 2);
  applyWorldAlignedFloorUV(mainFloorGeo, worldX, worldZ, floorTileM);
  disposables.push(mainFloorGeo);
  const mainFloor = new THREE.Mesh(mainFloorGeo, floorMat);
  mainFloor.rotation.x = -Math.PI / 2;
  group.add(mainFloor);

  // --- 2. Skylight Laylight Ceiling & Lighting Track / Brass Picture Rail ---
  const ceilGroup = new THREE.Group();

  // Perimeter soffit + recessed skylight opening
  const skyW = Math.max(4.4, hx * 2 - 4.2);
  const skyD = Math.max(4.4, hz * 2 - 4.2);
  const borderX = (hx * 2 - skyW) / 2;
  const borderZ = (hz * 2 - skyD) / 2;

  const buildSoffitStrip = (w, d, lx, lz) => {
    const g = new THREE.PlaneGeometry(w, d);
    disposables.push(g);
    const m = new THREE.Mesh(g, outerCeilMat);
    m.rotation.x = Math.PI / 2;
    m.position.set(lx, ceilingH, lz);
    ceilGroup.add(m);
  };

  buildSoffitStrip(hx * 2, borderZ, 0, -hz + borderZ / 2);
  buildSoffitStrip(hx * 2, borderZ, 0, hz - borderZ / 2);
  buildSoffitStrip(borderX, skyD, -hx + borderX / 2, 0);
  buildSoffitStrip(borderX, skyD, hx - borderX / 2, 0);

  // Coffered skylight recess
  const cofferD = 0.36;
  const skyGeo = new THREE.PlaneGeometry(skyW, skyD);
  disposables.push(skyGeo);
  const skyPlane = new THREE.Mesh(skyGeo, materials.skylightGlass);
  skyPlane.rotation.x = Math.PI / 2;
  skyPlane.position.set(0, ceilingH + cofferD, 0);
  ceilGroup.add(skyPlane);

  // Coffer side baffles
  const baffleNS = new THREE.BoxGeometry(skyW, cofferD, 0.08);
  const baffleEW = new THREE.BoxGeometry(0.08, cofferD, skyD);
  disposables.push(baffleNS, baffleEW);
  for (const sz of [-skyD / 2, skyD / 2]) {
    const b = new THREE.Mesh(baffleNS, outerCeilMat);
    b.position.set(0, ceilingH + cofferD / 2, sz);
    ceilGroup.add(b);
  }
  for (const sx of [-skyW / 2, skyW / 2]) {
    const b = new THREE.Mesh(baffleEW, outerCeilMat);
    b.position.set(sx, ceilingH + cofferD / 2, 0);
    ceilGroup.add(b);
  }

  // Skylight mullions (warm brass in classical Beaux-Arts salons, aluminum in modern wings)
  const cols = archetype === "atrium" ? 3 : 2;
  const mullGeoX = new THREE.BoxGeometry(skyW, 0.045, 0.055);
  const mullGeoZ = new THREE.BoxGeometry(0.055, 0.045, skyD);
  const mullMat = isClassical ? materials.brassRail : materials.mullionAlum;
  disposables.push(mullGeoX, mullGeoZ);
  for (let i = 1; i < cols; i++) {
    const frac = -0.5 + i / cols;
    const mx = new THREE.Mesh(mullGeoX, mullMat);
    mx.position.set(0, ceilingH + cofferD * 0.55, frac * skyD);
    const mz = new THREE.Mesh(mullGeoZ, mullMat);
    mz.position.set(frac * skyW, ceilingH + cofferD * 0.55, 0);
    ceilGroup.add(mx, mz);
  }

  // Perimeter lighting track rail (brass in classical rooms, black in modern)
  const trackY = Math.min(ceilingH - 0.025, 4.82);
  const trackInset = 1.35;
  const trackLenX = Math.max(2, hx * 2 - trackInset * 2);
  const trackLenZ = Math.max(2, hz * 2 - trackInset * 2);
  const trackGeoX = new THREE.BoxGeometry(trackLenX, 0.04, 0.055);
  const trackGeoZ = new THREE.BoxGeometry(0.055, 0.04, trackLenZ);
  const railMat = isClassical ? materials.brassRail : materials.trackBlack;
  disposables.push(trackGeoX, trackGeoZ);
  for (const sz of [-hz + trackInset, hz - trackInset]) {
    const t = new THREE.Mesh(trackGeoX, railMat);
    t.position.set(0, trackY, sz);
    ceilGroup.add(t);
  }
  for (const sx of [-hx + trackInset, hx - trackInset]) {
    const t = new THREE.Mesh(trackGeoZ, railMat);
    t.position.set(sx, trackY, 0);
    ceilGroup.add(t);
  }
  group.add(ceilGroup);

  // --- 3. Walls, Classical Wainscoting/Crown or Modern Shadow-Gap, Stone Portals & Artwork Slots ---
  const buildWallPanel = (
    w,
    h,
    lx,
    ly,
    lz,
    rotY,
    { addBase = true, addCrown = false, isDoubleSided = false, wallMaterial = wallMat, isPortalJamb = false } = {}
  ) => {
    const wallGroup = new THREE.Group();
    wallGroup.position.set(lx, 0, lz);
    wallGroup.rotation.y = rotY;

    if (!isClassical) {
      if (addBase && ly - h / 2 < 0.02) {
        const gapH = 0.034;
        const wallH = h - gapH;
        const geo = new THREE.BoxGeometry(w, wallH, WALL_T);
        const revGeo = new THREE.BoxGeometry(w, gapH, WALL_T - 0.028);
        disposables.push(geo, revGeo);

        const mesh = new THREE.Mesh(geo, wallMaterial);
        mesh.position.set(0, gapH + wallH / 2, 0);
        const rev = new THREE.Mesh(revGeo, materials.shadowReveal);
        rev.position.set(0, gapH / 2, 0);
        wallGroup.add(mesh, rev);
      } else {
        const geo = new THREE.BoxGeometry(w, h, WALL_T);
        disposables.push(geo);
        const mesh = new THREE.Mesh(geo, wallMaterial);
        mesh.position.set(0, ly, 0);
        wallGroup.add(mesh);
      }
      group.add(wallGroup);
      return;
    }

    // Classical Beaux-Arts wall with stepped baseboard, low dado rail & crown cornice
    const geo = new THREE.BoxGeometry(w, h, WALL_T);
    disposables.push(geo);
    const mesh = new THREE.Mesh(geo, wallMaterial);
    mesh.position.set(0, ly, 0);
    wallGroup.add(mesh);

    const sides = isDoubleSided ? [1, -1] : [1];
    if (addBase && ly - h / 2 < 0.02) {
      const baseGeo = new THREE.BoxGeometry(w, 0.14, 0.03);
      const dadoGeo = new THREE.BoxGeometry(w, 0.24, 0.012);
      const railGeo = new THREE.BoxGeometry(w, 0.04, 0.028);
      disposables.push(baseGeo, dadoGeo, railGeo);
      const mMat = isPortalJamb ? materials.portalLimestone : trimMat;
      for (const s of sides) {
        const base = new THREE.Mesh(baseGeo, mMat);
        base.position.set(0, 0.07, s * (WALL_T / 2 + 0.015));
        const dado = new THREE.Mesh(dadoGeo, mMat);
        dado.position.set(0, 0.26, s * (WALL_T / 2 + 0.006));
        const cap = new THREE.Mesh(railGeo, mMat);
        cap.position.set(0, 0.4, s * (WALL_T / 2 + 0.014));
        wallGroup.add(base, dado, cap);
      }
    }

    // Upper crown molding & brass picture rail on gallery walls & doorway lintels (skip low portal tunnel jambs)
    if (!isPortalJamb && (addCrown || h >= 3.7)) {
      const topY = ly + h / 2;
      const crownLowGeo = new THREE.BoxGeometry(w, 0.09, 0.05);
      const crownHighGeo = new THREE.BoxGeometry(w, 0.1, 0.095);
      const picRailGeo = new THREE.BoxGeometry(w, 0.024, 0.02);
      disposables.push(crownLowGeo, crownHighGeo, picRailGeo);
      for (const s of sides) {
        const cl = new THREE.Mesh(crownLowGeo, trimMat);
        cl.position.set(0, topY - 0.145, s * (WALL_T / 2 + 0.025));
        const ch = new THREE.Mesh(crownHighGeo, trimMat);
        ch.position.set(0, topY - 0.05, s * (WALL_T / 2 + 0.047));
        const pr = new THREE.Mesh(picRailGeo, materials.brassRail);
        pr.position.set(0, topY - 0.34, s * (WALL_T / 2 + 0.01));
        wallGroup.add(cl, ch, pr);
      }
    }

    group.add(wallGroup);
  };

  const buildSideWall = (dir) => {
    const isNS = dir === "north" || dir === "south";
    const sign = dir === "south" || dir === "east" ? 1 : -1;
    const innerDist = isNS ? hz : hx;
    const spanHalf = isNS ? hx : hz;
    const rotY = isNS ? (sign > 0 ? Math.PI : 0) : sign > 0 ? -Math.PI / 2 : Math.PI / 2;
    const normal = isNS ? new THREE.Vector3(0, 0, -sign) : new THREE.Vector3(-sign, 0, 0);
    const isOpen = portals[dir];

    const placeSlotOnSegment = (segCenterAlong, segWidth, isHero) => {
      if (segWidth < 2.3) return;
      if (segWidth >= 10.5) {
        // Large unbroken gallery wall: hang two balanced works or one monumental + companion
        const offset = Math.min(3.5, segWidth * 0.24);
        for (const s of [-offset, offset]) {
          const lx = isNS ? segCenterAlong + s : sign * innerDist;
          const lz = isNS ? sign * innerDist : segCenterAlong + s;
          wallSlots.push({
            localPos: new THREE.Vector3(lx, 0, lz),
            normal: normal.clone(),
            maxWidthM: segWidth * 0.44,
            maxHeightM: ceilingH - 1.3,
            ceilingH,
            isHero: true,
            isClassical,
          });
        }
      } else {
        const lx = isNS ? segCenterAlong : sign * innerDist;
        const lz = isNS ? sign * innerDist : segCenterAlong;
        wallSlots.push({
          localPos: new THREE.Vector3(lx, 0, lz),
          normal: normal.clone(),
          maxWidthM: segWidth - 0.3,
          maxHeightM: ceilingH - 1.3,
          ceilingH,
          isHero,
          isClassical,
        });
      }
    };

    if (!isOpen) {
      const fullW = spanHalf * 2;
      const wallOffset = sign * (innerDist + WALL_T / 2);
      buildWallPanel(fullW + WALL_T * 2, ceilingH, isNS ? 0 : wallOffset, ceilingH / 2, isNS ? wallOffset : 0, rotY);
      if (isNS) {
        addWorldCollider(0, wallOffset, fullW + WALL_T * 2, WALL_T);
      } else {
        addWorldCollider(wallOffset, 0, WALL_T, fullW + WALL_T * 2);
      }
      placeSlotOnSegment(0, fullW, true);
    } else {
      const LINER_T = 0.018;
      const SOFFIT_T = 0.022;
      const portalMat = isClassical ? materials.portalLimestone : outerCeilMat;
      const sideW = spanHalf - HALF_PW - LINER_T;
      const wallOffset = sign * (innerDist + WALL_T / 2);

      for (const sideSign of [-1, 1]) {
        const centerAlong = sideSign * (HALF_PW + LINER_T + sideW / 2);
        const lx = isNS ? centerAlong : wallOffset;
        const lz = isNS ? wallOffset : centerAlong;
        buildWallPanel(sideW, ceilingH, lx, ceilingH / 2, lz, rotY);

        const colSideW = sideW + LINER_T;
        const colAlong = sideSign * (HALF_PW + colSideW / 2);
        if (isNS) {
          addWorldCollider(colAlong, wallOffset, colSideW, WALL_T);
        } else {
          addWorldCollider(wallOffset, colAlong, WALL_T, colSideW);
        }

        placeSlotOnSegment(centerAlong, sideW, false);

        // Clean doorway reveal side liners across wall thickness (eliminates wall-edge green/cream clipping)
        const linerGeo = new THREE.BoxGeometry(
          isNS ? LINER_T : WALL_T,
          PH,
          isNS ? WALL_T : LINER_T
        );
        disposables.push(linerGeo);
        const linerMesh = new THREE.Mesh(linerGeo, portalMat);
        const linerAlong = sideSign * (HALF_PW + LINER_T / 2);
        linerMesh.position.set(
          isNS ? linerAlong : wallOffset,
          PH / 2,
          isNS ? wallOffset : linerAlong
        );
        group.add(linerMesh);
      }

      // Upper portal lintel starting cleanly above doorway soffit slab (zero Y-plane Z-fighting)
      const lintelBottom = PH + SOFFIT_T;
      const lintelH = ceilingH - lintelBottom;
      if (lintelH > 0.05) {
        buildWallPanel(
          PW + LINER_T * 2,
          lintelH,
          isNS ? 0 : wallOffset,
          lintelBottom + lintelH / 2,
          isNS ? wallOffset : 0,
          rotY,
          { addBase: false, addCrown: true }
        );
      }

      // Carved Beaux-Arts limestone portal casing (pilasters & stepped lintel, offset 2mm to prevent Z-fighting)
      if (isClassical) {
        const casingGroup = new THREE.Group();
        casingGroup.position.set(isNS ? 0 : sign * innerDist, 0, isNS ? sign * innerDist : 0);
        casingGroup.rotation.y = rotY;

        const pilasterGeo = new THREE.BoxGeometry(0.26, PH, 0.088);
        const lintelGeo = new THREE.BoxGeometry(PW + 0.62, 0.25, 0.098);
        const capGeo = new THREE.BoxGeometry(PW + 0.74, 0.07, 0.12);
        disposables.push(pilasterGeo, lintelGeo, capGeo);

        const pilL = new THREE.Mesh(pilasterGeo, materials.portalLimestone);
        pilL.position.set(-HALF_PW - 0.132, PH / 2, 0.046);
        const pilR = new THREE.Mesh(pilasterGeo, materials.portalLimestone);
        pilR.position.set(HALF_PW + 0.132, PH / 2, 0.046);
        const lint = new THREE.Mesh(lintelGeo, materials.portalLimestone);
        lint.position.set(0, PH + 0.127, 0.051);
        const cap = new THREE.Mesh(capGeo, materials.portalLimestone);
        cap.position.set(0, PH + 0.290, 0.062);

        casingGroup.add(pilL, pilR, lint, cap);
        group.add(casingGroup);
      }

      // Portal threshold tunnel bridging flush to cell boundary ±HALF_CELL (9.0m)
      const tunnelD = HALF_CELL - innerDist;
      if (tunnelD > 0.01) {
        const tunnelMid = sign * (innerDist + tunnelD / 2);

        // Floor bridge
        const tFloorW = isNS ? PW : tunnelD;
        const tFloorD = isNS ? tunnelD : PW;
        const tFloorGeo = new THREE.PlaneGeometry(tFloorW, tFloorD);
        const tCenterX = isNS ? 0 : tunnelMid;
        const tCenterZ = isNS ? tunnelMid : 0;
        applyWorldAlignedFloorUV(tFloorGeo, worldX + tCenterX, worldZ + tCenterZ, floorTileM);
        disposables.push(tFloorGeo);
        const tFloor = new THREE.Mesh(tFloorGeo, floorMat);
        tFloor.rotation.x = -Math.PI / 2;
        tFloor.position.set(tCenterX, 0.001, tCenterZ);
        group.add(tFloor);

        // Solid portal ceiling soffit slab (bottom at y = PH, top at y = PH + SOFFIT_T beneath lintel)
        const tSoffitW = isNS ? PW + LINER_T * 2 : tunnelD;
        const tSoffitD = isNS ? tunnelD : PW + LINER_T * 2;
        const tCeilGeo = new THREE.BoxGeometry(tSoffitW, SOFFIT_T, tSoffitD);
        disposables.push(tCeilGeo);
        const tCeil = new THREE.Mesh(tCeilGeo, portalMat);
        tCeil.position.set(tCenterX, PH + SOFFIT_T / 2, tCenterZ);
        group.add(tCeil);

        // Left & right threshold jamb walls (starting past inner wall thickness to align flush with reveal liners)
        const jambLen = tunnelD - WALL_T;
        if (jambLen > 0.02) {
          const jambMid = sign * (innerDist + WALL_T + jambLen / 2);
          for (const jambSign of [-1, 1]) {
            const jambPosAcross = jambSign * (HALF_PW + WALL_T / 2);
            const jx = isNS ? jambPosAcross : jambMid;
            const jz = isNS ? jambMid : jambPosAcross;
            const jRot = isNS ? (jambSign > 0 ? -Math.PI / 2 : Math.PI / 2) : jambSign > 0 ? Math.PI : 0;
            buildWallPanel(jambLen, PH, jx, PH / 2, jz, jRot, {
              addBase: true,
              wallMaterial: portalMat,
              isPortalJamb: true,
            });
            if (isNS) {
              addWorldCollider(jx, jz, WALL_T, jambLen);
            } else {
              addWorldCollider(jx, jz, jambLen, WALL_T);
            }
          }
        }
      }

      // Chronological & cross-column portal typography above doorway
      const nx = dir === "east" ? gx + 1 : dir === "west" ? gx - 1 : gx;
      const nz = dir === "south" ? gz + 1 : dir === "north" ? gz - 1 : gz;
      const neighborWing = getWingForCell(nx, nz);
      const signage = getPortalSignage(gx, gz, dir, wing, neighborWing);
      if (signage) {
        const signTex = createSignageTexture(
          signage.title,
          signage.sub,
          materials.maxAnisotropy,
          wing.signInk || "#222220"
        );
        const signMat = new THREE.MeshBasicMaterial({
          map: signTex,
          transparent: true,
          depthWrite: false,
        });
        const signGeo = new THREE.PlaneGeometry(3.25, 0.6);
        disposables.push(signTex, signMat, signGeo);
        const signMesh = new THREE.Mesh(signGeo, signMat);
        const faceDist = innerDist - 0.018;
        const signY = Math.min(isClassical ? PH + 0.65 : PH + 0.46, ceilingH - 0.58);
        signMesh.position.set(isNS ? 0 : sign * faceDist, signY, isNS ? sign * faceDist : 0);
        signMesh.rotation.y = rotY;
        group.add(signMesh);
      }
    }
  };

  buildSideWall("north");
  buildSideWall("south");
  buildSideWall("east");
  buildSideWall("west");

  // --- 4. Freestanding Central Partition Wall (Grand Feature Galleries) ---
  if (archetype === "grand") {
    const orientAlongX = hashFloat(gx, gz, 881) > 0.5;
    const partW = 6.2;
    const partH = 3.85;
    const partT = 0.44;
    const rotY = orientAlongX ? 0 : Math.PI / 2;

    buildWallPanel(partW, partH, 0, partH / 2, 0, rotY, { addBase: true, isDoubleSided: true });
    if (orientAlongX) {
      addWorldCollider(0, 0, partW, partT);
      wallSlots.push(
        {
          localPos: new THREE.Vector3(0, 0, partT / 2),
          normal: new THREE.Vector3(0, 0, 1),
          maxWidthM: partW - 0.5,
          maxHeightM: partH - 0.6,
          ceilingH: partH + 0.4,
          isHero: true,
          isClassical,
        },
        {
          localPos: new THREE.Vector3(0, 0, -partT / 2),
          normal: new THREE.Vector3(0, 0, -1),
          maxWidthM: partW - 0.5,
          maxHeightM: partH - 0.6,
          ceilingH: partH + 0.4,
          isHero: true,
          isClassical,
        }
      );
    } else {
      addWorldCollider(0, 0, partT, partW);
      wallSlots.push(
        {
          localPos: new THREE.Vector3(partT / 2, 0, 0),
          normal: new THREE.Vector3(1, 0, 0),
          maxWidthM: partW - 0.5,
          maxHeightM: partH - 0.6,
          ceilingH: partH + 0.4,
          isHero: true,
          isClassical,
        },
        {
          localPos: new THREE.Vector3(-partT / 2, 0, 0),
          normal: new THREE.Vector3(-1, 0, 0),
          maxWidthM: partW - 0.5,
          maxHeightM: partH - 0.6,
          ceilingH: partH + 0.4,
          isHero: true,
          isClassical,
        }
      );
    }
  }

  // --- 5. Gallery Benches ---
  const addGalleryBench = (lx, lz, width, depth, rotY) => {
    const b = buildBench(width, depth, materials, disposables, isClassical);
    b.position.set(lx, 0, lz);
    b.rotation.y = rotY;
    group.add(b);

    const bw = Math.abs(Math.cos(rotY)) > 0.5 ? width : depth;
    const bd = Math.abs(Math.cos(rotY)) > 0.5 ? depth : width;
    addWorldCollider(lx, lz, bw, bd);

    // Register two seating positions for museum visitors
    const dirA = new THREE.Vector3(0, 0, 1).applyAxisAngle(new THREE.Vector3(0, 1, 0), rotY);
    const tangent = new THREE.Vector3(1, 0, 0).applyAxisAngle(new THREE.Vector3(0, 1, 0), rotY);
    for (const sOffset of [-width * 0.24, width * 0.24]) {
      const seatPos = new THREE.Vector3(worldX + lx, 0, worldZ + lz)
        .addScaledVector(tangent, sOffset)
        .addScaledVector(dirA, depth * 0.14);
      benches.push({
        pos: seatPos,
        lookDir: dirA.clone(),
        occupiedBy: null,
      });
    }
  };

  if (archetype === "atrium") {
    // Two balanced island benches set off-axis so central cross-sightlines stay wide open
    addGalleryBench(-3.2, 0, 2.5, 0.72, Math.PI / 2);
    addGalleryBench(3.2, 0, 2.5, 0.72, Math.PI / 2);
  } else if (archetype === "salon") {
    const orientX = hx > hz;
    addGalleryBench(0, 0, 2.6, 0.72, orientX ? 0 : Math.PI / 2);
  } else if (archetype === "grand") {
    const orientAlongX = hashFloat(gx, gz, 881) > 0.5;
    if (orientAlongX) {
      addGalleryBench(0, 3.8, 2.4, 0.68, 0);
      addGalleryBench(0, -3.8, 2.4, 0.68, Math.PI);
    } else {
      addGalleryBench(3.8, 0, 2.4, 0.68, Math.PI / 2);
      addGalleryBench(-3.8, 0, 2.4, 0.68, -Math.PI / 2);
    }
  }

  // --- 6. Hang 1:1 Scale Artworks on Wall Slots ---
  // Deterministic subtle shuffle of slot order per room while respecting hero walls
  const rng = mulberry32((gx * 31337) ^ (gz * 97151));
  const orderedSlots = [...wallSlots];
  for (let i = orderedSlots.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [orderedSlots[i], orderedSlots[j]] = [orderedSlots[j], orderedSlots[i]];
  }

  const assignedArtworks = artworkService.assignRoomArtworks(gx, gz, orderedSlots, wing);
  const artworks = new Array(orderedSlots.length).fill(null);
  const artworkGroup = new THREE.Group();
  group.add(artworkGroup);

  const roomCenterWorld = new THREE.Vector3(worldX, 0, worldZ);

  const clearSlot = (idx) => {
    const existing = artworks[idx];
    if (existing) {
      artworkGroup.remove(existing.group);
      for (const d of existing.disposables) d.dispose();
      artworks[idx] = null;
    }
  };

  const mountSlot = (idx, artData) => {
    clearSlot(idx);
    if (!artData || artData.pending) return;
    const rec = buildArtworkInstallation(
      orderedSlots[idx],
      artData,
      materials,
      artworkService,
      roomCenterWorld,
      (failedRec) => {
        if (artworks[idx] === failedRec) {
          clearSlot(idx);
        }
      }
    );
    artworks[idx] = rec;
    artworkGroup.add(rec.group);
  };

  for (let i = 0; i < orderedSlots.length; i++) {
    const art = assignedArtworks[i];
    if (!art) continue;
    if (art.pending) {
      // Leave wall cleanly blank until a genuine wing-matched Wikimedia work arrives
      artworkService.resolvePendingArtwork(gx, gz, i, wing).then((streamedArt) => {
        if (streamedArt && group.parent) {
          mountSlot(i, streamedArt);
        }
      });
    } else {
      mountSlot(i, art);
    }
  }

  const roomRecord = {
    key: `${gx},${gz}`,
    gx,
    gz,
    spec,
    wing,
    portals,
    archetype,
    hx,
    hz,
    ceilingH,
    floorType,
    worldX,
    worldZ,
    group,
    colliders,
    benches,
    artworks,
    disposables,
    dispose() {
      for (const rec of artworks) {
        if (rec) {
          for (const d of rec.disposables) d.dispose();
        }
      }
      for (const d of disposables) {
        d.dispose();
      }
    },
  };

  return roomRecord;
}
