import {
  CYLINDER_RADIUS,
  NUM_RINGS,
  NUM_SECTORS,
  Z_MAX,
  Z_MIN,
  worldToCylinder,
  wrapTheta,
} from "app/world/cylinderMath";
import { ERA_RINGS, WORLD_SECTORS } from "app/world/wingThemes";

const TWO_PI = Math.PI * 2;
const CIRCUMFERENCE = TWO_PI * CYLINDER_RADIUS;
const HALF_SECTOR_RAD = Math.PI / 6;

// Unwrap starting at 330° (-30°) so all 6 sector columns sit intact without splitting at the seam
function thetaToU(theta) {
  return wrapTheta(theta + HALF_SECTOR_RAD) / TWO_PI;
}

/**
 * Splits a segment between (u1, y1) and (u2, y2) across the 0/1 wrap seam when
 * the shortest horizontal path crosses the left/right border.
 */
function buildWrappedSegments(u1, y1, u2, y2) {
  const du = u2 - u1;
  if (Math.abs(du) <= 0.5) {
    return [{ u1, y1, u2, y2 }];
  }
  if (du > 0.5) {
    // Wrap left: u1 -> 0, then 1 -> u2
    const wrappedSpan = u1 + (1 - u2);
    const t = wrappedSpan > 0.0001 ? u1 / wrappedSpan : 0.5;
    const yEdge = y1 + (y2 - y1) * t;
    return [
      { u1, y1, u2: 0, y2: yEdge },
      { u1: 1, y1: yEdge, u2, y2 },
    ];
  }
  // du < -0.5: wrap right: u1 -> 1, then 0 -> u2
  const wrappedSpan = 1 - u1 + u2;
  const t = wrappedSpan > 0.0001 ? (1 - u1) / wrappedSpan : 0.5;
  const yEdge = y1 + (y2 - y1) * t;
  return [
    { u1, y1, u2: 1, y2: yEdge },
    { u1: 0, y1: yEdge, u2, y2 },
  ];
}

export class MapOverlay {
  constructor(
    worldManager,
    playerController,
    onReturnAtrium,
    onToggleCallback,
    onOpenTours = null,
    onMeetDocent = null
  ) {
    this.worldManager = worldManager;
    this.playerController = playerController;
    this.onReturnAtrium = onReturnAtrium;
    this.onToggleCallback = onToggleCallback;
    this.onOpenTours = onOpenTours;
    this.onMeetDocent = onMeetDocent;
    this.storyManager = null;

    this.overlay = document.getElementById("map-overlay");
    this.canvas = document.getElementById("map-canvas");
    this.ctx = this.canvas.getContext("2d");
    this.heading = document.getElementById("map-current-wing");
    this.docentList = document.getElementById("map-docent-list");
    this.wingList = document.getElementById("map-wing-list");
    this.statsEl = document.getElementById("map-stats");
    this.returnBtn = document.getElementById("return-atrium-btn");
    this.closeBtn = document.getElementById("close-map-btn");
    this.openToursBtn = document.getElementById("open-tours-from-map-btn");

    this.isOpen = false;
    this._lastDocentListKey = "";
    this._legendBuilt = false;
    this._artNodes = [];
    this.hoveredArtworkId = null;

    this.closeBtn.addEventListener("click", () => this.close());
    this.returnBtn.addEventListener("click", () => {
      this.close();
      this.onReturnAtrium();
    });
    if (this.openToursBtn) {
      this.openToursBtn.addEventListener("click", () => {
        this.close();
        if (this.onOpenTours) this.onOpenTours();
      });
    }

    this.canvas.addEventListener("mousemove", (e) => {
      if (!this.isOpen || this._artNodes.length === 0) return;
      const rect = this.canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const mx = ((e.clientX - rect.left) / rect.width) * this.canvas.width;
      const my = ((e.clientY - rect.top) / rect.height) * this.canvas.height;

      let bestId = null;
      let bestDistSq = 15 * 15;
      for (const n of this._artNodes) {
        const dx = mx - n.x;
        const dy = my - n.y;
        const dSq = dx * dx + dy * dy;
        if (dSq < bestDistSq) {
          bestDistSq = dSq;
          bestId = n.id;
        }
      }
      if (bestId !== this.hoveredArtworkId) {
        this.hoveredArtworkId = bestId;
        this.canvas.style.cursor = bestId ? "pointer" : "default";
        this.render();
      }
    });

    this.canvas.addEventListener("mouseleave", () => {
      if (this.hoveredArtworkId !== null) {
        this.hoveredArtworkId = null;
        this.canvas.style.cursor = "default";
        if (this.isOpen) this.render();
      }
    });
  }

