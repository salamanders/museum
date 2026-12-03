import * as THREE from "three";
import { MUSEUM_CONFIG } from "app/config";
import {
  NUM_RINGS,
  NUM_SECTORS,
  RING_Z,
  SECTOR_THETA,
  Z_MAX,
  Z_MIN,
  ringIndexForZ,
  sectorIndexForTheta,
  surfaceQuaternion,
} from "app/world/cylinderMath";

export function installMuseumDebug({
  worldManager,
  lineageField,
  crowdManager,
  artworkService,
  player,
  audio,
  hud,
  mapOverlay,
  storyManager,
  enterMuseum,
  toggleTours,
  meetDocent,
  leaveActiveTour,
  toggleVoiceAndNotify,
  visitArtworkById,
  computeStandingPoseForRecord,
  toggleFloatMode,
  cycleLineageMode,
}) {
  window.__MUSEUM_DEBUG__ = {
    getState() {
      const zone = worldManager.getZoneAt(player.theta, player.z);
      const sector = zone?.sector ?? sectorIndexForTheta(player.theta);
      const ring = zone?.ring ?? ringIndexForZ(player.z);
      return {
        enabled: player.enabled,
        mapOpen: mapOverlay.isOpen,
        toursOpen: hud.toursOpen,
        inspectActive: player.inspect.active,
        inspectTitle: player.inspect.record?.artwork?.title || null,
        hoveredTitle: player.hoveredArtwork?.artwork?.title || null,
        hoveredStream: player.hoveredStream
          ? {
              dir: player.hoveredStream.dir,
              fromArtist: player.hoveredStream.fromArtist,
              toArtist: player.hoveredStream.toArtist,
              targetId: player.hoveredStream.targetId,
              label: player.hoveredStream.label,
            }
          : null,
        theta: Number(player.theta.toFixed(4)),
        z: Number(player.z.toFixed(3)),
        sector,
        ring,
        zoneId: zone?.id || null,
        zoneName: zone?.name || null,
        sectorName: zone?.sectorName || null,
        eraLabel: zone?.eraLabel || null,
        floating: Boolean(player.floating),
        floatProgress: Number((player.floatProgress ?? 0).toFixed(3)),
        position: {
          x: Number(player.position.x.toFixed(3)),
          y: Number(player.position.y.toFixed(3)),
          z: Number(player.position.z.toFixed(3)),
        },
        localYaw: Number(player.localYaw.toFixed(4)),
        localPitch: Number(player.localPitch.toFixed(4)),
        yaw: Number(player.yaw.toFixed(4)),
        pitch: Number(player.pitch.toFixed(4)),
        artworkCount: worldManager.allArtworks.length,
        artworksByIdSize: worldManager.artworksById.size,
        curatedCount: [...worldManager.artworksById.keys()].filter((id) => id.startsWith("mp-")).length,
        lineage: lineageField
          ? {
              enabled: lineageField.enabled,
              mode: lineageField.mode,
              modeLabel: lineageField.getHudState()?.modeLabel || null,
              activeArtworkId: lineageField.activeArtworkId,
              streamCount: lineageField.streams.length,
              fade: Number(lineageField.fade.toFixed(3)),
            }
          : null,
      };
    },

    enterMuseumProgrammatically() {
      enterMuseum(false);
      return this.getState();
    },

    teleportToCylinder(theta, z, localYaw = 0, localPitch = 0.02) {
      player.teleportToCylinder(theta, z, localYaw, localPitch);
      hud.setFloatMode(false);
      hud.updateTourTracker(
        storyManager.getTrackerState(player.theta, player.z, player.localYaw, player.position)
      );
      return this.getState();
    },

    teleportToZone(sector = 1, ring = 3, localYaw = 0, localPitch = 0.02) {
      const s = ((Math.round(sector) % NUM_SECTORS) + NUM_SECTORS) % NUM_SECTORS;
      const r = Math.max(0, Math.min(NUM_RINGS - 1, Math.round(ring)));
      const pt = {
        theta: SECTOR_THETA[s],
        z: THREE.MathUtils.clamp(RING_Z[r] + 2.5, Z_MIN + 2.0, Z_MAX - 2.0),
      };
      worldManager.resolveCylinderCollision(pt, MUSEUM_CONFIG.PLAYER_RADIUS + 0.12);
      return this.teleportToCylinder(pt.theta, pt.z, localYaw, localPitch);
    },

    setYawPitch(localYaw, localPitch = 0.02) {
      player.localYaw = localYaw;
      player.localPitch = localPitch;
      player.applyCameraTransform(0);
      player.updateArtworkRaycast();
      hud.updateTourTracker(
        storyManager.getTrackerState(player.theta, player.z, player.localYaw, player.position)
      );
      return this.getState();
    },

    lookAtWorldPoint(x, y, z) {
      // Transform desired world-space view direction into player's local surface gravity frame
      const dirWorld = new THREE.Vector3(x, y, z).sub(player.camera.position).normalize();
      const qSurfInv = surfaceQuaternion(player.theta, 0, 0).invert();
      const dirLocal = dirWorld.applyQuaternion(qSurfInv).normalize();
      const localYaw = Math.atan2(-dirLocal.x, -dirLocal.z);
      const localPitch = Math.asin(THREE.MathUtils.clamp(dirLocal.y, -0.98, 0.98));
      return this.setYawPitch(localYaw, localPitch);
    },

    toggleFloat(forceState, instant = false) {
      toggleFloatMode(forceState);
      if (instant) {
        player.floatProgress = player.floating ? 1 : 0;
        player.applyCameraTransform(0);
        player.updateArtworkRaycast();
      }
      return this.getState();
    },

    cycleLineage() {
      const res = cycleLineageMode();
      return {
        ...res,
        lineage: this.getState().lineage,
      };
    },

    visitArtworkById(artworkId) {
      const ok = visitArtworkById(artworkId);
      return ok ? this.getState() : null;
    },

    lookAtArtwork(idOrIndex = 0) {
      let rec = null;
      if (typeof idOrIndex === "string") {
        rec = worldManager.getArtworkRecord(idOrIndex);
      } else {
        const s = sectorIndexForTheta(player.theta);
        const r = ringIndexForZ(player.z);
        const bayArtworks = worldManager.allArtworks.filter((a) => a.sector === s && a.ring === r);
        const list = bayArtworks.length > 0 ? bayArtworks : worldManager.allArtworks;
        if (list.length > 0) {
          const idx = Math.max(0, Math.min(Math.round(idOrIndex), list.length - 1));
          rec = list[idx];
        }
      }
      if (!rec) return null;

      const pose = computeStandingPoseForRecord(rec);
      player.teleportToCylinder(pose.theta, pose.z, pose.localYaw, pose.localPitch);
      hud.setFloatMode(false);
      player.updateArtworkRaycast();
      return {
        id: rec.artwork.id,
        title: rec.artwork.title,
        artist: rec.artwork.artist,
        sector: rec.sector,
        ring: rec.ring,
        widthCm: rec.artwork.widthCm,
        heightCm: rec.artwork.heightCm,
        hoveredTitle: player.hoveredArtwork?.artwork?.title || null,
      };
    },

    inspectArtworkById(artworkId) {
      const rec = worldManager.getArtworkRecord(artworkId);
      if (!rec) return null;
      const pose = computeStandingPoseForRecord(rec);
      player.teleportToCylinder(pose.theta, pose.z, pose.localYaw, pose.localPitch);
      hud.setFloatMode(false);
      player.enterInspect(rec);
      return {
        id: rec.artwork.id,
        title: rec.artwork.title,
        artist: rec.artwork.artist,
        sector: rec.sector,
        ring: rec.ring,
      };
    },

    toggleInspect() {
      if (player.inspect.active) {
        player.exitInspect();
      } else {
        const target = player.hoveredArtwork || worldManager.allArtworks[0];
        if (target) player.enterInspect(target);
      }
      return this.getState();
    },

    toggleMap() {
      mapOverlay.toggle();
      return this.getState();
    },

    toggleTours() {
      toggleTours();
      return this.getState();
    },

    meetDocent(tourIndex = 0) {
      return meetDocent(tourIndex);
    },

    leaveTour() {
      leaveActiveTour();
      return this.getStoryState();
    },

    getTrackerState() {
      return storyManager.getTrackerState(player.theta, player.z, player.localYaw, player.position);
    },

    getToursState() {
      return storyManager.getToursDirectoryState(player.position);
    },

    getLoadedArtworkStats() {
      const s = sectorIndexForTheta(player.theta);
      const r = ringIndexForZ(player.z);
      const bayArts = worldManager.allArtworks
        .filter((rec) => rec && rec.sector === s && rec.ring === r)
        .map((rec) => {
          const tex = rec.canvasMat?.map;
          const img = tex?.image;
          return {
            id: rec.artwork.id,
            title: rec.artwork.title,
            artist: rec.artwork.artist,
            sector: rec.sector,
            ring: rec.ring,
            isStreamed: Boolean(rec.artwork.isStreamed),
            widthCm: rec.artwork.widthCm,
            heightCm: rec.artwork.heightCm,
            outerW: Number(rec.outerW.toFixed(3)),
            outerH: Number(rec.outerH.toFixed(3)),
            displayScale: Number((rec.displayScale ?? 1).toFixed(3)),
            hasTexture: Boolean(tex),
            imageW: img?.width || 0,
            imageH: img?.height || 0,
          };
        });
      const curatedIds = [...worldManager.artworksById.keys()].filter((id) => id.startsWith("mp-"));
      return {
        service: artworkService.getStats(),
        totalArtworks: worldManager.allArtworks.length,
        artworksByIdSize: worldManager.artworksById.size,
        curatedCount: curatedIds.length,
        currentBayArtworkCount: bayArts.length,
        currentBayLoadedCount: bayArts.filter((a) => a.hasTexture && a.imageW > 0).length,
        currentBayArtworks: bayArts,
      };
    },

    getLineageStreams() {
      const hitMeshes = lineageField?.getHitMeshes?.(player.floating) || [];
      return hitMeshes.map((mesh, idx) => {
        mesh.geometry?.computeBoundingSphere?.();
        const center = mesh.geometry?.boundingSphere?.center;
        return {
          idx,
          stream: mesh.userData?.lineageStream || null,
          center: center ? { x: center.x, y: center.y, z: center.z } : null,
        };
      });
    },

    getVisitorCount() {
      const s = sectorIndexForTheta(player.theta);
      const r = ringIndexForZ(player.z);
      let inCurrentBay = 0;
      for (const v of crowdManager.visitors) {
        if (sectorIndexForTheta(v.theta) === s && ringIndexForZ(v.z) === r) {
          inCurrentBay += 1;
        }
      }
      return {
        totalActive: crowdManager.visitors.length,
        inCurrentBay,
      };
    },

    getStoryState() {
      return {
        ...storyManager.getSummaryState(),
        toursOpen: hud.toursOpen,
        voiceEnabled: audio.voiceEnabled,
      };
    },

    getAudioState() {
      return audio.getAudioState();
    },

    toggleVoice() {
      toggleVoiceAndNotify(false);
      return audio.getAudioState();
    },
  };
}
