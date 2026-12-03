import * as THREE from "three";
import { MUSEUM_CONFIG } from "app/config";
import { mulberry32 } from "app/utils/prng";
import {
  CYLINDER_RADIUS,
  NUM_RINGS,
  NUM_SECTORS,
  RING_Z,
  SECTOR_THETA,
  Z_MAX,
  Z_MIN,
  cylinderToWorld,
  shortestDeltaTheta,
  surfaceQuaternion,
  worldToCylinder,
  wrapTheta,
} from "app/world/cylinderMath";
import { VisitorFigure } from "app/crowd/visitorFigure";

const TARGET_VISITOR_COUNT = 40;
const _tmpQuat = new THREE.Quaternion();
const _tmpVec = new THREE.Vector3();

function cylSurfaceDist(thetaA, zA, thetaB, zB) {
  const dArc = shortestDeltaTheta(thetaA, thetaB) * CYLINDER_RADIUS;
  const dZ = zB - zA;
  return Math.hypot(dArc, dZ);
}

export class CrowdManager {
  constructor(scene, worldManager, materials) {
    this.scene = scene;
    this.worldManager = worldManager;
    this.materials = materials;
    this.visitors = [];
    this.extraInteractableMeshes = [];
    this.extraPeople = [];
    this.rng = mulberry32(84211);
    this.politeBlockedMap = new Map(); // visitorId -> accumulated block seconds
    this.nextId = 1;
    this._initialized = false;

    this.initCrowd();
  }

  initCrowd() {
    if (this._initialized) return;
    this._initialized = true;

    for (let i = 0; i < TARGET_VISITOR_COUNT; i++) {
      const sectorIdx = i % NUM_SECTORS;
      const ringIdx = Math.floor(i / NUM_SECTORS) % NUM_RINGS;
      const visitor = this.spawnVisitorInBay(sectorIdx, ringIdx);
      if (visitor) {
        this.visitors.push(visitor);
        this.scene.add(visitor.figure.root);
      }
    }
  }

  registerExtraInteractableMesh(mesh) {
    if (mesh && !this.extraInteractableMeshes.includes(mesh)) {
      this.extraInteractableMeshes.push(mesh);
      const person = mesh.userData?.personRecord;
      if (person && !this.extraPeople.includes(person)) {
        this.extraPeople.push(person);
      }
    }
  }

  _syncVisitorTransform(v) {
    cylinderToWorld(v.theta, v.z, 0, v.pos);
    v.figure.root.position.copy(v.pos);
    surfaceQuaternion(v.theta, v.figure.currentYaw, 0, _tmpQuat);
    v.figure.root.quaternion.copy(_tmpQuat);
  }

  _separateFromExtras(v, minRadius = 1.05) {
    for (const extra of this.extraPeople) {
      if (extra.theta === undefined || extra.z === undefined) continue;
      const dArc = shortestDeltaTheta(extra.theta, v.theta) * CYLINDER_RADIUS;
      const dZ = v.z - extra.z;
      const d = Math.hypot(dArc, dZ);
      if (d < minRadius) {
        if (d > 0.001) {
          v.theta = wrapTheta(extra.theta + ((dArc / d) * minRadius) / CYLINDER_RADIUS);
          v.z = THREE.MathUtils.clamp(extra.z + (dZ / d) * minRadius, Z_MIN + 1.5, Z_MAX - 1.5);
        } else {
          v.theta = wrapTheta(v.theta + minRadius / CYLINDER_RADIUS);
        }
        this.worldManager.resolveCylinderCollision?.(v, 0.34);
      }
    }
  }

  separateVisitorsFromExtras() {
    for (const v of this.visitors) {
      if (v.state === "SITTING") continue;
      this._separateFromExtras(v, 1.05);
      this._syncVisitorTransform(v);
    }
  }

