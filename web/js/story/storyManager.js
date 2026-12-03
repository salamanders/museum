import * as THREE from "three";
import { mulberry32 } from "app/utils/prng";
import {
  CYLINDER_RADIUS,
  Z_MAX,
  Z_MIN,
  cylinderToWorld,
  ringIndexForZ,
  sectorIndexForTheta,
  shortestDeltaTheta,
  surfaceQuaternion,
  worldToCylinder,
  wrapTheta,
} from "app/world/cylinderMath";
import { VisitorFigure } from "app/crowd/visitorFigure";
import { DOCENT_TOURS } from "app/story/storyData";
import { MASTERPIECE_BY_ID } from "app/data/masterpieces";

const _tmpQuat = new THREE.Quaternion();
const _tmpHeadPos = new THREE.Vector3();

function stopTitle(stop) {
  return MASTERPIECE_BY_ID.get(stop.artworkId)?.title || "this work";
}

function cylSurfaceDist(thetaA, zA, thetaB, zB) {
  const dArc = shortestDeltaTheta(thetaA, thetaB) * CYLINDER_RADIUS;
  const dZ = zB - zA;
  return Math.hypot(dArc, dZ);
}

export class StoryManager {
  constructor(scene, worldManager, crowdManager, materials, audio, hud) {
    this.scene = scene;
    this.worldManager = worldManager;
    this.crowdManager = crowdManager;
    this.materials = materials;
    this.audio = audio;
    this.hud = hud;

    this.rng = mulberry32(202611);
    this.docents = [];
    this.followedDocent = null;
    this.activeDocentSpeaker = null;
    this.activeOneShotPerson = null;
    this.lastSubtitleKey = "";
    this.lastVoiceKey = "";
    this.lastSubtitleVisible = false;
    this.heardInsights = new Map(); // artworkId -> { artworkId, title, tourTitle, docentName, tell }

    this.initDocents();
  }

  _syncDocentTransform(d) {
    cylinderToWorld(d.theta, d.z, 0, d.pos);
    d.figure.root.position.copy(d.pos);
    surfaceQuaternion(d.theta, d.figure.currentYaw, 0, _tmpQuat);
    d.figure.root.quaternion.copy(_tmpQuat);
  }

  getDocentStandPoint(rec, sideSign = 1) {
    const faceSign = rec.faceSign || 1;
    const sideOffsetArc = sideSign * Math.max(0.85, Math.min(1.45, (rec.outerW || 1.4) * 0.44 + 0.36));
    const standDist = 1.65;

    const pt = {
      theta: wrapTheta(rec.theta + sideOffsetArc / CYLINDER_RADIUS),
      z: THREE.MathUtils.clamp(rec.z + faceSign * standDist, Z_MIN + 1.8, Z_MAX - 1.8),
    };
    this.worldManager.resolveCylinderCollision?.(pt, 0.38);

    // Face outward toward viewers while angled slightly back toward the canvas
    const lecturingYaw = Math.atan2(-sideSign * 0.48, faceSign * 1.0);
    return {
      theta: pt.theta,
      z: pt.z,
      localYaw: lecturingYaw,
    };
  }

