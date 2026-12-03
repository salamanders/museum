import * as THREE from "three";
import { MUSEUM_CONFIG } from "app/config";

function wrapTextLines(ctx, text, maxWidth, maxLines = 3) {
  const words = String(text || "").split(/\s+/);
  const lines = [];
  let current = "";
  for (const word of words) {
    const test = current ? `${current} ${word}` : word;
    if (ctx.measureText(test).width <= maxWidth) {
      current = test;
    } else {
      if (current) lines.push(current);
      current = word;
      if (lines.length >= maxLines) break;
    }
  }
  if (current && lines.length < maxLines) {
    lines.push(current);
  }
  if (lines.length === maxLines && words.length > 0) {
    const last = lines[maxLines - 1];
    if (ctx.measureText(last).width > maxWidth - 10) {
      lines[maxLines - 1] = last.slice(0, Math.max(4, last.length - 3)) + "…";
    }
  }
  return lines;
}

function createPlacardTexture(artwork, maxAnisotropy) {
  const w = 512;
  const h = 320;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");

  // Crisp gallery museum card stock
  ctx.fillStyle = "#faf9f5";
  ctx.fillRect(0, 0, w, h);

  // Subtle card edge bevel
  ctx.strokeStyle = "rgba(24, 24, 22, 0.14)";
  ctx.lineWidth = 3;
  ctx.strokeRect(2, 2, w - 4, h - 4);

  const padX = 32;
  let y = 48;

  // Artist name
  ctx.fillStyle = "#1a1a18";
  ctx.font = "600 24px Inter, -apple-system, sans-serif";
  const artistLines = wrapTextLines(ctx, artwork.artist || "Unknown Artist", w - padX * 2, 1);
  ctx.fillText(artistLines[0] || "Unknown Artist", padX, y);
  y += 34;

  // Title (italic serif feel)
  ctx.fillStyle = "#111110";
  ctx.font = "italic 500 25px Georgia, serif";
  const titleLines = wrapTextLines(ctx, artwork.title || "Untitled", w - padX * 2, 2);
  for (const line of titleLines) {
    ctx.fillText(line, padX, y);
    y += 30;
  }
  y += 6;

  // Date & Medium
  ctx.fillStyle = "#52504b";
  ctx.font = "400 18px Inter, -apple-system, sans-serif";
  const dateStr = artwork.date ? `${artwork.date}` : "";
  if (dateStr) {
    ctx.fillText(dateStr, padX, y);
    y += 24;
  }

  const medLines = wrapTextLines(ctx, artwork.medium || "Oil on canvas", w - padX * 2, 2);
  for (const line of medLines) {
    ctx.fillText(line, padX, y);
    y += 22;
  }
  y += 4;

  // Dimensions & Collection footer
  ctx.fillStyle = "#76736c";
  ctx.font = "400 16px Inter, -apple-system, sans-serif";
  const wCm = Math.round(artwork.widthCm * 10) / 10;
  const hCm = Math.round(artwork.heightCm * 10) / 10;
  ctx.fillText(`${wCm} × ${hCm} cm`, padX, Math.min(y + 2, h - 46));

  ctx.fillStyle = "#8e7348";
  ctx.font = "500 14px Inter, -apple-system, sans-serif";
  const collLines = wrapTextLines(ctx, artwork.collection || "The Infinite Gallery", w - padX * 2, 1);
  ctx.fillText(collLines[0] || "", padX, h - 22);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAnisotropy;
  return tex;
}

/**
 * Builds a complete 1:1 physical-scale artwork installation on a wall slot:
 * canvas, 3D mitered frame, optional archival mat, spotlight wash, drop shadow,
 * physical 3D wall placard, and overhead track spot canister.
 */