  /**
   * Returns nearby interactable visitor & docent hit meshes in 3D world space.
   * Supports both (worldPos: THREE.Vector3, maxDist) and legacy (x, z, maxDist).
   */
  getNearbyInteractablePeopleMeshes(worldPosOrX, zOrMaxDist = 5.2, maybeMaxDist = 5.2) {
    let isVec3 = false;
    let px = 0;
    let py = 0;
    let pz = 0;
    let maxDist = 5.2;

    if (worldPosOrX && typeof worldPosOrX === "object") {
      isVec3 = true;
      px = worldPosOrX.x;
      py = worldPosOrX.y;
      pz = worldPosOrX.z;
      maxDist = typeof zOrMaxDist === "number" ? zOrMaxDist : 5.2;
    } else {
      px = worldPosOrX || 0;
      pz = typeof zOrMaxDist === "number" ? zOrMaxDist : 0;
      maxDist = typeof maybeMaxDist === "number" ? maybeMaxDist : 5.2;
    }

    const maxDistSq = (maxDist + 0.9) * (maxDist + 0.9);
    const meshes = [];

    const inRange = (pos) => {
      if (!pos) return false;
      const dx = pos.x - px;
      const dz = pos.z - pz;
      if (isVec3) {
        const dy = pos.y - py;
        return dx * dx + dy * dy + dz * dz <= maxDistSq;
      }
      return dx * dx + dz * dz <= maxDistSq;
    };

    for (const v of this.visitors) {
      if (!v.figure.root.visible || !v.figure.hitMesh) continue;
      if (inRange(v.pos)) {
        meshes.push(v.figure.hitMesh);
      }
    }

    for (const m of this.extraInteractableMeshes) {
      if (!m.parent || !m.parent.visible) continue;
      const person = m.userData?.personRecord;
      if (person?.pos) {
        if (inRange(person.pos)) {
          meshes.push(m);
        }
      } else {
        meshes.push(m);
      }
    }
    return meshes;
  }

  // No-op / lightweight hook since all cylinder visitors live continuously around the tube
  syncWithPlayer() {
    if (!this._initialized) this.initCrowd();
  }

  syncWithPlayerCell() {
    if (!this._initialized) this.initCrowd();
  }

  _computeViewingSpotForArtwork(rec) {
    const lateralMax = Math.max(0.45, Math.min(1.25, (rec.outerW || 1.4) * 0.45));
    const lateralArc = (this.rng() - 0.5) * 2 * lateralMax;
    const distFromWall = 1.75 + (this.rng() - 0.35) * 0.55;
    const faceSign = rec.faceSign || 1;

    const pt = {
      theta: wrapTheta(rec.theta + lateralArc / CYLINDER_RADIUS),
      z: THREE.MathUtils.clamp(rec.z + faceSign * distFromWall, Z_MIN + 1.8, Z_MAX - 1.8),
    };
    this.worldManager.resolveCylinderCollision?.(pt, 0.36);

    const lookArcX = shortestDeltaTheta(pt.theta, rec.theta) * CYLINDER_RADIUS;
    const lookDz = rec.z - pt.z;
    const lookYaw = Math.atan2(lookArcX, lookDz);

    return {
      theta: pt.theta,
      z: pt.z,
      lookYaw,
      artwork: rec,
    };
  }

  pickArtworkTarget(originTheta = null, originZ = null, preferredSector = null) {
    const all = this.worldManager.allArtworks || [];
    if (all.length === 0) return null;

    let pool = all;
    if (preferredSector !== null) {
      const sectorWorks = all.filter((r) => r.sector === preferredSector);
      if (sectorWorks.length > 0) pool = sectorWorks;
    } else if (originTheta !== null && originZ !== null && this.rng() < 0.72) {
      // Prefer nearby artworks (~26m surface radius) for organic strolling
      const nearby = all.filter((r) => cylSurfaceDist(originTheta, originZ, r.theta, r.z) < 26.0);
      if (nearby.length > 1) pool = nearby;
    }

    let totalWeight = 0;
    const weights = pool.map((art) => {
      const w = art.isFlagship ? 2.4 : 1.0;
      totalWeight += w;
      return w;
    });

    let roll = this.rng() * totalWeight;
    let chosen = pool[0];
    for (let i = 0; i < pool.length; i++) {
      roll -= weights[i];
      if (roll <= 0) {
        chosen = pool[i];
        break;
      }
    }

    return this._computeViewingSpotForArtwork(chosen);
  }