  initDocents() {
    DOCENT_TOURS.forEach((tour, idx) => {
      const figure = new VisitorFigure(this.rng, this.materials.contactShadowMat, {
        role: "docent",
        blazerHex: tour.blazerHex,
        docentName: tour.docentName,
        tourShortTitle: tour.shortTitle,
      });

      const docent = {
        id: tour.id,
        role: "docent",
        tourIndex: idx,
        tour,
        firstName: tour.docentName.replace(/^(Dr\.|Prof\.)\s+/, "").split(" ")[0],
        figure,
        group: figure.root,
        theta: Math.PI / 3,
        z: -6.5,
        localYaw: 0,
        yaw: 0,
        pos: new THREE.Vector3(),
        speed: 1.42,
        stopIdx: 0,
        transitionIdx: 0,
        beatIdx: 0,
        beatTimer: 0,
        state: "LECTURING", // LECTURING | WALKING
        waitingForPlayer: false,
        targetTheta: Math.PI / 3,
        targetZ: -6.5,
        lecturingYaw: 0,
        avoidSign: idx % 2 === 0 ? 1 : -1,
        stuckTimer: 0,
        stuckCheckTheta: 0,
        stuckCheckZ: 0,
        arrivalHold: 0,
      };

      figure.hitMesh.userData.personRecord = docent;
      this.crowdManager.registerExtraInteractableMesh(figure.hitMesh);

      const firstStop = tour.stops[0];
      const rec = this.worldManager.getArtworkRecord?.(firstStop.artworkId);
      if (rec) {
        const stand = this.getDocentStandPoint(rec, docent.avoidSign);
        docent.theta = stand.theta;
        docent.z = stand.z;
        docent.localYaw = stand.localYaw;
        docent.yaw = stand.localYaw;
        docent.lecturingYaw = stand.localYaw;
        docent.targetTheta = stand.theta;
        docent.targetZ = stand.z;
      }

      docent.stuckCheckTheta = docent.theta;
      docent.stuckCheckZ = docent.z;
      figure.currentYaw = docent.localYaw;
      this._syncDocentTransform(docent);
      this.scene.add(figure.root);
      this.docents.push(docent);
    });

    this.crowdManager.separateVisitorsFromExtras?.();
  }

  followDocent(tourIndex) {
    const d = this.docents[tourIndex];
    if (!d) return null;
    this.followedDocent = d;
    d.waitingForPlayer = false;
    this.lastSubtitleKey = "";
    this.lastVoiceKey = "";
    return d;
  }

  leaveTour() {
    this.followedDocent = null;
    for (const d of this.docents) {
      d.waitingForPlayer = false;
    }
    this.lastSubtitleKey = "";
    this.lastVoiceKey = "";
    this.activeDocentSpeaker = null;
    this.lastSubtitleVisible = false;
    this.audio.stopDocentVoice(0.2);
    this.hud.setDocentSubtitle(null);
  }

