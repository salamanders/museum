import * as THREE from "three";
import { MUSEUM_CONFIG } from "app/config";
import { mulberry32 } from "app/utils/prng";

function makeCanvas(width, height) {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  return canvas;
}

function createOakTextures(maxAnisotropy) {
  const size = 1024;
  const diffCanvas = makeCanvas(size, size);
  const roughCanvas = makeCanvas(size, size);
  const bumpCanvas = makeCanvas(size, size);

  const dCtx = diffCanvas.getContext("2d");
  const rCtx = roughCanvas.getContext("2d");
  const bCtx = bumpCanvas.getContext("2d");

  const rng = mulberry32(4219);
  const plankCols = 8; // 8 planks across 1024px -> ~128px each (representing ~22cm wide boards over 1.76m tile)
  const plankW = size / plankCols;
  const plankRows = 3;
  const plankH = size / plankRows;

  dCtx.fillStyle = "#d9ccb5";
  dCtx.fillRect(0, 0, size, size);
  rCtx.fillStyle = "#7a7a7a";
  rCtx.fillRect(0, 0, size, size);
  bCtx.fillStyle = "#888888";
  bCtx.fillRect(0, 0, size, size);

  for (let col = 0; col < plankCols; col++) {
    const x = col * plankW;
    const stagger = ((col * 179) % plankRows) * (plankH * 0.45);
    for (let row = -1; row <= plankRows; row++) {
      const y = row * plankH + stagger;
      const toneShift = (rng() - 0.5) * 14;
      const r = Math.round(208 + toneShift);
      const g = Math.round(190 + toneShift * 0.9);
      const b = Math.round(162 + toneShift * 0.8);

      dCtx.fillStyle = `rgb(${r},${g},${b})`;
      dCtx.fillRect(x, y, plankW, plankH);

      const roughVal = Math.round(108 + (rng() - 0.5) * 26);
      rCtx.fillStyle = `rgb(${roughVal},${roughVal},${roughVal})`;
      rCtx.fillRect(x, y, plankW, plankH);

      // Subtle vertical oak grain fibers
      for (let s = 0; s < 34; s++) {
        const gx = x + 3 + rng() * (plankW - 6);
        const alpha = 0.03 + rng() * 0.055;
        dCtx.strokeStyle = rng() > 0.4 ? `rgba(148,125,94,${alpha})` : `rgba(245,238,225,${alpha})`;
        dCtx.lineWidth = 1 + rng() * 1.4;
        dCtx.beginPath();
        dCtx.moveTo(gx, y);
        const drift = (rng() - 0.5) * 7;
        dCtx.bezierCurveTo(gx + drift, y + plankH * 0.33, gx - drift, y + plankH * 0.66, gx, y + plankH);
        dCtx.stroke();

        bCtx.strokeStyle = `rgba(115,115,115,${alpha * 1.4})`;
        bCtx.lineWidth = 1;
        bCtx.beginPath();
        bCtx.moveTo(gx, y);
        bCtx.lineTo(gx, y + plankH);
        bCtx.stroke();
      }

      // Crisp micro bevel seam between planks
      dCtx.strokeStyle = "rgba(130, 114, 92, 0.35)";
      dCtx.lineWidth = 1.6;
      dCtx.strokeRect(x + 0.5, y + 0.5, plankW - 1, plankH - 1);

      bCtx.strokeStyle = "rgb(45,45,45)";
      bCtx.lineWidth = 2;
      bCtx.strokeRect(x, y, plankW, plankH);

      rCtx.strokeStyle = "rgb(200,200,200)";
      rCtx.lineWidth = 2;
      rCtx.strokeRect(x, y, plankW, plankH);
    }
  }

  const map = new THREE.CanvasTexture(diffCanvas);
  map.colorSpace = THREE.SRGBColorSpace;
  const roughnessMap = new THREE.CanvasTexture(roughCanvas);
  const bumpMap = new THREE.CanvasTexture(bumpCanvas);

  for (const t of [map, roughnessMap, bumpMap]) {
    t.wrapS = THREE.RepeatWrapping;
    t.wrapT = THREE.RepeatWrapping;
    t.anisotropy = maxAnisotropy;
  }

  return { map, roughnessMap, bumpMap };
}