  pickFreeBenchNear(originTheta, originZ) {
    const benches = this.worldManager.benches || [];
    if (benches.length === 0) return null;
    const free = benches.filter(
      (b) => !b.occupiedBy && cylSurfaceDist(originTheta, originZ, b.theta, b.z) < 24.0
    );
    if (free.length === 0) return null;
    return free[Math.floor(this.rng() * free.length)];
  }

  spawnVisitorInBay(sectorIdx, ringIdx) {
    const figure = new VisitorFigure(this.rng, this.materials.contactShadowMat);
    const baseTheta = SECTOR_THETA[sectorIdx % NUM_SECTORS];
    const baseZ = RING_Z[ringIdx % NUM_RINGS];

    const visitor = {
      id: this.nextId++,
      role: "visitor",
      figure,
      group: figure.root,
      theta: wrapTheta(baseTheta + (this.rng() - 0.5) * 0.65),
      z: THREE.MathUtils.clamp(baseZ + (this.rng() - 0.5) * 10.0, Z_MIN + 2.2, Z_MAX - 2.2),
      localYaw: this.rng() * Math.PI * 2,
      pos: new THREE.Vector3(),
      speed: 0.92 + this.rng() * 0.42,
      state: "ADMIRING", // WALKING | ADMIRING | SITTING
      timer: 2.5 + this.rng() * 8.0,
      targetTheta: baseTheta,
      targetZ: baseZ,
      targetArtwork: null,
      admireLookYaw: 0,
      nextStateAfterWalk: "ADMIRING",
      seatSlot: null,
      avoidSign: this.rng() > 0.5 ? 1 : -1,
      stuckCheckTheta: 0,
      stuckCheckZ: 0,
      stuckTimer: 0,
      stuckStrikes: 0,
    };
    figure.hitMesh.userData.personRecord = visitor;

    const startRoll = this.rng();
    let placed = false;

    if (startRoll < 0.54) {
      const artTarget = this.pickArtworkTarget(null, null, sectorIdx);
      if (artTarget) {
        visitor.theta = artTarget.theta;
        visitor.z = artTarget.z;
        visitor.localYaw = artTarget.lookYaw;
        visitor.admireLookYaw = artTarget.lookYaw;
        visitor.targetArtwork = artTarget.artwork;
        visitor.state = "ADMIRING";
        visitor.timer = 3 + this.rng() * 9;
        placed = true;
      }
    } else if (startRoll < 0.68) {
      const freeSeat = this.pickFreeBenchNear(baseTheta, baseZ);
      if (freeSeat) {
        freeSeat.occupiedBy = visitor;
        visitor.seatSlot = freeSeat;
        visitor.theta = freeSeat.theta;
        visitor.z = freeSeat.z;
        const sitYaw = this.rng() > 0.5 ? freeSeat.localYaw || 0 : Math.PI;
        visitor.localYaw = sitYaw;
        visitor.admireLookYaw = sitYaw;
        visitor.state = "SITTING";
        visitor.timer = 6 + this.rng() * 12;
        placed = true;
      }
    }

    if (!placed) {
      this.worldManager.resolveCylinderCollision?.(visitor, 0.36);
      this.assignNextDestination(visitor);
    }

    if (visitor.state !== "SITTING") {
      this.worldManager.resolveCylinderCollision?.(visitor, 0.36);
      this._separateFromExtras(visitor, 1.05);
    }

    visitor.stuckCheckTheta = visitor.theta;
    visitor.stuckCheckZ = visitor.z;
    figure.currentYaw = visitor.localYaw;
    this._syncVisitorTransform(visitor);
    return visitor;
  }