  updateDocents(dt, playerPos, enabled, isInspecting = false) {
    const pCyl = worldToCylinder(playerPos);

    for (const d of this.docents) {
      if (d.state === "LECTURING") {
        d.waitingForPlayer = false;

        const currentClipKey = `${d.id}_s${d.stopIdx}_b${d.beatIdx}`;
        const beatDuration = Math.max(6.4, this.audio.getClipDuration(currentClipKey, 8.2) + 1.15);
        d.beatTimer += dt;

        const stop = d.tour.stops[d.stopIdx];
        if (
          d === this.followedDocent &&
          isInspecting &&
          d.beatIdx === stop.beats.length - 1 &&
          d.beatTimer >= beatDuration - 0.35
        ) {
          // Hold departure patiently until the follower steps out of Inspect Mode
          d.beatTimer = beatDuration - 0.35;
        } else if (d.beatTimer >= beatDuration) {
          d.beatTimer = 0;
          d.beatIdx += 1;
          if (d.beatIdx >= stop.beats.length) {
            d.transitionIdx = d.stopIdx;
            d.stopIdx = (d.stopIdx + 1) % d.tour.stops.length;
            d.beatIdx = 0;

            const nextStop = d.tour.stops[d.stopIdx];
            const nextRec = this.worldManager.getArtworkRecord?.(nextStop.artworkId);
            if (nextRec) {
              const stand = this.getDocentStandPoint(nextRec, d.avoidSign);
              d.targetTheta = stand.theta;
              d.targetZ = stand.z;
              d.lecturingYaw = stand.localYaw;
            }
            d.state = "WALKING";
            d.arrived = false;
            d.arrivalHold = 0;
            d.stuckTimer = 0;
            d.stuckCheckTheta = d.theta;
            d.stuckCheckZ = d.z;
          }
        }
        d.figure.updatePose(dt, "LECTURING", 0, d.lecturingYaw);
      } else if (d.state === "WALKING") {
        const dArcX = shortestDeltaTheta(d.theta, d.targetTheta) * CYLINDER_RADIUS;
        const dZ = d.targetZ - d.z;
        const dist = Math.hypot(dArcX, dZ);

        if (d.arrived || dist < 0.38) {
          d.arrived = true;
          const walkKey = `${d.id}_t${d.transitionIdx}`;
          const stillSpeaking =
            d === this.activeDocentSpeaker && this.audio.activeDocentVoice?.clipKey === walkKey;
          d.arrivalHold = (d.arrivalHold || 0) + dt;
          d.waitingForPlayer = false;

          if (stillSpeaking && d.arrivalHold < 26) {
            d.localYaw = d.lecturingYaw;
            d.yaw = d.lecturingYaw;
            d.figure.updatePose(dt, "LECTURING", 0, d.lecturingYaw);
            this._syncDocentTransform(d);
            continue;
          }

          d.arrived = false;
          d.arrivalHold = 0;
          d.state = "LECTURING";
          d.beatIdx = 0;
          d.beatTimer = 0;
          d.localYaw = d.lecturingYaw;
          d.yaw = d.lecturingYaw;
          d.figure.updatePose(dt, "LECTURING", 0, d.lecturingYaw);
          this._syncDocentTransform(d);
          continue;
        }

        // Patient tour-guide wait if follower falls behind
        if (d === this.followedDocent) {
          const distToPlayer = d.pos.distanceTo(playerPos);
          if (!d.waitingForPlayer && distToPlayer > 6.2) {
            d.waitingForPlayer = true;
          } else if (d.waitingForPlayer && distToPlayer < 4.8) {
            d.waitingForPlayer = false;
          }
        } else {
          d.waitingForPlayer = false;
        }

        if (d.waitingForPlayer) {
          const toPlayerArcX = shortestDeltaTheta(d.theta, pCyl.theta) * CYLINDER_RADIUS;
          const toPlayerZ = pCyl.z - d.z;
          const lookYaw = Math.atan2(toPlayerArcX, toPlayerZ);
          d.localYaw = lookYaw;
          d.yaw = lookYaw;
          d.figure.updatePose(dt, "LECTURING", 0, lookYaw);
        } else {
          const dirX = dArcX / dist;
          const dirZ = dZ / dist;

          const rawTheta = wrapTheta(d.theta + (dirX * d.speed * dt) / CYLINDER_RADIUS);
          const rawZ = THREE.MathUtils.clamp(d.z + dirZ * d.speed * dt, Z_MIN + 1.4, Z_MAX - 1.4);
          d.theta = rawTheta;
          d.z = rawZ;

          this.worldManager.resolveCylinderCollision?.(d, 0.36);

          // Tangential slide around monoliths or benches
          if (cylSurfaceDist(rawTheta, rawZ, d.theta, d.z) > 0.002) {
            d.theta = wrapTheta(d.theta + (-dirZ * d.avoidSign * d.speed * 0.95 * dt) / CYLINDER_RADIUS);
            d.z = THREE.MathUtils.clamp(
              d.z + dirX * d.avoidSign * d.speed * 0.95 * dt,
              Z_MIN + 1.4,
              Z_MAX - 1.4
            );
            this.worldManager.resolveCylinderCollision?.(d, 0.36);
          }

          d.localYaw = Math.atan2(dirX, dirZ);
          d.yaw = d.localYaw;
          d.figure.updatePose(dt, "WALKING", d.speed, d.localYaw);

          d.stuckTimer += dt;
          if (d.stuckTimer >= 1.1) {
            const moved = cylSurfaceDist(d.stuckCheckTheta, d.stuckCheckZ, d.theta, d.z);
            d.stuckCheckTheta = d.theta;
            d.stuckCheckZ = d.z;
            d.stuckTimer = 0;
            if (moved < 0.25) {
              d.avoidSign *= -1;
              // Step cleanly around obstacle along promenade
              d.theta = wrapTheta(d.theta + (-dirZ * d.avoidSign * 1.2) / CYLINDER_RADIUS);
              d.z = THREE.MathUtils.clamp(d.z + dirX * d.avoidSign * 1.2, Z_MIN + 1.5, Z_MAX - 1.5);
              this.worldManager.resolveCylinderCollision?.(d, 0.36);
            }
          }
        }
      }

      this._syncDocentTransform(d);
    }

    if (!enabled) {
      if (this.lastSubtitleVisible || this.activeDocentSpeaker) {
        this.lastSubtitleVisible = false;
        this.lastSubtitleKey = "";
        this.lastVoiceKey = "";
        this.activeDocentSpeaker = null;
        this.audio.stopDocentVoice(0.22);
        this.hud.setDocentSubtitle(null);
      }
      return;
    }

    let chosen = null;
    if (this.followedDocent) {
      const fDist = this.followedDocent.pos.distanceTo(playerPos);
      if (fDist < 12.5) {
        chosen = this.followedDocent;
      }
    }

    if (!chosen) {
      let bestDist = 7.2;
      for (const d of this.docents) {
        const dist = d.pos.distanceTo(playerPos);
        if (dist < bestDist) {
          bestDist = dist;
          chosen = d;
        }
      }
    }

    if (chosen) {
      this.activeDocentSpeaker = chosen;
      cylinderToWorld(chosen.theta, chosen.z, 1.56, _tmpHeadPos);
      this.audio.updateDocentVoicePosition(_tmpHeadPos.x, _tmpHeadPos.y, _tmpHeadPos.z, null);

      const stop = chosen.tour.stops[chosen.stopIdx];
      const prevStop = chosen.tour.stops[chosen.transitionIdx] || stop;
      const artTitle = stopTitle(stop);
      const nextRec = this.worldManager.getArtworkRecord?.(stop.artworkId);
      const targetZone = nextRec
        ? this.worldManager.getZoneAt?.(nextRec.theta, nextRec.z)
        : this.worldManager.getZoneAt?.(chosen.theta, chosen.z);
      const isWaiting = chosen.state === "WALKING" && chosen.waitingForPlayer;
      const thresholdLabel = chosen.state === "WALKING" ? prevStop.transition?.label || "" : "";
      const walkLine = prevStop.transition?.walkLine || `Walking toward our next stop: ${artTitle}. Follow along!`;

      let beatText;
      if (chosen.state === "LECTURING") {
        beatText = stop.beats[chosen.beatIdx];
      } else if (isWaiting) {
        beatText = `Waiting for you — step toward ${targetZone?.sectorShortName || "the next gallery"} for ${artTitle}.`;
      } else {
        beatText = walkLine;
      }

      const voiceKey = `${chosen.id}:${chosen.stopIdx}:${chosen.state}:${chosen.beatIdx}:${chosen.transitionIdx}`;
      if (voiceKey !== this.lastVoiceKey) {
        this.lastVoiceKey = voiceKey;

        if (chosen.state === "LECTURING" && !this.heardInsights.has(stop.artworkId)) {
          this.heardInsights.set(stop.artworkId, {
            artworkId: stop.artworkId,
            title: artTitle,
            tourTitle: chosen.tour.title,
            docentName: chosen.tour.docentName,
            tell: stop.authenticTell,
          });
          this.audio.playCue();
        }

        if (chosen.state === "LECTURING") {
          const clipKey = `${chosen.id}_s${chosen.stopIdx}_b${chosen.beatIdx}`;
          this.audio.playDocentClip(clipKey, _tmpHeadPos, null, beatText, chosen.tour.voiceHint);
          if (chosen.beatIdx + 1 < stop.beats.length) {
            this.audio.prefetchClip(`${chosen.id}_s${chosen.stopIdx}_b${chosen.beatIdx + 1}`);
          } else {
            this.audio.prefetchClip(`${chosen.id}_t${chosen.stopIdx}`);
          }
        } else {
          this.audio.playDocentClip(
            `${chosen.id}_t${chosen.transitionIdx}`,
            _tmpHeadPos,
            null,
            walkLine,
            chosen.tour.voiceHint
          );
          this.audio.prefetchClip(`${chosen.id}_s${chosen.stopIdx}_b0`);
        }
      }

      const subKey = `${voiceKey}:${isWaiting ? 1 : 0}:${chosen === this.followedDocent ? 1 : 0}`;
      if (subKey !== this.lastSubtitleKey || !this.lastSubtitleVisible) {
        this.lastSubtitleKey = subKey;
        this.lastSubtitleVisible = true;
        this.hud.setDocentSubtitle({
          docentName: chosen.tour.docentName,
          tourTitle: chosen.tour.title,
          artworkTitle: artTitle,
          artworkYear: stop.year || "",
          thresholdLabel,
          beatText,
          stopNum: chosen.stopIdx + 1,
          totalStops: chosen.tour.stops.length,
          voiceEnabled: this.audio.voiceEnabled,
          isFollowing: chosen === this.followedDocent,
        });
      }
    } else if (this.lastSubtitleVisible || this.activeDocentSpeaker) {
      this.lastSubtitleVisible = false;
      this.lastSubtitleKey = "";
      this.lastVoiceKey = "";
      this.activeDocentSpeaker = null;
      this.audio.stopDocentVoice(0.22);
      this.hud.setDocentSubtitle(null);
    }
  }