  setStoryManager(storyManager) {
    this.storyManager = storyManager;
  }

  toggle() {
    if (this.isOpen) {
      this.close();
    } else {
      this.open();
    }
  }

  open() {
    this.isOpen = true;
    this._lastDocentListKey = "";
    this.hoveredArtworkId = null;
    this.overlay.classList.remove("hidden");
    this.playerController.setMapOpen(true);
    if (this.onToggleCallback) this.onToggleCallback(true);
    this.render();
  }

  close() {
    this.isOpen = false;
    this._lastDocentListKey = "";
    this.hoveredArtworkId = null;
    this.canvas.style.cursor = "default";
    this.overlay.classList.add("hidden");
    this.playerController.setMapOpen(false);
    if (this.onToggleCallback) this.onToggleCallback(false);
  }

  _getPlayerCylinderPose() {
    const pc = this.playerController;
    if (typeof pc.theta === "number" && typeof pc.z === "number") {
      return {
        theta: pc.theta,
        z: pc.z,
        localYaw: typeof pc.localYaw === "number" ? pc.localYaw : pc.yaw || 0,
        floating: Boolean(pc.floating),
      };
    }
    const cyl = worldToCylinder(pc.position);
    return {
      theta: cyl.theta,
      z: cyl.z,
      localYaw: pc.localYaw ?? pc.yaw ?? 0,
      floating: Boolean(pc.floating),
    };
  }