function createConcreteTextures(maxAnisotropy) {
  const size = 1024;
  const diffCanvas = makeCanvas(size, size);
  const roughCanvas = makeCanvas(size, size);

  const dCtx = diffCanvas.getContext("2d");
  const rCtx = roughCanvas.getContext("2d");
  const rng = mulberry32(9917);

  dCtx.fillStyle = "#c7c2b8";
  dCtx.fillRect(0, 0, size, size);
  rCtx.fillStyle = "#747474";
  rCtx.fillRect(0, 0, size, size);

  // Troweled mineral clouding
  for (let i = 0; i < 420; i++) {
    const x = rng() * size;
    const y = rng() * size;
    const rad = 24 + rng() * 90;
    const light = rng() > 0.5;
    const grad = dCtx.createRadialGradient(x, y, 2, x, y, rad);
    grad.addColorStop(0, light ? "rgba(218,214,205,0.12)" : "rgba(162,157,148,0.12)");
    grad.addColorStop(1, "rgba(199,194,184,0)");
    dCtx.fillStyle = grad;
    dCtx.fillRect(x - rad, y - rad, rad * 2, rad * 2);

    const rGrad = rCtx.createRadialGradient(x, y, 2, x, y, rad);
    rGrad.addColorStop(0, light ? "rgba(92,92,92,0.12)" : "rgba(145,145,145,0.12)");
    rGrad.addColorStop(1, "rgba(110,110,110,0)");
    rCtx.fillStyle = rGrad;
    rCtx.fillRect(x - rad, y - rad, rad * 2, rad * 2);
  }

  // Subtle architectural slab control joints (2x2 slabs per tile)
  dCtx.strokeStyle = "rgba(142, 139, 132, 0.25)";
  dCtx.lineWidth = 1.5;
  for (const pos of [0, size / 2]) {
    dCtx.beginPath();
    dCtx.moveTo(pos, 0);
    dCtx.lineTo(pos, size);
    dCtx.stroke();
    dCtx.beginPath();
    dCtx.moveTo(0, pos);
    dCtx.lineTo(size, pos);
    dCtx.stroke();
  }

  const map = new THREE.CanvasTexture(diffCanvas);
  map.colorSpace = THREE.SRGBColorSpace;
  const roughnessMap = new THREE.CanvasTexture(roughCanvas);
  for (const t of [map, roughnessMap]) {
    t.wrapS = THREE.RepeatWrapping;
    t.wrapT = THREE.RepeatWrapping;
    t.anisotropy = maxAnisotropy;
  }

  return { map, roughnessMap };
}

function createPlasterBumpTexture(maxAnisotropy) {
  const size = 256;
  const canvas = makeCanvas(size, size);
  const ctx = canvas.getContext("2d");
  const img = ctx.createImageData(size, size);
  const rng = mulberry32(1203);
  for (let i = 0; i < img.data.length; i += 4) {
    const v = 122 + Math.floor((rng() - 0.5) * 20);
    img.data[i] = v;
    img.data[i + 1] = v;
    img.data[i + 2] = v;
    img.data[i + 3] = 255;
  }
  ctx.putImageData(img, 0, 0);
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(4, 2);
  tex.anisotropy = maxAnisotropy;
  return tex;
}

