import * as THREE from "three";
import { MUSEUM_CONFIG } from "app/config";
import { easeOutCubic } from "app/utils/math";
import {
  CYLINDER_RADIUS,
  Z_MIN,
  Z_MAX,
  wrapTheta,
  cylinderToWorld,
  worldToCylinder,
  surfaceUp,
  surfaceTangent,
  surfaceQuaternion,
} from "app/world/cylinderMath";

function easeInOutCubic(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

const MAX_PITCH = 1.42;
const FLOAT_TRANSITION_SECONDS = 0.75;
const FLOAT_Z_SPEED = 14.0;
const FLOAT_THETA_SPEED = 1.1;

export class PlayerController {
  constructor(camera, canvas, worldManager, crowdManager, audio) {
    this.camera = camera;
    this.canvas = canvas;
    this.worldManager = worldManager;
    this.crowdManager = crowdManager;
    this.audio = audio;

    this.baseFov = 58;
    this.camera.fov = this.baseFov;
    this.camera.updateProjectionMatrix();

    // Start in Britain & France (Sector 1 = π/3), Ring 6 (1865–1889, z = -18 + 2.5 = -15.5),
    // facing -Z (Forward in Time toward 2026)
    this.theta = Math.PI / 3;
    this.z = -15.5;
    this.localYaw = 0;
    this.localPitch = 0.04;

    // Synced 3D world-space position & velocity for audio, crowd, storyManager, lineageField
    this.position = new THREE.Vector3();
    this.velocity = new THREE.Vector3();
    this.localVel = new THREE.Vector2(0, 0); // (tangentRightSpeed, zSpeed)

    // Smooth Center-Axis Float state (F key / toggleFloat)
    this.floating = false;
    this.floatProgress = 0; // 0 = floor (r = R - eyeH), 1 = central axis (r = 0)
    this.floatVelZ = 0;
    this.floatVelTheta = 0;

    this.stepAccum = 0;
    this.bobPhase = 0;

    this.keys = new Set();
    this.enabled = false;
    this.mapOpen = false;
    this.isPointerLocked = false;
    this.isDragging = false;
    this.dragDist = 0;
    this.lastMouse = { x: 0, y: 0 };

    // Raycast & Local-Gravity Inspect state
    this.raycaster = new THREE.Raycaster();
    this.raycaster.far = 32;
    this.hoveredArtwork = null;
    this.hoveredPerson = null;
    this.hoveredStream = null;
    this.lineageField = null;

    this.inspect = {
      active: false,
      exiting: false,
      progress: 0,
      record: null,
      startPos: new THREE.Vector3(),
      startQuat: new THREE.Quaternion(),
      startFov: this.baseFov,
      savedTheta: this.theta,
      savedZ: this.z,
      savedLocalYaw: this.localYaw,
      savedLocalPitch: this.localPitch,
      savedFloatProgress: 0,
      targetPos: new THREE.Vector3(),
      targetQuat: new THREE.Quaternion(),
      cameraPos: new THREE.Vector3(),
      targetFov: this.baseFov,
    };

    // Callbacks
    this.onHoverChanged = null;
    this.onInspectChanged = null;
    this.onZoomChanged = null;
    this.onPersonInteract = null;
    this.onStreamInteract = null;
    this.onToggleAudioGuide = null;
    this.onFloatChanged = null;

    // Scratch math objects to avoid per-frame allocations
    this._centerNDC = new THREE.Vector2(0, 0);
    this._tmpVecA = new THREE.Vector3();
    this._tmpVecB = new THREE.Vector3();
    this._tmpTangent = new THREE.Vector3();
    this._tmpUp = new THREE.Vector3();
    this._tmpFloorPos = new THREE.Vector3();
    this._lookMat = new THREE.Matrix4();

    this.bindEvents();
    this.applyCameraTransform(0);
  }

  get yaw() {
    return this.localYaw;
  }

  set yaw(value) {
    this.localYaw = value;
  }

  get pitch() {
    return this.localPitch;
  }

  set pitch(value) {
    this.localPitch = value;
  }

  bindEvents() {
    window.addEventListener("keydown", (e) => {
      this.keys.add(e.code);

      if (!this.enabled || this.mapOpen) return;

      if (e.code === "KeyE") {
        e.preventDefault();
        if (this.inspect.active) {
          this.exitInspect();
        } else if (this.hoveredArtwork) {
          this.enterInspect(this.hoveredArtwork);
        } else if (this.hoveredPerson && this.onPersonInteract) {
          this.onPersonInteract(this.hoveredPerson);
        } else if (this.hoveredStream && this.onStreamInteract) {
          this._dropFloatForInteraction();
          this.onStreamInteract(this.hoveredStream);
        }
        return;
      }

      if (e.code === "KeyG" && this.inspect.active && this.inspect.record) {
        e.preventDefault();
        if (this.onToggleAudioGuide) {
          this.onToggleAudioGuide(this.inspect.record);
        }
        return;
      }

      if (this.inspect.active && (e.code === "Space" || e.code === "Backspace")) {
        e.preventDefault();
        this.exitInspect();
        return;
      }

      // Pressing movement keys while inspecting steps smoothly back out
      if (
        this.inspect.active &&
        ["KeyW", "KeyA", "KeyS", "KeyD", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(e.code)
      ) {
        this.exitInspect();
      }
    });

    window.addEventListener("keyup", (e) => {
      this.keys.delete(e.code);
    });

    window.addEventListener("blur", () => {
      this.keys.clear();
      this.isDragging = false;
    });

    document.addEventListener("pointerlockchange", () => {
      this.isPointerLocked = document.pointerLockElement === this.canvas;
    });

    this.canvas.addEventListener("mousedown", (e) => {
      if (!this.enabled || this.mapOpen) return;
      if (e.button !== 0) return;

      this.isDragging = true;
      this.dragDist = 0;
      this.lastMouse.x = e.clientX;
      this.lastMouse.y = e.clientY;
      this.canvas.classList.add("dragging");

      if (!this.isPointerLocked && !this.inspect.active) {
        this.requestPointerLockSafe();
      }
    });

    window.addEventListener("mousemove", (e) => {
      if (!this.enabled || this.mapOpen || this.inspect.active) return;

      if (this.isPointerLocked) {
        this.localYaw -= e.movementX * MUSEUM_CONFIG.MOUSE_SENSITIVITY;
        this.localPitch -= e.movementY * MUSEUM_CONFIG.MOUSE_SENSITIVITY;
        this.localPitch = THREE.MathUtils.clamp(this.localPitch, -MAX_PITCH, MAX_PITCH);
      } else if (this.isDragging) {
        const dx = e.clientX - this.lastMouse.x;
        const dy = e.clientY - this.lastMouse.y;
        this.lastMouse.x = e.clientX;
        this.lastMouse.y = e.clientY;
        this.dragDist += Math.hypot(dx, dy);
        this.localYaw -= dx * MUSEUM_CONFIG.MOUSE_SENSITIVITY * 1.45;
        this.localPitch -= dy * MUSEUM_CONFIG.MOUSE_SENSITIVITY * 1.45;
        this.localPitch = THREE.MathUtils.clamp(this.localPitch, -MAX_PITCH, MAX_PITCH);
      }
    });

    window.addEventListener("mouseup", (e) => {
      if (e.button !== 0) return;
      const wasQuickClick = this.dragDist < 6;
      this.isDragging = false;
      this.canvas.classList.remove("dragging");

      if (!this.enabled || this.mapOpen) return;
      if (
        e.target &&
        e.target.closest &&
        e.target.closest("#inspect-panel, #docent-subtitle-bar, #tour-tracker-pill, #float-mode-badge")
      ) {
        return;
      }

      if (this.inspect.active && wasQuickClick) {
        this.exitInspect();
      } else if (wasQuickClick && this.hoveredArtwork && !this.inspect.exiting) {
        this.enterInspect(this.hoveredArtwork);
      } else if (wasQuickClick && this.hoveredPerson && !this.inspect.exiting && this.onPersonInteract) {
        this.onPersonInteract(this.hoveredPerson);
      } else if (wasQuickClick && this.hoveredStream && !this.inspect.exiting && this.onStreamInteract) {
        this._dropFloatForInteraction();
        this.onStreamInteract(this.hoveredStream);
      }
    });

    window.addEventListener(
      "wheel",
      (e) => {
        if (!this.enabled || !this.inspect.active) return;
        if (e.target && e.target.closest && e.target.closest("#inspect-panel")) return;
        e.preventDefault();
        const delta = Math.sign(e.deltaY) * 4.5;
        this.inspect.targetFov = THREE.MathUtils.clamp(this.inspect.targetFov + delta, 22, this.baseFov);
        if (this.onZoomChanged) {
          this.onZoomChanged(this.baseFov / this.inspect.targetFov);
        }
      },
      { passive: false }
    );
  }

  requestPointerLockSafe() {
    try {
      if (this.canvas.requestPointerLock) {
        const res = this.canvas.requestPointerLock();
        if (res && typeof res.catch === "function") {
          res.catch(() => {});
        }
      }
    } catch (_) {
      // Headless or browser gesture fallback stays enabled via drag-look
    }
  }

  setEnabled(enabled) {
    this.enabled = enabled;
    if (!enabled) {
      this.keys.clear();
      this.isDragging = false;
    }
  }

  setMapOpen(open) {
    this.mapOpen = open;
    if (open) {
      this.keys.clear();
      this.isDragging = false;
    }
  }

  toggleFloat(forceState) {
    const next = typeof forceState === "boolean" ? forceState : !this.floating;
    if (next === this.floating) return this.floating;

    if (next && this.inspect.active) {
      this.audio?.stopInspectGuide?.();
      this.inspect.active = false;
      this.inspect.exiting = false;
      this.inspect.record = null;
      this.camera.fov = this.baseFov;
      this.camera.updateProjectionMatrix();
      this.onInspectChanged?.(false, null);
    }

    this.floating = next;
    this.localVel.set(0, 0);
    this.floatVelZ = 0;
    this.floatVelTheta = 0;

    if (!next) {
      this.z = THREE.MathUtils.clamp(this.z, Z_MIN + 1.4, Z_MAX - 1.4);
      this.worldManager?.resolveCylinderCollision?.(this, MUSEUM_CONFIG.PLAYER_RADIUS);
    }

    this.onFloatChanged?.(this.floating);
    return this.floating;
  }

  _dropFloatForInteraction() {
    if (this.floating || this.floatProgress > 0) {
      const wasFloating = this.floating;
      this.floating = false;
      this.floatProgress = 0;
      this.floatVelZ = 0;
      this.floatVelTheta = 0;
      if (wasFloating) {
        this.onFloatChanged?.(false);
      }
    }
  }

  _worldDirToLocalYawPitch(theta, dirWorld) {
    const right = surfaceTangent(theta, this._tmpTangent);
    const up = surfaceUp(theta, this._tmpUp);
    const localX = dirWorld.dot(right);
    const localY = dirWorld.dot(up);
    const localZ = dirWorld.z;
    const localPitch = THREE.MathUtils.clamp(
      Math.asin(THREE.MathUtils.clamp(localY, -0.98, 0.98)),
      -MAX_PITCH,
      MAX_PITCH
    );
    const localYaw = Math.atan2(-localX, -localZ);
    return { localYaw, localPitch };
  }

  enterInspect(record) {
    if (!record || this.inspect.active) return;

    this.inspect.active = true;
    this.inspect.exiting = false;
    this.inspect.progress = 0;
    this.inspect.record = record;

    // Capture exact current camera pose so swoop works from any angle or from Axis Float
    this.inspect.startPos.copy(this.camera.position);
    this.inspect.startQuat.copy(this.camera.quaternion);
    this.inspect.startFov = this.camera.fov;

    const wasFloating = this.floating || this.floatProgress > 0.05;
    if (wasFloating) {
      // Drop out of Float Mode smoothly and anchor floor exit spot cleanly in front of this artwork
      const notifyFloat = this.floating;
      this.floating = false;
      this.floatProgress = 0;
      this.floatVelZ = 0;
      this.floatVelTheta = 0;
      this.localVel.set(0, 0);

      const standCyl = worldToCylinder(record.inspectCameraPos);
      standCyl.z = THREE.MathUtils.clamp(standCyl.z, Z_MIN + 1.4, Z_MAX - 1.4);
      this.worldManager?.resolveCylinderCollision?.(standCyl, MUSEUM_CONFIG.PLAYER_RADIUS);

      const standEye = cylinderToWorld(
        standCyl.theta,
        standCyl.z,
        MUSEUM_CONFIG.PLAYER_EYE_HEIGHT,
        this._tmpVecA
      );
      const toArt = this._tmpVecB.copy(record.centerWorld).sub(standEye);
      if (toArt.lengthSq() > 1e-6) {
        toArt.normalize();
      } else {
        toArt.set(0, 0, -1);
      }
      const angles = this._worldDirToLocalYawPitch(standCyl.theta, toArt);

      this.theta = wrapTheta(standCyl.theta);
      this.z = standCyl.z;
      this.localYaw = angles.localYaw;
      this.localPitch = angles.localPitch;
      this.worldManager?.updateAroundPlayer?.(this.theta, this.z);

      this.inspect.savedTheta = this.theta;
      this.inspect.savedZ = this.z;
      this.inspect.savedLocalYaw = this.localYaw;
      this.inspect.savedLocalPitch = this.localPitch;
      this.inspect.savedFloatProgress = 0;

      if (notifyFloat) {
        this.onFloatChanged?.(false);
      }
    } else {
      this.inspect.savedTheta = this.theta;
      this.inspect.savedZ = this.z;
      this.inspect.savedLocalYaw = this.localYaw;
      this.inspect.savedLocalPitch = this.localPitch;
      this.inspect.savedFloatProgress = this.floatProgress;
    }

    this.inspect.targetPos.copy(record.inspectCameraPos);
    this.inspect.cameraPos.copy(record.inspectCameraPos);

    const up = record.upWorld
      ? this._tmpUp.copy(record.upWorld)
      : surfaceUp(record.theta ?? this.theta, this._tmpUp);
    this._lookMat.lookAt(this.inspect.targetPos, record.centerWorld, up);
    this.inspect.targetQuat.setFromRotationMatrix(this._lookMat);
    this.inspect.targetFov = this.baseFov;

    if (this.onInspectChanged) {
      this.onInspectChanged(true, record.artwork, record);
    }
    if (this.onZoomChanged) {
      this.onZoomChanged(1.0);
    }
  }

  exitInspect() {
    if (!this.inspect.active) return;
    this.audio?.stopInspectGuide?.();
    this.inspect.active = false;
    this.inspect.exiting = true;
    this.inspect.progress = 0;

    this.inspect.startPos.copy(this.camera.position);
    this.inspect.startQuat.copy(this.camera.quaternion);
    this.inspect.startFov = this.camera.fov;

    this.theta = this.inspect.savedTheta;
    this.z = this.inspect.savedZ;
    this.localYaw = this.inspect.savedLocalYaw;
    this.localPitch = this.inspect.savedLocalPitch;
    this.floatProgress = this.inspect.savedFloatProgress;

    const savedEase = easeInOutCubic(this.floatProgress);
    const savedR = THREE.MathUtils.lerp(CYLINDER_RADIUS - MUSEUM_CONFIG.PLAYER_EYE_HEIGHT, 0, savedEase);
    cylinderToWorld(this.theta, this.z, CYLINDER_RADIUS - savedR, this.inspect.targetPos);
    surfaceQuaternion(this.theta, this.localYaw, this.localPitch, this.inspect.targetQuat);
    this.inspect.targetFov = this.baseFov;

    if (this.onInspectChanged) {
      this.onInspectChanged(false, null);
    }
  }

  teleportToCylinder(theta, z, localYaw = 0, localPitch = 0.02) {
    this.audio?.stopInspectGuide?.();
    const wasFloating = this.floating;
    this.floating = false;
    this.floatProgress = 0;
    this.floatVelZ = 0;
    this.floatVelTheta = 0;

    this.inspect.active = false;
    this.inspect.exiting = false;
    this.inspect.record = null;

    this.theta = wrapTheta(theta);
    this.z = THREE.MathUtils.clamp(z, Z_MIN + 1.4, Z_MAX - 1.4);
    this.localYaw = localYaw;
    this.localPitch = THREE.MathUtils.clamp(localPitch, -MAX_PITCH, MAX_PITCH);
    this.localVel.set(0, 0);
    this.velocity.set(0, 0, 0);

    this.camera.fov = this.baseFov;
    this.camera.updateProjectionMatrix();

    this.worldManager?.updateAroundPlayer?.(this.theta, this.z);
    this.applyCameraTransform(0);

    if (wasFloating) {
      this.onFloatChanged?.(false);
    }
    if (this.onInspectChanged) {
      this.onInspectChanged(false, null);
    }
  }

  teleportTo(xOrTheta, z, yaw = 0, pitch = 0.02) {
    if (xOrTheta && typeof xOrTheta === "object" && "x" in xOrTheta && "y" in xOrTheta && "z" in xOrTheta) {
      const cyl = worldToCylinder(xOrTheta);
      this.teleportToCylinder(cyl.theta, cyl.z, yaw, pitch);
      return;
    }
    this.teleportToCylinder(xOrTheta, z, yaw, pitch);
  }

  getForwardWorld(out = new THREE.Vector3()) {
    return out.set(0, 0, -1).applyQuaternion(this.camera.quaternion).normalize();
  }

  getForwardFlat(out = new THREE.Vector3()) {
    return this.getForwardWorld(out);
  }

  update(dt) {
    const clampedDt = Math.min(dt, 0.05);

    if (this.inspect.active) {
      this.inspect.progress = Math.min(1, this.inspect.progress + clampedDt / 0.46);
      const t = easeOutCubic(this.inspect.progress);

      this.camera.position.lerpVectors(this.inspect.startPos, this.inspect.targetPos, t);
      this.camera.quaternion.copy(this.inspect.startQuat).slerp(this.inspect.targetQuat, t);
      this.position.copy(this.camera.position);

      const nextFov = THREE.MathUtils.lerp(this.camera.fov, this.inspect.targetFov, Math.min(1, clampedDt * 12));
      if (Math.abs(nextFov - this.camera.fov) > 0.01) {
        this.camera.fov = nextFov;
        this.camera.updateProjectionMatrix();
      }
      this.camera.updateMatrixWorld();
      return;
    }

    if (this.inspect.exiting) {
      this.inspect.progress = Math.min(1, this.inspect.progress + clampedDt / 0.36);
      const t = easeOutCubic(this.inspect.progress);

      this.camera.position.lerpVectors(this.inspect.startPos, this.inspect.targetPos, t);
      this.camera.quaternion.copy(this.inspect.startQuat).slerp(this.inspect.targetQuat, t);
      this.position.copy(this.camera.position);
      this.camera.fov = THREE.MathUtils.lerp(this.inspect.startFov, this.baseFov, t);
      this.camera.updateProjectionMatrix();
      this.camera.updateMatrixWorld();

      if (this.inspect.progress >= 1) {
        this.inspect.exiting = false;
        this.inspect.record = null;
        this.applyCameraTransform(0);
      }
      return;
    }

    if (this.enabled && !this.mapOpen) {
      // Smooth cubic float progress transition (~0.75s)
      if (this.floating) {
        this.floatProgress = Math.min(1, this.floatProgress + clampedDt / FLOAT_TRANSITION_SECONDS);
      } else if (this.floatProgress > 0) {
        this.floatProgress = Math.max(0, this.floatProgress - clampedDt / FLOAT_TRANSITION_SECONDS);
      }

      let moveForward = 0;
      let moveRight = 0;
      if (this.keys.has("KeyW") || this.keys.has("ArrowUp")) moveForward += 1;
      if (this.keys.has("KeyS") || this.keys.has("ArrowDown")) moveForward -= 1;
      if (this.keys.has("KeyD") || this.keys.has("ArrowRight")) moveRight += 1;
      if (this.keys.has("KeyA") || this.keys.has("ArrowLeft")) moveRight -= 1;

      const brisk = this.keys.has("ShiftLeft") || this.keys.has("ShiftRight");

      if (this.floating) {
        // Center-Axis Float Mode:
        // W/S glides smoothly along Time axis Z (-Z = forward toward 1945)
        // A/D smoothly orbits/rolls theta around 360° world circumference
        const boost = brisk ? 1.45 : 1.0;
        const targetVz = -moveForward * FLOAT_Z_SPEED * boost;
        const targetVTheta = moveRight * FLOAT_THETA_SPEED * boost;
        const floatDamp = 1 - Math.exp(-8.5 * clampedDt);

        this.floatVelZ = THREE.MathUtils.lerp(this.floatVelZ, targetVz, floatDamp);
        this.floatVelTheta = THREE.MathUtils.lerp(this.floatVelTheta, targetVTheta, floatDamp);

        this.z = THREE.MathUtils.clamp(this.z + this.floatVelZ * clampedDt, Z_MIN + 3, Z_MAX - 3);
        this.theta = wrapTheta(this.theta + this.floatVelTheta * clampedDt);
        this.localVel.set(0, 0);
        this.velocity.set(0, 0, this.floatVelZ);

        this.applyCameraTransform(0);
        this.updateArtworkRaycast();
      } else {
        // Local-Gravity Cylinder Walking in local (right, z) tangent plane
        const maxSpeed = brisk ? MUSEUM_CONFIG.BRISK_SPEED : MUSEUM_CONFIG.WALK_SPEED;

        const fwdRight = -Math.sin(this.localYaw);
        const fwdZ = -Math.cos(this.localYaw);
        const rightRight = Math.cos(this.localYaw);
        const rightZ = -Math.sin(this.localYaw);

        let targetVx = fwdRight * moveForward + rightRight * moveRight;
        let targetVz = fwdZ * moveForward + rightZ * moveRight;
        const mag = Math.hypot(targetVx, targetVz);
        if (mag > 0.0001) {
          targetVx = (targetVx / mag) * maxSpeed;
          targetVz = (targetVz / mag) * maxSpeed;
        }

        const damp = 1 - Math.exp(-MUSEUM_CONFIG.VELOCITY_DAMPING * clampedDt);
        this.localVel.x = THREE.MathUtils.lerp(this.localVel.x, targetVx, damp);
        this.localVel.y = THREE.MathUtils.lerp(this.localVel.y, targetVz, damp);

        this.theta = wrapTheta(this.theta + (this.localVel.x * clampedDt) / CYLINDER_RADIUS);
        this.z += this.localVel.y * clampedDt;

        // Resolve monolithic wall, bench & end-cap collisions on the cylinder surface
        this.worldManager?.resolveCylinderCollision?.(this, MUSEUM_CONFIG.PLAYER_RADIUS);

        // Soft 3D visitor separation projected back onto cylinder (theta, z)
        if (this.floatProgress < 0.25 && this.crowdManager?.getVisitorCollisions) {
          this.resolveVisitorCollisions(this.crowdManager.getVisitorCollisions());
          this.worldManager?.resolveCylinderCollision?.(this, MUSEUM_CONFIG.PLAYER_RADIUS);
        }

        // Sync world-space velocity vector
        const tangent = surfaceTangent(this.theta, this._tmpTangent);
        this.velocity.set(
          tangent.x * this.localVel.x,
          tangent.y * this.localVel.x,
          this.localVel.y
        );

        // Gentle stride bob & footstep audio when on the floor
        const speed = Math.hypot(this.localVel.x, this.localVel.y);
        if (speed > 0.25 && this.floatProgress < 0.05) {
          const strideFreq = brisk ? 1.55 : 1.15;
          this.bobPhase += clampedDt * speed * strideFreq * Math.PI;
          this.stepAccum += speed * clampedDt;
          const stepLength = brisk ? 1.65 : 1.35;
          if (this.stepAccum >= stepLength) {
            this.stepAccum -= stepLength;
            const zone = this.worldManager?.getCurrentZone?.();
            this.audio?.triggerFootstep?.(zone?.floor || "oak");
          }
        }

        this.applyCameraTransform(speed);
        this.updateArtworkRaycast();
      }
    } else {
      this.applyCameraTransform(0);
    }
  }

  applyCameraTransform(speed = 0) {
    const eyeH = MUSEUM_CONFIG.PLAYER_EYE_HEIGHT;
    const ease = easeInOutCubic(this.floatProgress);
    const r = THREE.MathUtils.lerp(CYLINDER_RADIUS - eyeH, 0, ease);
    const heightAboveFloor = CYLINDER_RADIUS - r;

    // Sync exact 3D world-space player position (without bob jitter)
    cylinderToWorld(this.theta, this.z, heightAboveFloor, this.position);

    const bobOffset =
      this.floatProgress < 0.05 && speed > 0.2
        ? Math.sin(this.bobPhase) * 0.009 * Math.min(1, speed / 2.2)
        : 0;
    cylinderToWorld(this.theta, this.z, heightAboveFloor + bobOffset, this.camera.position);

    // Local-gravity orientation quaternion: Rz(theta) * Ry(localYaw) * Rx(localPitch)
    surfaceQuaternion(this.theta, this.localYaw, this.localPitch, this.camera.quaternion);
    this.camera.updateMatrixWorld();
  }

  resolveVisitorCollisions(visitors) {
    if (!visitors || visitors.length === 0) return;
    const minDist = MUSEUM_CONFIG.VISITOR_PLAYER_MIN_DIST;
    const minDistSq = minDist * minDist;

    cylinderToWorld(this.theta, this.z, 0, this._tmpFloorPos);
    const tangent = surfaceTangent(this.theta, this._tmpTangent);

    for (const v of visitors) {
      if (!v?.pos) continue;
      const dx = this._tmpFloorPos.x - v.pos.x;
      const dy = this._tmpFloorPos.y - v.pos.y;
      const dz = this._tmpFloorPos.z - v.pos.z;
      const distSq = dx * dx + dy * dy + dz * dz;
      if (distSq > 0.0001 && distSq < minDistSq) {
        const dist = Math.sqrt(distSq);
        const push = (minDist - dist) * 0.72;
        const px = (dx / dist) * push;
        const py = (dy / dist) * push;
        const pz = (dz / dist) * push;

        // Project 3D separation vector back into local cylinder (arc, z) coordinates
        const pushArc = px * tangent.x + py * tangent.y;
        this.theta = wrapTheta(this.theta + pushArc / CYLINDER_RADIUS);
        this.z += pz;

        cylinderToWorld(this.theta, this.z, 0, this._tmpFloorPos);
        surfaceTangent(this.theta, tangent);
      }
    }
  }

  updateArtworkRaycast() {
    const isFloating = this.floating || this.floatProgress > 0.25;
    const artMaxDist = isFloating ? 24 : 6.2;

    const artMeshes = this.worldManager?.getNearbyArtworkMeshes
      ? this.worldManager.getNearbyArtworkMeshes(this.position, artMaxDist)
      : [];
    const personMeshes =
      !isFloating && this.crowdManager?.getNearbyInteractablePeopleMeshes
        ? this.crowdManager.getNearbyInteractablePeopleMeshes(this.position, 4.8)
        : [];

    this.raycaster.setFromCamera(this._centerNDC, this.camera);

    this.raycaster.far = artMaxDist;
    const artHits = artMeshes.length > 0 ? this.raycaster.intersectObjects(artMeshes, false) : [];
    const artHit = artHits.length > 0 ? artHits[0] : null;

    this.raycaster.far = 4.8;
    const personHits = personMeshes.length > 0 ? this.raycaster.intersectObjects(personMeshes, false) : [];
    const personHit = personHits.length > 0 && personHits[0].distance <= 4.8 ? personHits[0] : null;

    let streamHit = null;
    if (this.lineageField?.getHitMeshes) {
      const streamMeshes = this.lineageField.getHitMeshes(this.floating);
      if (streamMeshes && streamMeshes.length > 0) {
        this.raycaster.far = 32;
        const streamHits = this.raycaster.intersectObjects(streamMeshes, false);
        streamHit = streamHits.length > 0 ? streamHits[0] : null;
      }
    }

    let nextArt = null;
    let nextPerson = null;
    let nextStream = null;

    if (isFloating) {
      // In Float Mode, whichever target is closer along the crosshair wins (so hollow-core ribbons
      // floating in front of distant wall paintings remain effortlessly clickable!)
      if (streamHit && (!artHit || streamHit.distance < artHit.distance)) {
        nextStream = streamHit.object.userData.lineageStream || null;
      } else if (artHit) {
        nextArt = artHit.object.userData.artworkRecord || null;
      }
    } else {
      if (personHit && (!artHit || personHit.distance < artHit.distance)) {
        nextPerson = personHit.object.userData.personRecord || null;
      } else if (artHit) {
        nextArt = artHit.object.userData.artworkRecord || null;
      } else if (streamHit) {
        nextStream = streamHit.object.userData.lineageStream || null;
      }
    }

    if (
      nextArt !== this.hoveredArtwork ||
      nextPerson !== this.hoveredPerson ||
      nextStream !== this.hoveredStream
    ) {
      this.hoveredArtwork = nextArt;
      this.hoveredPerson = nextPerson;
      this.hoveredStream = nextStream;
      if (this.onHoverChanged) {
        this.onHoverChanged(nextArt, nextPerson, nextStream);
      }
    }
  }
}