  replayCurrentDocentBeat() {
    const chosen = this.activeDocentSpeaker;
    if (!chosen || !this.lastSubtitleVisible) return;
    const stop = chosen.tour.stops[chosen.stopIdx];
    const prevStop = chosen.tour.stops[chosen.transitionIdx] || stop;
    const artTitle = stopTitle(stop);
    cylinderToWorld(chosen.theta, chosen.z, 1.56, _tmpHeadPos);

    if (chosen.state === "LECTURING") {
      const beatText = stop.beats[chosen.beatIdx];
      const clipKey = `${chosen.id}_s${chosen.stopIdx}_b${chosen.beatIdx}`;
      this.audio.playDocentClip(clipKey, _tmpHeadPos, null, beatText, chosen.tour.voiceHint);
    } else {
      const walkLine = prevStop.transition?.walkLine || `Walking toward our next stop: ${artTitle}. Follow along!`;
      this.audio.playDocentClip(
        `${chosen.id}_t${chosen.transitionIdx}`,
        _tmpHeadPos,
        null,
        walkLine,
        chosen.tour.voiceHint
      );
    }
  }

  interactWithPerson(person) {
    if (!person) return null;

    if (person.role === "docent") {
      this.followedDocent = person;
      person.waitingForPlayer = false;
      this.lastSubtitleKey = "";
      this.lastVoiceKey = "";
      this.audio.playCue();
      const stop = person.tour.stops[person.stopIdx];
      const artTitle = stopTitle(stop);
      return {
        type: "docent",
        message: `Following ${person.tour.docentName}: "${person.tour.title}" (${artTitle})`,
      };
    }

    const remarks = [
      'Patron: "Have you walked with the docents yet? Look for their bronze badges."',
      'Patron: "Incredible seeing the true physical scale of these canvases side by side."',
      'Patron: "Look straight up — you can see visitors strolling upside down across other continents."',
    ];
    const remarkIdx = Math.floor(this.rng() * remarks.length);
    const msg = remarks[remarkIdx];
    this.activeOneShotPerson = person;
    if (person.theta !== undefined && person.z !== undefined) {
      cylinderToWorld(person.theta, person.z, 1.56, _tmpHeadPos);
    } else {
      _tmpHeadPos.copy(person.pos);
    }
    this.audio.playOneShotClip(
      `patron_remark_${remarkIdx}`,
      _tmpHeadPos,
      msg,
      remarkIdx === 1 ? "male-us" : "female-us"
    );

    const sampleDocent = this.followedDocent || this.docents[Math.floor(this.rng() * this.docents.length)];
    const dZone = this.worldManager.getZoneAt?.(sampleDocent.theta, sampleDocent.z);
    const toastMsg =
      remarkIdx === 0 && dZone
        ? `Patron: "${sampleDocent.tour.docentName} is guiding '${sampleDocent.tour.shortTitle}' in ${dZone.sectorShortName} (${dZone.eraLabel}) — press [T] to meet them!"`
        : msg;

    this.hud.showToast(toastMsg, 3200);
    return { type: "patron", message: toastMsg };
  }