  render() {
    const footprints = this.worldManager.getBayFootprints?.() || {
      sectors: WORLD_SECTORS,
      rings: ERA_RINGS,
      walls: [],
    };
    const sectors = footprints.sectors || WORLD_SECTORS;
    const rings = footprints.rings || ERA_RINGS;
    const walls = footprints.walls || [];

    const pPose = this._getPlayerCylinderPose();
    const currZone =
      this.worldManager.getZoneAt?.(pPose.theta, pPose.z) || this.worldManager.getCurrentZone?.();
    const docents = this.storyManager ? this.storyManager.getDocentsForMap() : [];

    this.heading.textContent = currZone
      ? `${currZone.sectorName} · ${currZone.eraLabel}`
      : "Britain & France · 1865–1889";

    // Live Docents sidebar (rebuild DOM only when zone/follow state changes so clicks never drop)
    if (this.docentList) {
      const listKey = docents
        .map((d) => `${d.tourIndex}:${d.zoneName || d.wingName}:${d.isFollowing ? 1 : 0}`)
        .join("|");
      if (listKey !== this._lastDocentListKey) {
        this._lastDocentListKey = listKey;
        this.docentList.innerHTML = "";
        for (const d of docents) {
          const li = document.createElement("li");
          li.className = `map-docent-item${d.isFollowing ? " following" : ""}`;

          const meta = document.createElement("div");
          meta.className = "map-docent-meta";
          const nameEl = document.createElement("span");
          nameEl.className = "map-docent-name";
          nameEl.textContent = `◈ ${d.name}`;
          const locEl = document.createElement("span");
          locEl.className = "map-docent-loc";
          locEl.textContent = `${d.zoneName || d.wingName} · ${d.shortTitle}`;
          meta.append(nameEl, locEl);

          const meetBtn = document.createElement("button");
          meetBtn.type = "button";
          meetBtn.className = "btn-meet-sm";
          meetBtn.textContent = d.isFollowing ? "Following" : "Meet";
          meetBtn.addEventListener("click", () => {
            this.close();
            if (this.onMeetDocent) this.onMeetDocent(d.tourIndex);
          });

          li.append(meta, meetBtn);
          this.docentList.appendChild(li);
        }
      }
    }

    // World Sectors legend (static 6 sectors)
    if (this.wingList && !this._legendBuilt) {
      this._legendBuilt = true;
      this.wingList.innerHTML = "";
      for (const s of sectors) {
        const li = document.createElement("li");
        li.className = "map-wing-item";
        const sw = document.createElement("span");
        sw.className = "map-wing-swatch";
        sw.style.backgroundColor = s.mapColor;
        const lbl = document.createElement("span");
        lbl.textContent = s.shortName || s.name;
        li.append(sw, lbl);
        this.wingList.appendChild(li);
      }
    }

    const totalArtworks = this.worldManager.allArtworks?.length || 0;
    const curatedCount = this.worldManager.artworksById
      ? Array.from(this.worldManager.artworksById.keys()).filter((id) => id.startsWith("mp-")).length
      : 87;
    this.statsEl.textContent =
      `Curated masterpieces: ${curatedCount} (${totalArtworks} hung)\n` +
      `Cylinder: ${NUM_SECTORS} World Sectors × ${NUM_RINGS} Era Rings\n` +
      `Mode: ${pPose.floating ? "Axis Float (360°)" : "Floor Surface Gravity"}\n` +
      `Tip: Hover any dot to isolate its lineage`;
    this.statsEl.style.whiteSpace = "pre-line";

    // Draw Unwrapped World (0°-360°) × Time (45,000 BCE bottom -> 2026 top) Architectural Map
    const ctx = this.ctx;
    const cw = this.canvas.width;
    const ch = this.canvas.height;
    ctx.clearRect(0, 0, cw, ch);

    ctx.fillStyle = "#f2f0ea";
    ctx.fillRect(0, 0, cw, ch);

    const marginLeft = 98;
    const marginRight = 18;
    const marginTop = 44;
    const marginBottom = 32;
    const mapX = marginLeft;
    const mapY = marginTop;
    const mapW = cw - marginLeft - marginRight;
    const mapH = ch - marginTop - marginBottom;

    const toScreenX = (theta) => mapX + thetaToU(theta) * mapW;
    const toScreenY = (z) => mapY + ((z - Z_MIN) / (Z_MAX - Z_MIN)) * mapH;

    // Inner parchment frame
    ctx.fillStyle = "#fcfbf7";
    ctx.fillRect(mapX, mapY, mapW, mapH);

    // 1. Draw 6 World Sector columns (subtly tinted) + top labels
    const colW = mapW / NUM_SECTORS;
    for (let sIdx = 0; sIdx < sectors.length; sIdx++) {
      const sec = sectors[sIdx];
      const cx0 = mapX + sIdx * colW;
      const cxMid = cx0 + colW / 2;

      ctx.fillStyle = sec.mapColor || "#8e7348";
      ctx.globalAlpha = 0.085;
      ctx.fillRect(cx0, mapY, colW, mapH);
      ctx.globalAlpha = 1.0;

      // Vertical meridian boundary
      if (sIdx > 0) {
        ctx.strokeStyle = "rgba(142, 115, 72, 0.28)";
        ctx.lineWidth = 1;
        ctx.setLineDash([4, 4]);
        ctx.beginPath();
        ctx.moveTo(cx0, mapY);
        ctx.lineTo(cx0, mapY + mapH);
        ctx.stroke();
        ctx.setLineDash([]);
      }

      // Sector label along top margin
      ctx.fillStyle = "#26231e";
      ctx.font = "600 9.5px Inter, sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      const label = sec.shortName || sec.name;
      ctx.fillText(label, cxMid, mapY - 22);

      // Degree mark
      const deg = Math.round(((sec.theta || 0) * 180) / Math.PI);
      ctx.fillStyle = "rgba(82, 76, 67, 0.72)";
      ctx.font = "500 8.5px Inter, sans-serif";
      ctx.fillText(`${deg}°`, cxMid, mapY - 9);
    }

    // 2. Draw 6 Era Ring horizontal bands + Time Rib lines + left margin labels
    const rowH = mapH / NUM_RINGS;
    for (let rIdx = 0; rIdx < rings.length; rIdx++) {
      const ring = rings[rIdx];
      const ryMid = toScreenY(ring.z);
      const ryTop = ryMid - rowH / 2;

      // Alternating subtle horizontal band shading
      if (rIdx % 2 === 1) {
        ctx.fillStyle = "rgba(24, 24, 22, 0.025)";
        ctx.fillRect(mapX, ryTop, mapW, rowH);
      }

      // Time Rib horizontal separator
      if (rIdx < rings.length - 1) {
        ctx.strokeStyle = "rgba(34, 34, 32, 0.14)";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(mapX, ryTop);
        ctx.lineTo(mapX + mapW, ryTop);
        ctx.stroke();
      }

      // Era label along left margin
      ctx.fillStyle = "#26231e";
      ctx.font = "600 8.5px Inter, sans-serif";
      ctx.textAlign = "right";
      ctx.textBaseline = "middle";
      ctx.fillText(ring.shortLabel || ring.label, mapX - 8, ryMid - 4);

      ctx.fillStyle = "rgba(82, 76, 67, 0.65)";
      ctx.font = "500 7.5px Inter, sans-serif";
      ctx.fillText(`Ring ${rIdx + 1}`, mapX - 8, ryMid + 6);
    }

    // Highlight current bay softly
    if (currZone) {
      const activeColX = mapX + currZone.sector * colW;
      const activeRowMid = toScreenY(rings[currZone.ring]?.z ?? 0);
      ctx.save();
      ctx.strokeStyle = "rgba(142, 115, 72, 0.55)";
      ctx.lineWidth = 1.6;
      ctx.strokeRect(activeColX + 1.5, activeRowMid - rowH / 2 + 1.5, colW - 3, rowH - 3);
      ctx.restore();
    }

    // Outer architectural border
    ctx.strokeStyle = "#2b2822";
    ctx.lineWidth = 1.6;
    ctx.strokeRect(mapX, mapY, mapW, mapH);

    // 3. Draw archival golden/teal lineage arcs; hovering any masterpiece isolates its exact web
    const allArt = this.worldManager.allArtworks || [];
    const byId = this.worldManager.artworksById;
    const hoveredRec = this.hoveredArtworkId && byId ? byId.get(this.hoveredArtworkId) || null : null;
    const hoveredNeighborDirs = new Map();
    if (hoveredRec?.artwork?.connections) {
      for (const c of hoveredRec.artwork.connections) {
        hoveredNeighborDirs.set(c.targetId, c.dir);
      }
    }

    const drawCurvedArc = (u1, y1, u2, y2) => {
      const segs = buildWrappedSegments(u1, y1, u2, y2);
      for (const seg of segs) {
        const sx1 = mapX + seg.u1 * mapW;
        const sx2 = mapX + seg.u2 * mapW;
        const mx = (sx1 + sx2) / 2;
        const my = (seg.y1 + seg.y2) / 2 - Math.min(18, Math.hypot(sx2 - sx1, seg.y2 - seg.y1) * 0.14);
        ctx.beginPath();
        ctx.moveTo(sx1, seg.y1);
        ctx.quadraticCurveTo(mx, my, sx2, seg.y2);
        ctx.stroke();
      }
    };

    if (allArt.length > 0 && byId) {
      const drawnPairs = new Set();
      ctx.save();
      ctx.beginPath();
      ctx.rect(mapX, mapY, mapW, mapH);
      ctx.clip();

      const bgAlphaIn = hoveredRec ? 0.045 : 0.115;
      const bgAlphaOut = hoveredRec ? 0.04 : 0.105;
      ctx.lineWidth = hoveredRec ? 0.65 : 0.75;

      for (const rec of allArt) {
        const conns = rec.artwork?.connections;
        if (!conns || conns.length === 0) continue;
        const u1 = thetaToU(rec.theta);
        const y1 = toScreenY(rec.z);

        for (const c of conns) {
          const targetRec = byId.get(c.targetId);
          if (!targetRec) continue;
          const pairKey =
            rec.artwork.id < targetRec.artwork.id
              ? `${rec.artwork.id}|${targetRec.artwork.id}`
              : `${targetRec.artwork.id}|${rec.artwork.id}`;
          if (drawnPairs.has(pairKey)) continue;
          drawnPairs.add(pairKey);

          ctx.strokeStyle =
            c.dir === "in"
              ? `rgba(196, 150, 58, ${bgAlphaIn})`
              : `rgba(56, 146, 140, ${bgAlphaOut})`;
          drawCurvedArc(u1, y1, thetaToU(targetRec.theta), toScreenY(targetRec.z));
        }
      }

      // Highlighted arcs for hovered masterpiece (gold = influenced by, teal = inspired)
      if (hoveredRec?.artwork?.connections?.length) {
        const u1 = thetaToU(hoveredRec.theta);
        const y1 = toScreenY(hoveredRec.z);
        ctx.lineWidth = 1.85;
        for (const c of hoveredRec.artwork.connections) {
          const targetRec = byId.get(c.targetId);
          if (!targetRec) continue;
          ctx.strokeStyle =
            c.dir === "in" ? "rgba(201, 123, 24, 0.86)" : "rgba(15, 125, 153, 0.86)";
          drawCurvedArc(u1, y1, thetaToU(targetRec.theta), toScreenY(targetRec.z));
        }
      }
      ctx.restore();
    }

    // 4. Draw monolithic wall footprints from CylinderWorld
    ctx.save();
    for (const w of walls) {
      const wx = toScreenX(w.theta);
      const wy = toScreenY(w.z);
      const wPx = Math.max(5, ((w.widthM || 4.8) / CIRCUMFERENCE) * mapW);
      const hPx = Math.max(2.8, ((w.depthM || 0.36) / (Z_MAX - Z_MIN)) * mapH);

      ctx.fillStyle = "#2b2822";
      ctx.fillRect(wx - wPx / 2, wy - hPx / 2, wPx, hPx);
    }
    ctx.restore();

    // Archival dots for curated masterpieces + hit cache for hover isolation
    this._artNodes = [];
    ctx.save();
    for (const rec of allArt) {
      if (!rec.artwork?.id?.startsWith("mp-")) continue;
      const ax = toScreenX(rec.theta);
      const ay = toScreenY(rec.z);
      this._artNodes.push({ id: rec.artwork.id, x: ax, y: ay });

      const isHovered = rec.artwork.id === this.hoveredArtworkId;
      const neighborDir = hoveredNeighborDirs.get(rec.artwork.id);

      if (isHovered) {
        ctx.fillStyle = "#fcfbf7";
        ctx.strokeStyle = "#181816";
        ctx.lineWidth = 2.0;
        ctx.beginPath();
        ctx.arc(ax, ay, 4.6, 0, TWO_PI);
        ctx.fill();
        ctx.stroke();
      } else if (neighborDir) {
        ctx.fillStyle = neighborDir === "in" ? "#c97b18" : "#0f7d99";
        ctx.strokeStyle = "#fcfbf7";
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.arc(ax, ay, 3.6, 0, TWO_PI);
        ctx.fill();
        ctx.stroke();
      } else {
        ctx.fillStyle = hoveredRec
          ? "rgba(82, 76, 67, 0.25)"
          : rec.isFlagship
            ? "#8e7348"
            : "rgba(82, 76, 67, 0.55)";
        ctx.beginPath();
        ctx.arc(ax, ay, rec.isFlagship ? 2.2 : 1.5, 0, TWO_PI);
        ctx.fill();
      }
    }
    ctx.restore();

    // 5. Draw Live Docents + numbered 1->2->3->4 route polyline (seam-wrapped cleanly)
    const placedLabels = [];
    for (const d of docents) {
      const dx = toScreenX(d.theta);
      const dy = toScreenY(d.z);
      const s = d.isFollowing ? 7.2 : 5.8;

      if (d.isFollowing && d.stopPoints?.length > 1) {
        const pts = d.stopPoints.map((sp) => ({
          u: thetaToU(sp.theta),
          sx: toScreenX(sp.theta),
          sy: toScreenY(sp.z),
          isCurrent: sp.isCurrent,
        }));

        ctx.save();
        ctx.strokeStyle = d.accentHex || "#8e7348";
        ctx.globalAlpha = 0.72;
        ctx.lineWidth = 2.0;
        ctx.setLineDash([4, 4]);

        for (let i = 0; i < pts.length - 1; i++) {
          const a = pts[i];
          const b = pts[i + 1];
          const segs = buildWrappedSegments(a.u, a.sy, b.u, b.sy);
          for (const seg of segs) {
            ctx.beginPath();
            ctx.moveTo(mapX + seg.u1 * mapW, seg.y1);
            ctx.lineTo(mapX + seg.u2 * mapW, seg.y2);
            ctx.stroke();
          }
        }
        ctx.setLineDash([]);
        ctx.globalAlpha = 1.0;

        pts.forEach((p, idx) => {
          const rDot = p.isCurrent ? 8.5 : 7;
          ctx.fillStyle = p.isCurrent ? d.accentHex || "#775f39" : "#fcfbf7";
          ctx.strokeStyle = d.accentHex || "#8e7348";
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.arc(p.sx, p.sy, rDot, 0, TWO_PI);
          ctx.fill();
          ctx.stroke();

          ctx.fillStyle = p.isCurrent ? "#fcfbf7" : "#2b2822";
          ctx.font = "700 8.5px Inter, sans-serif";
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillText(String(idx + 1), p.sx, p.sy + 0.5);
        });
        ctx.restore();
      }

      ctx.save();
      ctx.translate(dx, dy);

      if (d.isFollowing) {
        ctx.strokeStyle = d.accentHex || "#8e7348";
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.arc(0, 0, s + 4.5, 0, TWO_PI);
        ctx.stroke();
      }

      ctx.fillStyle = d.isFollowing ? "#775f39" : "#8e7348";
      ctx.strokeStyle = "#fcfbf7";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(0, -s);
      ctx.lineTo(s * 0.85, 0);
      ctx.lineTo(0, s);
      ctx.lineTo(-s * 0.85, 0);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      let labelOffsetY = s + 11;
      for (const prev of placedLabels) {
        if (Math.abs(dx - prev.x) < 42 && Math.abs(dy + labelOffsetY - prev.y) < 14) {
          labelOffsetY = -(s + 8);
          break;
        }
      }
      placedLabels.push({ x: dx, y: dy + labelOffsetY });

      ctx.fillStyle = "#181816";
      ctx.font = d.isFollowing ? "700 10px Inter, sans-serif" : "600 9.5px Inter, sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(d.firstName || d.initials, 0, labelOffsetY);
      ctx.restore();
    }

    // 6. Draw Player position, local heading cone & outer cerulean ring if Axis Float is active
    const px = toScreenX(pPose.theta);
    const py = toScreenY(pPose.z);
    // Camera forward in tangent plane: fwdX = -sin(localYaw) along +theta (right), fwdZ = -cos(localYaw) along +z (down)
    const headingAngle = Math.atan2(-Math.cos(pPose.localYaw), -Math.sin(pPose.localYaw));

    ctx.save();
    ctx.translate(px, py);

    if (pPose.floating) {
      ctx.fillStyle = "rgba(45, 127, 168, 0.14)";
      ctx.beginPath();
      ctx.arc(0, 0, 15, 0, TWO_PI);
      ctx.fill();

      ctx.strokeStyle = "#2d7fa8";
      ctx.lineWidth = 2.0;
      ctx.beginPath();
      ctx.arc(0, 0, 12.5, 0, TWO_PI);
      ctx.stroke();
    }

    ctx.rotate(headingAngle);

    ctx.fillStyle = pPose.floating ? "rgba(45, 127, 168, 0.22)" : "rgba(24, 24, 22, 0.15)";
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.arc(0, 0, 22, -0.45, 0.45);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = pPose.floating ? "#1f6185" : "#181816";
    ctx.beginPath();
    ctx.moveTo(7.5, 0);
    ctx.lineTo(-5, -4.5);
    ctx.lineTo(-3, 0);
    ctx.lineTo(-5, 4.5);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    // 6b. Crisp hover tooltip card when inspecting a masterpiece dot on the 2D map
    if (hoveredRec?.artwork) {
      const art = hoveredRec.artwork;
      const hx = toScreenX(hoveredRec.theta);
      const hy = toScreenY(hoveredRec.z);
      const conns = art.connections || [];
      const inCount = conns.filter((c) => c.dir !== "out").length;
      const outCount = conns.filter((c) => c.dir === "out").length;
      const line1 = `${art.artist} — ${art.title}`;
      const line2 =
        conns.length > 0
          ? `${inCount} influenced by (gold) · ${outCount} inspired (teal)`
          : "Independent prehistoric tradition (0 links)";

      ctx.save();
      ctx.font = "600 10.5px Inter, sans-serif";
      const w1 = ctx.measureText(line1).width;
      ctx.font = "500 9.5px Inter, sans-serif";
      const w2 = ctx.measureText(line2).width;
      const boxW = Math.min(mapW - 16, Math.max(w1, w2) + 20);
      const boxH = 38;
      let bx = hx - boxW / 2;
      bx = Math.max(mapX + 6, Math.min(mapX + mapW - boxW - 6, bx));
      let by = hy - boxH - 12;
      if (by < mapY + 6) by = hy + 12;

      ctx.fillStyle = "rgba(252, 251, 248, 0.96)";
      ctx.strokeStyle = "rgba(24, 24, 22, 0.28)";
      ctx.lineWidth = 1.2;
      ctx.fillRect(bx, by, boxW, boxH);
      ctx.strokeRect(bx, by, boxW, boxH);

      ctx.fillStyle = "#181816";
      ctx.font = "600 10.5px Inter, sans-serif";
      ctx.textAlign = "left";
      ctx.textBaseline = "top";
      ctx.fillText(line1, bx + 10, by + 7, boxW - 20);

      ctx.fillStyle = "#5e574b";
      ctx.font = "500 9.5px Inter, sans-serif";
      ctx.fillText(line2, bx + 10, by + 22, boxW - 20);
      ctx.restore();
    }

    // 7. Bottom axis caption & 360° wrap seam legend
    ctx.save();
    ctx.fillStyle = "rgba(82, 76, 67, 0.78)";
    ctx.font = "600 9px Inter, sans-serif";
    ctx.textBaseline = "middle";
    ctx.textAlign = "left";
    ctx.fillText("◀ 330° EAST ASIA", mapX, ch - 14);
    ctx.textAlign = "center";
    ctx.fillText("WORLD (0°–360°) · TIME ↑ 2026  ↓ c. 45,000 BCE", mapX + mapW / 2, ch - 14);
    ctx.textAlign = "right";
    ctx.fillText("AMERICAS 330° ▶", mapX + mapW, ch - 14);
    ctx.restore();
  }
}