  assignNextDestination(visitor) {
    if (visitor.seatSlot) {
      visitor.seatSlot.occupiedBy = null;
      visitor.seatSlot = null;
    }

    // 12% sit on a nearby open bench
    if (this.rng() < 0.12) {
      const freeSeat = this.pickFreeBenchNear(visitor.theta, visitor.z);
      if (freeSeat) {
        freeSeat.occupiedBy = visitor;
        visitor.seatSlot = freeSeat;
        visitor.targetTheta = freeSeat.theta;
        visitor.targetZ = freeSeat.z;
        visitor.targetArtwork = null;
        visitor.admireLookYaw = this.rng() > 0.5 ? freeSeat.localYaw || 0 : Math.PI;
        visitor.state = "WALKING";
        visitor.nextStateAfterWalk = "SITTING";
        visitor.stuckTimer = 0;
        visitor.stuckStrikes = 0;
        visitor.stuckCheckTheta = visitor.theta;
        visitor.stuckCheckZ = visitor.z;
        return;
      }
    }

    const artTarget = this.pickArtworkTarget(visitor.theta, visitor.z, null);
    if (artTarget) {
      visitor.targetTheta = artTarget.theta;
      visitor.targetZ = artTarget.z;
      visitor.targetArtwork = artTarget.artwork;
      visitor.admireLookYaw = artTarget.lookYaw;
      visitor.state = "WALKING";
      visitor.nextStateAfterWalk = "ADMIRING";
      visitor.stuckTimer = 0;
      visitor.stuckStrikes = 0;
      visitor.stuckCheckTheta = visitor.theta;
      visitor.stuckCheckZ = visitor.z;
    } else {
      visitor.state = "ADMIRING";
      visitor.timer = 4.0;
    }
  }