  getNearbyPatron() {
    return this.crowdManager.visitors.find((v) => v.role !== "docent") || null;
  }

  getArtworkTourInfo(artworkId) {
    if (!artworkId) return null;
    for (let idx = 0; idx < DOCENT_TOURS.length; idx++) {
      const tour = DOCENT_TOURS[idx];
      const stop = tour.stops.find((s) => s.artworkId === artworkId);
      if (stop) {
        return {
          tourIndex: idx,
          docentName: tour.docentName,
          tourTitle: tour.title,
          shortTitle: tour.shortTitle,
          authenticTell: stop.authenticTell,
        };
      }
    }
    return null;
  }

  /**
   * Computes relative bearing to the followed Docent in the player's local cylinder tangent plane.
   * Supports both (playerTheta, playerZ, playerLocalYaw, playerWorldPos) and legacy (playerPos, playerLocalYaw).
   */
  getTrackerState(playerThetaOrPos, playerZOrYaw, playerLocalYaw = 0, playerWorldPos = null) {
    if (!this.followedDocent) {
      return {
        following: false,
        docentCount: this.docents.length,
      };
    }

    let pTheta = 0;
    let pZ = 0;
    let pYaw = 0;

    if (playerThetaOrPos && typeof playerThetaOrPos === "object") {
      const cyl = worldToCylinder(playerThetaOrPos);
      pTheta = cyl.theta;
      pZ = cyl.z;
      pYaw = typeof playerZOrYaw === "number" ? playerZOrYaw : 0;
    } else {
      pTheta = playerThetaOrPos || 0;
      pZ = playerZOrYaw || 0;
      pYaw = playerLocalYaw || 0;
    }

    const d = this.followedDocent;
    const dArcX = shortestDeltaTheta(pTheta, d.theta) * CYLINDER_RADIUS;
    const dZ = d.z - pZ;
    const navLen = Math.hypot(dArcX, dZ) || 1;
    const nx = dArcX / navLen;
    const nz = dZ / navLen;

    // Camera looks down local -Z, local +X is right (+theta)
    const fwdX = -Math.sin(pYaw);
    const fwdZ = -Math.cos(pYaw);
    const rightX = Math.cos(pYaw);
    const rightZ = -Math.sin(pYaw);

    const dotFwd = nx * fwdX + nz * fwdZ;
    const dotRight = nx * rightX + nz * rightZ;
    const relAngleDeg = Math.round((Math.atan2(dotRight, dotFwd) * 180) / Math.PI);

    const stop = d.tour.stops[d.stopIdx];
    const dZone = this.worldManager.getZoneAt?.(d.theta, d.z);
    const distanceM = playerWorldPos
      ? Math.round(Math.min(Math.hypot(dArcX, dZ), d.pos.distanceTo(playerWorldPos)))
      : Math.round(Math.hypot(dArcX, dZ));

    return {
      following: true,
      tourIndex: d.tourIndex,
      docentName: d.tour.docentName,
      firstName: d.firstName,
      tourTitle: d.tour.title,
      shortTitle: d.tour.shortTitle,
      wingName: dZone ? `${dZone.sectorShortName} · ${dZone.eraLabel}` : "Time-World Cylinder",
      artworkTitle: stopTitle(stop),
      distanceM,
      waiting: Boolean(d.waitingForPlayer),
      relAngleDeg,
      state: d.state,
      stopNum: d.stopIdx + 1,
      totalStops: d.tour.stops.length,
    };
  }