export function buildArtworkInstallation(slot, artwork, materials, artworkService, roomWorldPos, onFailed = null) {
  const group = new THREE.Group();
  group.position.copy(slot.localPos);

  const normal = slot.normal.clone().normalize();
  group.rotation.y = Math.atan2(normal.x, normal.z);

  // Real physical scale in meters (1 unit = 1m)
  let artW = Math.max(0.22, (artwork.widthCm || 90) / 100);
  let artH = Math.max(0.2, (artwork.heightCm || 70) / 100);

  // Follow the photograph's proportions so the image is never stretched; the longer catalogue side stays authoritative
  if (artwork.imageAspect) {
    if (artW >= artH) artH = artW / artwork.imageAspect;
    else artW = artH * artwork.imageAspect;
  }

  const hasMat = Boolean(artwork.isPrint) || Math.max(artW, artH) < 0.48;
  const matBorder = hasMat ? 0.085 : 0;
  const frameThick = Math.max(artW, artH) > 1.85 ? 0.072 : hasMat ? 0.032 : 0.052;
  const frameDepth = 0.054;

  const maxAllowW = Math.max(1.2, slot.maxWidthM - 0.95);
  const maxAllowH = Math.max(1.2, slot.ceilingH - 1.35);

  const rawOuterW = artW + (matBorder + frameThick) * 2;
  const rawOuterH = artH + (matBorder + frameThick) * 2;
  const fitScale = Math.min(1.0, maxAllowW / rawOuterW, maxAllowH / rawOuterH);

  artW *= fitScale;
  artH *= fitScale;
  const effectiveMat = matBorder * fitScale;
  const effectiveFrame = frameThick * fitScale;

  const outerW = artW + (effectiveMat + effectiveFrame) * 2;
  const outerH = artH + (effectiveMat + effectiveFrame) * 2;

  // Gallery eye-level hanging center (1.54m), raised only when needed so bottom >= 0.45m
  let centerY = MUSEUM_CONFIG.EYE_CENTER_Y;
  if (centerY - outerH / 2 < MUSEUM_CONFIG.MIN_FRAME_BOTTOM_Y) {
    centerY = MUSEUM_CONFIG.MIN_FRAME_BOTTOM_Y + outerH / 2;
  }
  if (centerY + outerH / 2 > slot.ceilingH - 0.45) {
    centerY = Math.max(MUSEUM_CONFIG.MIN_FRAME_BOTTOM_Y + outerH / 2, slot.ceilingH - 0.45 - outerH / 2);
  }

  const disposables = [];

  // 1. Subtle wall spotlight wash behind & above painting
  const washGeo = new THREE.PlaneGeometry(outerW + 1.25, outerH + 1.45);
  disposables.push(washGeo);
  const washMesh = new THREE.Mesh(washGeo, materials.spotWashMat);
  washMesh.position.set(0, centerY + outerH * 0.11, 0.004);
  group.add(washMesh);

  // 2. Soft wall drop-shadow directly behind frame
  const shadowGeo = new THREE.PlaneGeometry(outerW + 0.14, outerH + 0.14);
  disposables.push(shadowGeo);
  const shadowMesh = new THREE.Mesh(shadowGeo, materials.frameShadowMat);
  shadowMesh.position.set(0, centerY - 0.015, 0.007);
  group.add(shadowMesh);

  // 3. Optional conservation window mat or stretched linen backing
  const innerW = artW + effectiveMat * 2;
  const innerH = artH + effectiveMat * 2;
  if (hasMat) {
    const matGeo = new THREE.BoxGeometry(innerW, innerH, 0.014);
    disposables.push(matGeo);
    const matMesh = new THREE.Mesh(matGeo, materials.matBoard);
    matMesh.position.set(0, centerY, 0.018);
    group.add(matMesh);
  } else {
    const backingGeo = new THREE.BoxGeometry(artW, artH, 0.022);
    disposables.push(backingGeo);
    const backingMesh = new THREE.Mesh(backingGeo, materials.linenPlaceholder);
    backingMesh.position.set(0, centerY, 0.02);
    group.add(backingMesh);
  }

  // 4. Canvas Plane (raycast target for Inspect Mode)
  const canvasMat = new THREE.MeshStandardMaterial({
    color: 0xe8e4db,
    roughness: hasMat ? 0.42 : 0.62,
    metalness: 0.01,
    emissive: 0xffffff,
    emissiveIntensity: 0.0,
  });
  disposables.push(canvasMat);

  const canvasGeo = new THREE.PlaneGeometry(artW, artH);
  disposables.push(canvasGeo);
  const canvasMesh = new THREE.Mesh(canvasGeo, canvasMat);
  canvasMesh.position.set(0, centerY, hasMat ? 0.027 : 0.032);
  group.add(canvasMesh);

  // 5. Four-bar 3D Frame
  const frameMat = materials.frameMaterials[artwork.frameStyle] || materials.frameMaterials["warm-oak"];
  const hBarGeo = new THREE.BoxGeometry(outerW, effectiveFrame, frameDepth);
  const vBarGeo = new THREE.BoxGeometry(effectiveFrame, innerH, frameDepth);
  disposables.push(hBarGeo, vBarGeo);

  const frameZ = frameDepth / 2 + 0.008;
  const topBar = new THREE.Mesh(hBarGeo, frameMat);
  topBar.position.set(0, centerY + innerH / 2 + effectiveFrame / 2, frameZ);
  const botBar = new THREE.Mesh(hBarGeo, frameMat);
  botBar.position.set(0, centerY - innerH / 2 - effectiveFrame / 2, frameZ);
  const leftBar = new THREE.Mesh(vBarGeo, frameMat);
  leftBar.position.set(-innerW / 2 - effectiveFrame / 2, centerY, frameZ);
  const rightBar = new THREE.Mesh(vBarGeo, frameMat);
  rightBar.position.set(innerW / 2 + effectiveFrame / 2, centerY, frameZ);
  group.add(topBar, botBar, leftBar, rightBar);

  // 6. Physical 3D Wall Placard (0.27m x 0.17m) mounted beside painting
  const placardW = 0.27;
  const placardH = 0.17;
  const placardOffsetX = outerW / 2 + 0.21;
  const placardSide = placardOffsetX + placardW / 2 < slot.maxWidthM / 2 - 0.15 ? 1 : -1;
  const placardTex = createPlacardTexture(artwork, materials.maxAnisotropy);
  const placardFaceMat = new THREE.MeshStandardMaterial({
    map: placardTex,
    roughness: 0.78,
    metalness: 0.0,
  });
  const placardBodyGeo = new THREE.BoxGeometry(placardW, placardH, 0.009);
  disposables.push(placardTex, placardFaceMat, placardBodyGeo);
  const placardMesh = new THREE.Mesh(placardBodyGeo, [
    materials.matBoard,
    materials.matBoard,
    materials.matBoard,
    materials.matBoard,
    placardFaceMat,
    materials.matBoard,
  ]);
  placardMesh.position.set(placardSide * placardOffsetX, 1.37, 0.006);
  group.add(placardMesh);

  // 7. Overhead directional track-light canister (brass in classical wings, matte black in modern)
  const spotMountY = Math.min(slot.ceilingH - 0.12, 4.75);
  const canisterGeo = new THREE.CylinderGeometry(0.042, 0.048, 0.15, 10);
  disposables.push(canisterGeo);
  const canister = new THREE.Mesh(canisterGeo, slot.isClassical ? materials.brassRail : materials.trackBlack);
  canister.position.set(0, spotMountY, 1.35);
  canister.rotation.x = Math.atan2(1.35, spotMountY - centerY) - Math.PI / 2;
  group.add(canister);

  // Compute world coordinates for visitor viewing & player Inspect Mode
  const worldGroupPos = new THREE.Vector3(
    roomWorldPos.x + slot.localPos.x,
    0,
    roomWorldPos.z + slot.localPos.z
  );
  const centerWorld = new THREE.Vector3(worldGroupPos.x, centerY, worldGroupPos.z).addScaledVector(normal, 0.04);

  const fovRad = (52 * Math.PI) / 180;
  const inspectDist = Math.min(
    3.6,
    Math.max(0.95, (outerH * 0.76) / Math.tan(fovRad / 2), (outerW * 0.56) / Math.tan(fovRad / 2))
  );
  const inspectCameraPos = centerWorld.clone().addScaledVector(normal, inspectDist);

  const viewDist = Math.min(3.3, Math.max(1.55, outerW * 0.95 + 0.8));
  const viewPoint = new THREE.Vector3(worldGroupPos.x, 0, worldGroupPos.z).addScaledVector(normal, viewDist);

  const isHero = Boolean(slot.isHero || artwork.isFlagship);
  const record = {
    artwork,
    group,
    canvasMesh,
    canvasMat,
    centerWorld,
    normal: normal.clone(),
    tangent: new THREE.Vector3(normal.z, 0, -normal.x),
    artW,
    artH,
    outerW,
    outerH,
    centerY,
    inspectCameraPos,
    viewPoint,
    displayScale: fitScale,
    isHero,
    isFlagship: Boolean(artwork.isFlagship) || isHero,
    disposables,
  };

  canvasMesh.userData.artworkRecord = record;

  // Keep streamed frames hidden until their image texture finishes decoding (never show empty grey frames)
  if (artwork.isStreamed) {
    group.visible = false;
  }

  // Load texture asynchronously with priority higher for flagship / hero works
  artworkService.requestTexture(
    artwork,
    (tex) => {
      canvasMat.map = tex;
      canvasMat.emissiveMap = tex;
      canvasMat.emissiveIntensity = 0.14;
      canvasMat.color.setHex(0xffffff);
      canvasMat.needsUpdate = true;
      group.visible = true;
    },
    isHero ? 10 : 2,
    () => {
      onFailed?.(record);
    }
  );

  return record;
}