  update(dt, playerPos, playerForward, inspectState) {
    const clampedDt = Math.min(dt, 0.05);
    const pCyl = worldToCylinder(playerPos);
    const playerNearFloor = pCyl.heightAboveFloor < 3.4;

    const minSep = MUSEUM_CONFIG.VISITOR_SEPARATION_DIST;
    const playerMinDist = MUSEUM_CONFIG.VISITOR_PLAYER_MIN_DIST;

    let nearbyCount = 0;

    for (let i = 0; i < this.visitors.length; i++) {
      const v = this.visitors[i];
      const distToPlayer3D = v.pos.distanceTo(playerPos);
      if (distToPlayer3D < 18.0) nearbyCount += 1;

      // Clear any visitor standing directly inside Inspect Mode camera close-up zone
      if (inspectState?.active && inspectState.cameraPos) {
        const camDist = v.pos.distanceTo(inspectState.cameraPos);
        v.figure.root.visible = camDist > 1.3;
      } else {
        v.figure.root.visible = true;
      }

      if (v.state === "WALKING") {
        const dArcX = shortestDeltaTheta(v.theta, v.targetTheta) * CYLINDER_RADIUS;
        const dZ = v.targetZ - v.z;
        const dist = Math.hypot(dArcX, dZ);
        const arriveDist = v.nextStateAfterWalk === "SITTING" ? 0.92 : 0.34;

        if (dist < arriveDist) {
          v.stuckStrikes = 0;
          v.stuckTimer = 0;
          v.stuckCheckTheta = v.theta;
          v.stuckCheckZ = v.z;
          v.state = v.nextStateAfterWalk || "ADMIRING";
          if (v.state === "SITTING" && v.seatSlot) {
            v.theta = v.seatSlot.theta;
            v.z = v.seatSlot.z;
          }
          v.timer = v.state === "SITTING" ? 8 + this.rng() * 14 : 5 + this.rng() * 10;
          v.localYaw = v.admireLookYaw;
          v.figure.updatePose(clampedDt, v.state, 0, v.admireLookYaw);
        } else {
          const dirX = dArcX / dist;
          const dirZ = dZ / dist;

          let steerX = dirX * v.speed;
          let steerZ = dirZ * v.speed;

          // Soft separation from nearby visitors in cylinder tangent space
          for (let j = 0; j < this.visitors.length; j++) {
            if (i === j) continue;
            const other = this.visitors[j];
            const ox = shortestDeltaTheta(other.theta, v.theta) * CYLINDER_RADIUS;
            const oz = v.z - other.z;
            const dSq = ox * ox + oz * oz;
            if (dSq > 0.0001 && dSq < minSep * minSep) {
              const d = Math.sqrt(dSq);
              const push = ((minSep - d) / minSep) * 1.45;
              steerX += (ox / d) * push;
              steerZ += (oz / d) * push;
            }
          }

          // Soft separation from Docents
          for (const extra of this.extraPeople) {
            if (extra.theta === undefined || extra.z === undefined) continue;
            const ox = shortestDeltaTheta(extra.theta, v.theta) * CYLINDER_RADIUS;
            const oz = v.z - extra.z;
            const docentSep = minSep + 0.2;
            const dSq = ox * ox + oz * oz;
            if (dSq > 0.0001 && dSq < docentSep * docentSep) {
              const d = Math.sqrt(dSq);
              const push = ((docentSep - d) / docentSep) * 1.65;
              steerX += (ox / d) * push;
              steerZ += (oz / d) * push;
            }
          }

          // Soft separation from player when walking on floor
          if (playerNearFloor && distToPlayer3D > 0.01 && distToPlayer3D < playerMinDist + 0.45) {
            const px = shortestDeltaTheta(pCyl.theta, v.theta) * CYLINDER_RADIUS;
            const pz = v.z - pCyl.z;
            const pDist = Math.hypot(px, pz) || 0.01;
            const push = ((playerMinDist + 0.45 - pDist) / playerMinDist) * 1.75;
            steerX += (px / pDist) * push;
            steerZ += (pz / pDist) * push;
          }

          const stepLen = Math.hypot(steerX, steerZ);
          if (stepLen > v.speed * 1.15) {
            steerX = (steerX / stepLen) * v.speed * 1.15;
            steerZ = (steerZ / stepLen) * v.speed * 1.15;
          }

          const rawTheta = wrapTheta(v.theta + (steerX * clampedDt) / CYLINDER_RADIUS);
          const rawZ = THREE.MathUtils.clamp(v.z + steerZ * clampedDt, Z_MIN + 1.4, Z_MAX - 1.4);
          v.theta = rawTheta;
          v.z = rawZ;

          this.worldManager.resolveCylinderCollision?.(v, 0.34);

          // Tangential slide around monoliths or benches when blocked
          const blockedDelta = cylSurfaceDist(rawTheta, rawZ, v.theta, v.z);
          if (blockedDelta > 0.002) {
            v.theta = wrapTheta(v.theta + (-dirZ * v.avoidSign * v.speed * 0.85 * clampedDt) / CYLINDER_RADIUS);
            v.z = THREE.MathUtils.clamp(
              v.z + dirX * v.avoidSign * v.speed * 0.85 * clampedDt,
              Z_MIN + 1.4,
              Z_MAX - 1.4
            );
            this.worldManager.resolveCylinderCollision?.(v, 0.34);
          }

          v.localYaw = Math.atan2(steerX, steerZ);
          v.figure.updatePose(clampedDt, "WALKING", Math.min(stepLen, v.speed * 1.15), v.localYaw);

          // Stuck watchdog
          v.stuckTimer += clampedDt;
          if (v.stuckTimer >= 0.9) {
            const moved = cylSurfaceDist(v.stuckCheckTheta, v.stuckCheckZ, v.theta, v.z);
            v.stuckCheckTheta = v.theta;
            v.stuckCheckZ = v.z;
            v.stuckTimer = 0;

            if (moved < 0.25) {
              v.stuckStrikes += 1;
              v.avoidSign *= -1;
              if (v.stuckStrikes >= 2) {
                if (v.seatSlot) {
                  v.seatSlot.occupiedBy = null;
                  v.seatSlot = null;
                }
                v.stuckStrikes = 0;
                if (this.rng() < 0.45) {
                  v.state = "ADMIRING";
                  v.timer = 2.5 + this.rng() * 3.5;
                  v.admireLookYaw = v.localYaw;
                } else {
                  this.assignNextDestination(v);
                }
              }
            } else {
              v.stuckStrikes = 0;
            }
          }
        }
      } else {
        // ADMIRING or SITTING
        v.timer -= clampedDt;

        if (v.state === "ADMIRING") {
          for (let j = 0; j < this.visitors.length; j++) {
            if (i === j) continue;
            const other = this.visitors[j];
            if (other.state === "SITTING") continue;
            const ox = shortestDeltaTheta(other.theta, v.theta) * CYLINDER_RADIUS;
            const oz = v.z - other.z;
            const dSq = ox * ox + oz * oz;
            if (dSq > 0.0001 && dSq < minSep * minSep) {
              const d = Math.sqrt(dSq);
              const nudge = (minSep - d) * 1.4 * clampedDt;
              v.theta = wrapTheta(v.theta + ((ox / d) * nudge) / CYLINDER_RADIUS);
              v.z = THREE.MathUtils.clamp(v.z + (oz / d) * nudge, Z_MIN + 1.4, Z_MAX - 1.4);
            }
          }

          for (const extra of this.extraPeople) {
            if (extra.theta === undefined || extra.z === undefined) continue;
            const ox = shortestDeltaTheta(extra.theta, v.theta) * CYLINDER_RADIUS;
            const oz = v.z - extra.z;
            const docentSep = minSep + 0.2;
            const dSq = ox * ox + oz * oz;
            if (dSq > 0.0001 && dSq < docentSep * docentSep) {
              const d = Math.sqrt(dSq);
              const nudge = (docentSep - d) * 2.0 * clampedDt;
              v.theta = wrapTheta(v.theta + ((ox / d) * nudge) / CYLINDER_RADIUS);
              v.z = THREE.MathUtils.clamp(v.z + (oz / d) * nudge, Z_MIN + 1.4, Z_MAX - 1.4);
            }
          }

          if (playerNearFloor && distToPlayer3D > 0.01 && distToPlayer3D < playerMinDist) {
            const px = shortestDeltaTheta(pCyl.theta, v.theta) * CYLINDER_RADIUS;
            const pz = v.z - pCyl.z;
            const pDist = Math.hypot(px, pz) || 0.01;
            const push = (playerMinDist - pDist) * 0.55;
            v.theta = wrapTheta(v.theta + ((px / pDist) * push) / CYLINDER_RADIUS);
            v.z = THREE.MathUtils.clamp(v.z + (pz / pDist) * push, Z_MIN + 1.4, Z_MAX - 1.4);
          }

          this.worldManager.resolveCylinderCollision?.(v, 0.34);

          // Polite museum etiquette: if player stands close (<2.6m) looking directly past visitor for >2s, drift away
          if (playerNearFloor && distToPlayer3D < 2.6 && !inspectState?.active && playerForward) {
            _tmpVec.subVectors(v.pos, playerPos).normalize();
            const dot = _tmpVec.dot(playerForward);
            if (dot > 0.88) {
              const acc = (this.politeBlockedMap.get(v.id) || 0) + clampedDt;
              this.politeBlockedMap.set(v.id, acc);
              if (acc > MUSEUM_CONFIG.POLITE_STEP_ASIDE_DELAY) {
                this.politeBlockedMap.delete(v.id);
                v.timer = 0;
              }
            } else {
              this.politeBlockedMap.delete(v.id);
            }
          } else {
            this.politeBlockedMap.delete(v.id);
          }
        }

        if (v.timer <= 0) {
          this.assignNextDestination(v);
        } else {
          v.figure.updatePose(clampedDt, v.state, 0, v.admireLookYaw);
        }
      }

      this._syncVisitorTransform(v);
    }

    return nearbyCount;
  }

  getVisitorCollisions() {
    return this.extraPeople.length > 0 ? [...this.visitors, ...this.extraPeople] : this.visitors;
  }
}