  getToursDirectoryState(playerPos) {
    const pCyl = worldToCylinder(playerPos);
    return this.docents.map((d) => {
      const dZone = this.worldManager.getZoneAt?.(d.theta, d.z);
      const currStop = d.tour.stops[d.stopIdx];

      const stops = d.tour.stops.map((s, sIdx) => ({
        artworkId: s.artworkId,
        title: stopTitle(s),
        year: s.year || "",
        authenticTell: s.authenticTell,
        nextThreshold: sIdx < d.tour.stops.length - 1 ? s.transition?.label || "" : "",
        isCurrent: sIdx === d.stopIdx,
      }));

      return {
        tourIndex: d.tourIndex,
        id: d.id,
        docentName: d.tour.docentName,
        initials: d.tour.initials,
        title: d.tour.title,
        shortTitle: d.tour.shortTitle,
        eraSpan: d.tour.eraSpan || "",
        routeArc: d.tour.routeArc || "",
        accentHex: d.tour.accentHex,
        state: d.state,
        waitingForPlayer: d.waitingForPlayer,
        stopIdx: d.stopIdx,
        currentWingName: dZone ? `${dZone.sectorName} · ${dZone.eraLabel}` : "Time-World Cylinder",
        currentShortWing: dZone ? `${dZone.sectorShortName} · ${dZone.eraLabel}` : "Gallery",
        currentArtworkTitle: stopTitle(currStop),
        distanceM: Math.round(cylSurfaceDist(pCyl.theta, pCyl.z, d.theta, d.z)),
        isFollowing: d === this.followedDocent,
        stops,
      };
    });
  }