function createSpotlightWashTexture() {
  const size = 256;
  const canvas = makeCanvas(size, size);
  const ctx = canvas.getContext("2d");
  // Asymmetric gallery wall-wash cone centered slightly above canvas center
  const grad = ctx.createRadialGradient(size * 0.5, size * 0.42, size * 0.08, size * 0.5, size * 0.5, size * 0.5);
  grad.addColorStop(0.0, "rgba(255, 249, 236, 0.34)");
  grad.addColorStop(0.45, "rgba(255, 247, 232, 0.16)");
  grad.addColorStop(0.78, "rgba(255, 246, 230, 0.04)");
  grad.addColorStop(1.0, "rgba(255, 246, 230, 0.0)");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createFrameShadowTexture() {
  const size = 128;
  const canvas = makeCanvas(size, size);
  const ctx = canvas.getContext("2d");
  const grad = ctx.createRadialGradient(size / 2, size / 2, size * 0.18, size / 2, size / 2, size * 0.5);
  grad.addColorStop(0, "rgba(20, 18, 15, 0.28)");
  grad.addColorStop(0.65, "rgba(20, 18, 15, 0.12)");
  grad.addColorStop(1, "rgba(20, 18, 15, 0)");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(canvas);
  return tex;
}

function createHerringboneParquetTextures(maxAnisotropy) {
  const size = 1024;
  const diffCanvas = makeCanvas(size, size);
  const roughCanvas = makeCanvas(size, size);
  const bumpCanvas = makeCanvas(size, size);

  const dCtx = diffCanvas.getContext("2d");
  const rCtx = roughCanvas.getContext("2d");
  const bCtx = bumpCanvas.getContext("2d");

  const rng = mulberry32(6133);
  const cell = 64; // 16x16 grid, 4x4 herringbone period = 256px -> 4 exact repeats

  dCtx.fillStyle = "#8a6744";
  dCtx.fillRect(0, 0, size, size);
  rCtx.fillStyle = "#5c5c5c";
  rCtx.fillRect(0, 0, size, size);
  bCtx.fillStyle = "#808080";
  bCtx.fillRect(0, 0, size, size);

  const drawPlank = (px, py, pw, ph, isHoriz) => {
    const tone = (rng() - 0.5) * 26;
    const r = Math.round(164 + tone);
    const g = Math.round(123 + tone * 0.8);
    const b = Math.round(82 + tone * 0.6);

    dCtx.fillStyle = `rgb(${r},${g},${b})`;
    dCtx.fillRect(px, py, pw, ph);

    const roughVal = Math.round(92 + (rng() - 0.5) * 26);
    rCtx.fillStyle = `rgb(${roughVal},${roughVal},${roughVal})`;
    rCtx.fillRect(px, py, pw, ph);

    bCtx.fillStyle = "rgb(138,138,138)";
    bCtx.fillRect(px, py, pw, ph);

    // Subtle oak parquet grain streaks along plank length
    for (let s = 0; s < 16; s++) {
      const alpha = 0.04 + rng() * 0.06;
      dCtx.strokeStyle = rng() > 0.45 ? `rgba(98,66,38,${alpha})` : `rgba(212,175,130,${alpha})`;
      dCtx.lineWidth = 1 + rng() * 1.1;
      dCtx.beginPath();
      if (isHoriz) {
        const y = py + 3 + rng() * (ph - 6);
        dCtx.moveTo(px, y);
        dCtx.lineTo(px + pw, y + (rng() - 0.5) * 3);
      } else {
        const x = px + 3 + rng() * (pw - 6);
        dCtx.moveTo(x, py);
        dCtx.lineTo(x + (rng() - 0.5) * 3, py + ph);
      }
      dCtx.stroke();
    }

    // Crisp dark bevel groove around each block
    dCtx.strokeStyle = "rgba(68, 44, 24, 0.45)";
    dCtx.lineWidth = 1.8;
    dCtx.strokeRect(px + 0.5, py + 0.5, pw - 1, ph - 1);

    bCtx.strokeStyle = "rgb(42,42,42)";
    bCtx.lineWidth = 2;
    bCtx.strokeRect(px, py, pw, ph);

    rCtx.strokeStyle = "rgb(185,185,185)";
    rCtx.lineWidth = 2;
    rCtx.strokeRect(px, py, pw, ph);
  };

  // Draw across [-4..19] so wraparound edges match cleanly at 0 & 1024
  for (let ty = -1; ty <= 4; ty++) {
    for (let tx = -1; tx <= 4; tx++) {
      const bx = tx * 4;
      const by = ty * 4;
      for (let ly = 0; ly < 4; ly++) {
        const hxCell = (4 - ly) % 4;
        const vxCell = (6 - ly) % 4;
        drawPlank((bx + hxCell) * cell, (by + ly) * cell, cell * 2, cell, true);
        drawPlank((bx + vxCell) * cell, (by + ly) * cell, cell, cell * 2, false);
      }
    }
  }

  const map = new THREE.CanvasTexture(diffCanvas);
  map.colorSpace = THREE.SRGBColorSpace;
  const roughnessMap = new THREE.CanvasTexture(roughCanvas);
  const bumpMap = new THREE.CanvasTexture(bumpCanvas);
  for (const t of [map, roughnessMap, bumpMap]) {
    t.wrapS = THREE.RepeatWrapping;
    t.wrapT = THREE.RepeatWrapping;
    t.anisotropy = maxAnisotropy;
  }
  return { map, roughnessMap, bumpMap };
}

function createMarbleFloorTextures(maxAnisotropy) {
  const size = 1024;
  const diffCanvas = makeCanvas(size, size);
  const roughCanvas = makeCanvas(size, size);

  const dCtx = diffCanvas.getContext("2d");
  const rCtx = roughCanvas.getContext("2d");
  const rng = mulberry32(8219);
  const tiles = 4;
  const tileW = size / tiles;

  dCtx.fillStyle = "#dad3c5";
  dCtx.fillRect(0, 0, size, size);
  rCtx.fillStyle = "#484848";
  rCtx.fillRect(0, 0, size, size);

  for (let ty = 0; ty < tiles; ty++) {
    for (let tx = 0; tx < tiles; tx++) {
      const x = tx * tileW;
      const y = ty * tileW;
      const shift = (rng() - 0.5) * 14;
      const r = Math.round(220 + shift);
      const g = Math.round(213 + shift * 0.95);
      const b = Math.round(199 + shift * 0.88);
      dCtx.fillStyle = `rgb(${r},${g},${b})`;
      dCtx.fillRect(x, y, tileW, tileW);

      const rv = Math.round(68 + (rng() - 0.5) * 18);
      rCtx.fillStyle = `rgb(${rv},${rv},${rv})`;
      rCtx.fillRect(x, y, tileW, tileW);

      // Subtle classical stone mineral veins clipped inside each tile
      dCtx.save();
      dCtx.beginPath();
      dCtx.rect(x, y, tileW, tileW);
      dCtx.clip();
      for (let v = 0; v < 5; v++) {
        dCtx.strokeStyle =
          rng() > 0.35 ? "rgba(165, 155, 138, 0.22)" : "rgba(244, 240, 232, 0.28)";
        dCtx.lineWidth = 1 + rng() * 2.2;
        dCtx.beginPath();
        const sx = x + rng() * tileW;
        const sy = y + rng() * tileW;
        dCtx.moveTo(sx, sy);
        dCtx.bezierCurveTo(
          sx + (rng() - 0.5) * 140,
          sy + (rng() - 0.5) * 140,
          sx + (rng() - 0.5) * 200,
          sy + (rng() - 0.5) * 200,
          x + rng() * tileW,
          y + rng() * tileW
        );
        dCtx.stroke();
      }
      dCtx.restore();

      // Honed stone seam
      dCtx.strokeStyle = "rgba(154, 146, 132, 0.48)";
      dCtx.lineWidth = 2;
      dCtx.strokeRect(x + 0.5, y + 0.5, tileW - 1, tileW - 1);
      rCtx.strokeStyle = "rgb(140,140,140)";
      rCtx.lineWidth = 2;
      rCtx.strokeRect(x, y, tileW, tileW);
    }
  }

  const map = new THREE.CanvasTexture(diffCanvas);
  map.colorSpace = THREE.SRGBColorSpace;
  const roughnessMap = new THREE.CanvasTexture(roughCanvas);
  for (const t of [map, roughnessMap]) {
    t.wrapS = THREE.RepeatWrapping;
    t.wrapT = THREE.RepeatWrapping;
    t.anisotropy = maxAnisotropy;
  }
  return { map, roughnessMap };
}

function createContactShadowTexture() {
  const size = 128;
  const canvas = makeCanvas(size, size);
  const ctx = canvas.getContext("2d");
  const grad = ctx.createRadialGradient(size / 2, size / 2, size * 0.06, size / 2, size / 2, size * 0.48);
  grad.addColorStop(0, "rgba(22, 20, 18, 0.36)");
  grad.addColorStop(0.5, "rgba(22, 20, 18, 0.14)");
  grad.addColorStop(1, "rgba(22, 20, 18, 0.0)");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);
  return new THREE.CanvasTexture(canvas);
}

export function createMuseumMaterials(maxAnisotropy = 8) {
  const oakTex = createOakTextures(maxAnisotropy);
  const parquetTex = createHerringboneParquetTextures(maxAnisotropy);
  const marbleTex = createMarbleFloorTextures(maxAnisotropy);
  const concreteTex = createConcreteTextures(maxAnisotropy);
  const plasterBump = createPlasterBumpTexture(maxAnisotropy);
  const spotWashTex = createSpotlightWashTexture();
  const frameShadowTex = createFrameShadowTexture();
  const contactShadowTex = createContactShadowTexture();

  const oakFloor = new THREE.MeshStandardMaterial({
    map: oakTex.map,
    roughnessMap: oakTex.roughnessMap,
    bumpMap: oakTex.bumpMap,
    bumpScale: 0.004,
    roughness: 0.52,
    metalness: 0.02,
  });

  const parquetFloor = new THREE.MeshStandardMaterial({
    map: parquetTex.map,
    roughnessMap: parquetTex.roughnessMap,
    bumpMap: parquetTex.bumpMap,
    bumpScale: 0.0045,
    roughness: 0.42,
    metalness: 0.03,
  });

  const marbleFloor = new THREE.MeshStandardMaterial({
    map: marbleTex.map,
    roughnessMap: marbleTex.roughnessMap,
    roughness: 0.3,
    metalness: 0.04,
  });

  const concreteFloor = new THREE.MeshStandardMaterial({
    map: concreteTex.map,
    roughnessMap: concreteTex.roughnessMap,
    roughness: 0.46,
    metalness: 0.03,
  });

  const wallColors = {
    limestone: 0xe7dfd1,
    burgundy: 0x6b3235,
    sage: 0x495b4e,
    slate: 0x55687a,
    ochre: 0xcbbba0,
    "charcoal-blue": 0x3a4856,
    "warm-linen": 0xd8d0c1,
    "gallery-white": 0xf6f5f1,
  };

  const wallByKey = {};
  for (const [key, hex] of Object.entries(wallColors)) {
    wallByKey[key] = new THREE.MeshStandardMaterial({
      color: hex,
      bumpMap: plasterBump,
      bumpScale: 0.0028,
      roughness: 0.88,
      metalness: 0.0,
    });
  }

  const wallPlaster = wallByKey["gallery-white"];

  const trimCream = new THREE.MeshStandardMaterial({
    color: 0xebe5d9,
    roughness: 0.65,
    metalness: 0.02,
  });

  const trimCedar = new THREE.MeshStandardMaterial({
    color: 0x44352a,
    roughness: 0.62,
    metalness: 0.03,
  });

  const portalLimestone = new THREE.MeshStandardMaterial({
    color: 0xddd6c8,
    bumpMap: plasterBump,
    bumpScale: 0.002,
    roughness: 0.64,
    metalness: 0.02,
  });

  const brassRail = new THREE.MeshStandardMaterial({
    color: 0xb59555,
    roughness: 0.34,
    metalness: 0.72,
  });

  const classicalCeiling = new THREE.MeshStandardMaterial({
    color: 0xede8de,
    roughness: 0.9,
    metalness: 0.0,
  });

  const walnutBench = new THREE.MeshStandardMaterial({
    color: 0x3d2c20,
    roughness: 0.52,
    metalness: 0.03,
  });

  const oxbloodLeather = new THREE.MeshStandardMaterial({
    color: 0x512a22,
    roughness: 0.44,
    metalness: 0.04,
  });

  const shadowReveal = new THREE.MeshStandardMaterial({
    color: MUSEUM_CONFIG.COLORS.SHADOW_REVEAL,
    roughness: 0.85,
    metalness: 0.05,
  });

  const ceilingSoffit = new THREE.MeshStandardMaterial({
    color: 0xeae8e2,
    roughness: 0.92,
    metalness: 0.0,
  });

  const skylightGlass = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    emissive: 0xfcfbf7,
    emissiveIntensity: 0.96,
    roughness: 0.25,
    metalness: 0.0,
  });

  const mullionAlum = new THREE.MeshStandardMaterial({
    color: MUSEUM_CONFIG.COLORS.MULLION_ALUM,
    roughness: 0.45,
    metalness: 0.35,
  });

  const trackBlack = new THREE.MeshStandardMaterial({
    color: MUSEUM_CONFIG.COLORS.TRACK_BLACK,
    roughness: 0.5,
    metalness: 0.45,
  });

  const oakBench = new THREE.MeshStandardMaterial({
    color: MUSEUM_CONFIG.COLORS.OAK_BENCH,
    roughness: 0.55,
    metalness: 0.02,
  });

  const leatherBench = new THREE.MeshStandardMaterial({
    color: MUSEUM_CONFIG.COLORS.COGNAC_LEATHER,
    roughness: 0.48,
    metalness: 0.04,
  });

  const frameMaterials = {
    gilt: new THREE.MeshStandardMaterial({
      color: 0xc2a25a,
      roughness: 0.34,
      metalness: 0.72,
    }),
    "dark-wood": new THREE.MeshStandardMaterial({
      color: 0x2d241e,
      roughness: 0.48,
      metalness: 0.06,
    }),
    "warm-oak": new THREE.MeshStandardMaterial({
      color: 0xa6835a,
      roughness: 0.56,
      metalness: 0.04,
    }),
    "modern-black": new THREE.MeshStandardMaterial({
      color: 0x1b1b19,
      roughness: 0.42,
      metalness: 0.14,
    }),
    "float-maple": new THREE.MeshStandardMaterial({
      color: 0xd8c3a3,
      roughness: 0.52,
      metalness: 0.03,
    }),
  };

  const matBoard = new THREE.MeshStandardMaterial({
    color: 0xf5f2ea,
    roughness: 0.92,
    metalness: 0.0,
  });

  const linenPlaceholder = new THREE.MeshStandardMaterial({
    color: 0xe7e3da,
    roughness: 0.85,
    metalness: 0.0,
  });

  const spotWashMat = new THREE.MeshBasicMaterial({
    map: spotWashTex,
    transparent: true,
    depthWrite: false,
    blending: THREE.NormalBlending,
    opacity: 0.25,
  });

  const frameShadowMat = new THREE.MeshBasicMaterial({
    map: frameShadowTex,
    transparent: true,
    depthWrite: false,
    opacity: 0.65,
  });

  const contactShadowMat = new THREE.MeshBasicMaterial({
    map: contactShadowTex,
    transparent: true,
    depthWrite: false,
    opacity: 0.7,
  });

  return {
    oakFloor,
    parquetFloor,
    marbleFloor,
    concreteFloor,
    wallPlaster,
    wallByKey,
    trimCream,
    trimCedar,
    portalLimestone,
    brassRail,
    classicalCeiling,
    shadowReveal,
    ceilingSoffit,
    skylightGlass,
    mullionAlum,
    trackBlack,
    oakBench,
    leatherBench,
    walnutBench,
    oxbloodLeather,
    frameMaterials,
    matBoard,
    linenPlaceholder,
    spotWashMat,
    frameShadowMat,
    contactShadowMat,
    maxAnisotropy,
  };
}