  update(dt, playerPos, enabled, isInspecting = false) {
    this.updateDocents(dt, playerPos, enabled, isInspecting);
    if (this.activeOneShotPerson && this.audio.activeOneShotVoice) {
      if (this.activeOneShotPerson.theta !== undefined && this.activeOneShotPerson.z !== undefined) {
        cylinderToWorld(this.activeOneShotPerson.theta, this.activeOneShotPerson.z, 1.56, _tmpHeadPos);
        this.audio.updateOneShotVoicePosition(_tmpHeadPos.x, _tmpHeadPos.y, _tmpHeadPos.z);
      } else {
        this.audio.updateOneShotVoicePosition(
          this.activeOneShotPerson.pos.x,
          this.activeOneShotPerson.pos.y,
          this.activeOneShotPerson.pos.z
        );
      }
    }
  }

  getDocentsForMap() {
    return this.docents.map((d) => {
      const zone = this.worldManager.getZoneAt?.(d.theta, d.z);
      const sector = zone ? zone.sector : sectorIndexForTheta(d.theta);
      const ring = zone ? zone.ring : ringIndexForZ(d.z);
      const zoneName = zone ? `${zone.sectorShortName} · ${zone.eraLabel}` : "Gallery";

      const stopPoints = d.tour.stops.map((s, sIdx) => {
        const rec = this.worldManager.getArtworkRecord?.(s.artworkId);
        const theta = rec ? rec.viewTheta : d.theta;
        const z = rec ? rec.viewZ : d.z;
        return {
          theta,
          z,
          sector: rec ? rec.sector : sectorIndexForTheta(theta),
          ring: rec ? rec.ring : ringIndexForZ(z),
          isCurrent: sIdx === d.stopIdx,
          thresholdLabel: s.transition?.label || "",
        };
      });

      return {
        tourIndex: d.tourIndex,
        id: d.id,
        name: d.tour.docentName,
        firstName: d.firstName,
        initials: d.tour.initials,
        title: d.tour.title,
        shortTitle: d.tour.shortTitle,
        accentHex: d.tour.accentHex || "#8e7348",
        theta: d.theta,
        z: d.z,
        sector,
        ring,
        zoneName,
        wingName: zoneName,
        state: d.state,
        isFollowing: d === this.followedDocent,
        stopPoints,
      };
    });
  }

  getSummaryState() {
    return {
      followedTourId: this.followedDocent?.id || null,
      docents: this.docents.map((d) => ({
        tourIndex: d.tourIndex,
        id: d.id,
        name: d.tour.docentName,
        title: d.tour.title,
        state: d.state,
        waitingForPlayer: d.waitingForPlayer,
        stopIdx: d.stopIdx,
        beatIdx: d.beatIdx,
        theta: Number(d.theta.toFixed(3)),
        z: Number(d.z.toFixed(2)),
        pos: {
          x: Number(d.pos.x.toFixed(2)),
          y: Number(d.pos.y.toFixed(2)),
          z: Number(d.pos.z.toFixed(2)),
        },
      })),
      insightsCount: this.heardInsights.size,
      insights: Array.from(this.heardInsights.values()),
      subtitleVisible: this.lastSubtitleVisible,
    };
  }
}
