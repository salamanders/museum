import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { MUSEUM_CONFIG } from "app/config";
import { ArtworkService } from "app/data/artworkService";
import { createMuseumMaterials } from "app/world/proceduralTextures";
import {
  CYLINDER_RADIUS,
  Z_MAX,
  Z_MIN,
  shortestDeltaTheta,
  wrapTheta,
} from "app/world/cylinderMath";
import { CylinderWorld } from "app/world/cylinderWorld";
import { LineageField } from "app/world/lineageField";
import { CrowdManager } from "app/crowd/crowdManager";
import { PlayerController } from "app/player/playerController";
import { MuseumAudio } from "app/audio/museumAudio";
import { HudController } from "app/ui/hudController";
import { MapOverlay } from "app/ui/mapOverlay";
import { StoryManager } from "app/story/storyManager";
import { installMuseumDebug } from "app/debug";

const SPAWN_THETA = Math.PI / 3; // Sector 1: Britain & France
const SPAWN_Z = -15.5; // Ring 6: 1865–1889 (Paris Crossroads)

function bootstrap() {
  const canvas = document.getElementById("museum-canvas");

  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    powerPreference: "high-performance",
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.06;

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0xefece4);
  scene.fog = new THREE.FogExp2(0xefece4, 0.0024);

  // Soft sunlit skylight environment reflections across all 360° facets
  const pmremGenerator = new THREE.PMREMGenerator(renderer);
  const envTex = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environment = envTex;
  scene.environmentIntensity = 0.58;
  pmremGenerator.dispose();

  // Balanced sunlit cylinder daylight (even illumination for floor AND upside-down ceiling continents)
  const hemiLight = new THREE.HemisphereLight(0xfffdf8, 0xf2ebe0, 1.15);
  scene.add(hemiLight);

  // Twin gentle antipodal DirectionalLights streaming from +Z (45,000 BCE) & -Z (2026) oculus ends
  const dirLightPast = new THREE.DirectionalLight(0xfff7e8, 0.52);
  dirLightPast.position.set(10, 12, 95);
  scene.add(dirLightPast);

  const dirLightFuture = new THREE.DirectionalLight(0xf3f7ff, 0.48);
  dirLightFuture.position.set(-10, -12, -95);
  scene.add(dirLightFuture);

  const camera = new THREE.PerspectiveCamera(58, window.innerWidth / window.innerHeight, 0.08, 260);

  // Core Subsystems
  const maxAniso = renderer.capabilities.getMaxAnisotropy();
  const materials = createMuseumMaterials(maxAniso);
  const artworkService = new ArtworkService(maxAniso);
  const worldManager = new CylinderWorld(scene, materials, artworkService);
  const lineageField = new LineageField(scene, worldManager);
  const crowdManager = new CrowdManager(scene, worldManager, materials);
  const audio = new MuseumAudio();
  const hud = new HudController();
  audio.onSpeakingStateChanged = (docentSpeaking, guideSpeaking) => {
    hud.setDocentSpeaking(docentSpeaking);
    hud.setGuideSpeaking(guideSpeaking);
  };
  hud.setVoiceEnabled(audio.voiceEnabled);

  const player = new PlayerController(camera, canvas, worldManager, crowdManager, audio);
  player.lineageField = lineageField;

  const computeStandingPoseForRecord = (rec) => {
    const stand = {
      theta: wrapTheta(rec.viewTheta ?? rec.theta),
      z: THREE.MathUtils.clamp(
        rec.viewZ ?? (rec.z + (rec.faceSign || 1) * 2.2),
        Z_MIN + 1.8,
        Z_MAX - 1.8
      ),
    };
    worldManager.resolveCylinderCollision(stand, MUSEUM_CONFIG.PLAYER_RADIUS + 0.1);

    const dArc = shortestDeltaTheta(stand.theta, rec.theta) * CYLINDER_RADIUS;
    const dZ = rec.z - stand.z;
    const horizDist = Math.max(0.4, Math.hypot(dArc, dZ));
    const localYaw = Math.atan2(-dArc, -dZ);
    const artH = rec.centerY ?? MUSEUM_CONFIG.EYE_CENTER_Y;
    const localPitch = THREE.MathUtils.clamp(
      Math.atan2(artH - MUSEUM_CONFIG.PLAYER_EYE_HEIGHT, horizDist),
      -0.7,
      0.7
    );
    return { theta: stand.theta, z: stand.z, localYaw, localPitch };
  };

  const returnToAtrium = () => {
    player.teleportToCylinder(SPAWN_THETA, SPAWN_Z, 0, 0.04);
    hud.setFloatMode(false);
    hud.showToast("1865–1889 · Britain & France (Paris Crossroads)");
  };

  let storyManager = null;

  const releasePointerLockIfNeeded = () => {
    try {
      if (document.pointerLockElement) {
        document.exitPointerLock();
      }
    } catch (_) {}
  };

  const closeTours = () => {
    hud.closeTours();
    player.setMapOpen(false);
  };

  const visitArtworkById = (artworkId) => {
    const rec = worldManager.getArtworkRecord(artworkId);
    if (!rec) return false;
    if (hud.toursOpen) closeTours();
    if (mapOverlay.isOpen) mapOverlay.close();
    if (player.inspect.active) player.exitInspect();

    const pose = computeStandingPoseForRecord(rec);
    player.teleportToCylinder(pose.theta, pose.z, pose.localYaw, pose.localPitch);
    hud.setFloatMode(false);

    const zone = worldManager.getZoneAt(pose.theta, pose.z);
    const zoneLabel = zone ? `${zone.sectorName} · ${zone.eraLabel}` : "Time-World Cylinder";
    hud.showToast(`${zoneLabel} · ${rec.artwork.title}`, 2800);
    return true;
  };

  const mapOverlay = new MapOverlay(
    worldManager,
    player,
    returnToAtrium,
    (isOpen) => {
      if (isOpen) releasePointerLockIfNeeded();
      hud.setMapVisibleState(isOpen);
    },
    () => openTours(),
    (tourIndex) => meetDocent(tourIndex)
  );

  // Sync initial player bay & stream companion artworks around spawn
  worldManager.updateAroundPlayer(player.theta, player.z);

  storyManager = new StoryManager(scene, worldManager, crowdManager, materials, audio, hud);
  mapOverlay.setStoryManager(storyManager);

  const meetDocent = (tourIndex = 0) => {
    audio.init();
    if (hud.toursOpen) closeTours();
    if (mapOverlay.isOpen) mapOverlay.close();
    if (player.inspect.active) player.exitInspect();

    const d = storyManager.followDocent(tourIndex);
    if (!d) return null;

    // VisitorFigure faces local +Z at yaw=0 -> tangent facing vector is (sin(yaw), cos(yaw))
    const speakerYaw = d.state === "LECTURING" ? d.lecturingYaw : d.localYaw;
    const standDist = 2.35;
    const pt = {
      theta: wrapTheta(d.theta + (Math.sin(speakerYaw) * standDist) / CYLINDER_RADIUS),
      z: THREE.MathUtils.clamp(d.z + Math.cos(speakerYaw) * standDist, Z_MIN + 1.8, Z_MAX - 1.8),
    };
    worldManager.resolveCylinderCollision(pt, MUSEUM_CONFIG.PLAYER_RADIUS + 0.12);

    const toDocentArcX = shortestDeltaTheta(pt.theta, d.theta) * CYLINDER_RADIUS;
    const toDocentZ = d.z - pt.z;
    const horizDist = Math.max(0.4, Math.hypot(toDocentArcX, toDocentZ));
    const localYaw = Math.atan2(-toDocentArcX, -toDocentZ);
    const localPitch = THREE.MathUtils.clamp(
      Math.atan2(1.54 - MUSEUM_CONFIG.PLAYER_EYE_HEIGHT, horizDist),
      -0.6,
      0.6
    );

    player.teleportToCylinder(pt.theta, pt.z, localYaw, localPitch);
    hud.setFloatMode(false);

    storyManager.update(0.05, player.position, true, false);
    hud.updateTourTracker(
      storyManager.getTrackerState(player.theta, player.z, player.localYaw, player.position)
    );
    hud.showToast(`Following ${d.tour.docentName} · "${d.tour.shortTitle}"`, 2800);
    return storyManager.getSummaryState();
  };

  const leaveActiveTour = () => {
    storyManager.leaveTour();
    if (hud.toursOpen) closeTours();
    hud.updateTourTracker(
      storyManager.getTrackerState(player.theta, player.z, player.localYaw, player.position)
    );
    hud.showToast("Free gallery walk — press [T] anytime to meet a Docent", 2400);
  };

  const openTours = () => {
    if (player.inspect.active) player.exitInspect();
    if (mapOverlay.isOpen) mapOverlay.close();
    releasePointerLockIfNeeded();
    player.setMapOpen(true);
    hud.openTours(
      storyManager.getToursDirectoryState(player.position),
      (idx) => meetDocent(idx),
      () => leaveActiveTour()
    );
  };

  const toggleTours = () => {
    if (hud.toursOpen) closeTours();
    else openTours();
  };

  const toggleFloatMode = (forceState) => {
    if (player.inspect.active) player.exitInspect();
    const isFloating = player.toggleFloat(forceState);
    hud.setFloatMode(isFloating);
    hud.showToast(
      isFloating
        ? "Axis Float · W/S Time · A/D Orbit · Aim at glowing threads"
        : "Surface Gravity · Floor Restored",
      2400
    );
    return isFloating;
  };

  const cycleLineageMode = () => {
    const res = lineageField.cycleMode();
    hud.updateLineageLegend(lineageField.getHudState());
    hud.showToast(res.label, 2400);
    return res;
  };

  hud.closeToursBtn?.addEventListener("click", closeTours);
  hud.openMapFromToursBtn?.addEventListener("click", () => {
    closeTours();
    mapOverlay.open();
  });
  hud.tourTrackerBtn?.addEventListener("click", (e) => {
    e.stopPropagation();
    if (!hud.entryOverlay.classList.contains("hidden")) return;
    toggleTours();
  });
  hud.docentLeaveBtn?.addEventListener("click", (e) => {
    e.stopPropagation();
    leaveActiveTour();
  });

  // Wire callbacks
  worldManager.onZoneChanged = (zone) => {
    const label = zone.eraLabel ? `${zone.sectorName} · ${zone.eraLabel}` : zone.name;
    hud.showToast(label, 2600);
  };

  player.onFloatChanged = (active) => {
    hud.setFloatMode(active);
  };

  player.onHoverChanged = (artworkRec, personRec, streamInfo) => {
    hud.setHoveredTarget(artworkRec, personRec, streamInfo);
  };

  player.onStreamInteract = (streamInfo) => {
    if (streamInfo?.targetId) {
      visitArtworkById(streamInfo.targetId);
    }
  };

  player.onInspectChanged = (active, artwork, record) => {
    if (active) releasePointerLockIfNeeded();
    const tourInfo = active && artwork ? storyManager.getArtworkTourInfo(artwork.id) : null;
    hud.setInspectState(
      active,
      artwork,
      tourInfo,
      record?.displayScale ?? 1,
      (targetId) => visitArtworkById(targetId),
      worldManager
    );
  };

  player.onZoomChanged = (factor) => {
    hud.setZoom(factor);
  };

  player.onPersonInteract = (person) => {
    audio.init();
    const res = storyManager.interactWithPerson(person);
    if (res?.type === "docent") {
      hud.showToast(res.message, 2600);
      hud.updateTourTracker(
        storyManager.getTrackerState(player.theta, player.z, player.localYaw, player.position)
      );
    }
  };

  player.onToggleAudioGuide = (record) => {
    audio.init();
    if (record?.artwork) {
      audio.toggleInspectGuide(record.artwork);
    }
  };

  hud.inspectGuideBtn?.addEventListener("click", (e) => {
    e.stopPropagation();
    audio.init();
    if (player.inspect.active && player.inspect.record?.artwork) {
      audio.toggleInspectGuide(player.inspect.record.artwork);
    }
  });

  const toggleVoiceAndNotify = (showToast = true) => {
    audio.init();
    const enabled = audio.toggleVoiceNarration();
    hud.setVoiceEnabled(enabled);
    if (enabled) {
      storyManager.replayCurrentDocentBeat();
    }
    if (showToast) {
      hud.showToast(enabled ? "3D Spatial Voice Narration On" : "Voice Narration Off", 1800);
    }
    return enabled;
  };

  hud.docentVoiceBtn?.addEventListener("click", (e) => {
    e.stopPropagation();
    toggleVoiceAndNotify(true);
  });

  let hasEnteredOnce = false;

  const enterMuseum = (requestLock = true) => {
    hasEnteredOnce = true;
    audio.init();
    hud.setVoiceEnabled(audio.voiceEnabled);
    hud.hideEntry();
    player.setEnabled(true);
    hud.setFloatMode(player.floating);
    hud.updateTourTracker(
      storyManager.getTrackerState(player.theta, player.z, player.localYaw, player.position)
    );
    if (requestLock) {
      player.requestPointerLockSafe();
    }
  };

  const toggleControlsOverlay = () => {
    const isHidden = hud.entryOverlay.classList.contains("hidden");
    if (isHidden) {
      if (hud.toursOpen) closeTours();
      if (mapOverlay.isOpen) mapOverlay.close();
      if (player.inspect.active) player.exitInspect();
      releasePointerLockIfNeeded();
      player.setEnabled(false);
      if (hasEnteredOnce && hud.enterBtn) {
        hud.enterBtn.textContent = "Resume Galleries";
      }
      hud.showEntry();
    } else if (hasEnteredOnce) {
      enterMuseum(true);
    }
  };

  hud.enterBtn.addEventListener("click", () => {
    enterMuseum(true);
  });

  // Global keyboard shortcuts
  window.addEventListener("keydown", (e) => {
    if (e.code === "KeyM" || e.code === "Tab") {
      if (!hud.entryOverlay.classList.contains("hidden")) return;
      e.preventDefault();
      if (hud.toursOpen) closeTours();
      if (player.inspect.active) {
        player.exitInspect();
      }
      mapOverlay.toggle();
      return;
    }

    if (e.code === "KeyT") {
      if (!hud.entryOverlay.classList.contains("hidden")) return;
      e.preventDefault();
      toggleTours();
      return;
    }

    if (e.code === "KeyF") {
      if (!hud.entryOverlay.classList.contains("hidden")) return;
      if (mapOverlay.isOpen || hud.toursOpen) return;
      e.preventDefault();
      toggleFloatMode();
      return;
    }

    if (e.code === "KeyN") {
      if (!hud.entryOverlay.classList.contains("hidden")) return;
      e.preventDefault();
      toggleVoiceAndNotify(true);
      return;
    }

    if (e.code === "KeyR" && mapOverlay.isOpen) {
      e.preventDefault();
      mapOverlay.close();
      returnToAtrium();
      return;
    }

    if (e.code === "KeyV") {
      audio.init();
      const muted = audio.toggleMute();
      hud.showToast(muted ? "Gallery Acoustics Muted" : "Gallery Acoustics On", 1800);
      return;
    }

    if (e.code === "KeyL") {
      if (!hud.entryOverlay.classList.contains("hidden")) return;
      e.preventDefault();
      cycleLineageMode();
      return;
    }

    if (e.key === "?" || e.code === "Slash") {
      e.preventDefault();
      toggleControlsOverlay();
      return;
    }

    if (e.code === "Escape") {
      if (hud.toursOpen) {
        closeTours();
      } else if (mapOverlay.isOpen) {
        mapOverlay.close();
      } else if (player.inspect.active) {
        player.exitInspect();
      } else if (!hud.entryOverlay.classList.contains("hidden") && hasEnteredOnce) {
        enterMuseum(true);
      } else if (hud.entryOverlay.classList.contains("hidden") && !player.isPointerLocked) {
        toggleControlsOverlay();
      }
    }
  });

  window.addEventListener("resize", () => {
    const w = window.innerWidth;
    const h = window.innerHeight;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
  });

  // Animation Loop
  let lastTime = performance.now();
  let mapRefreshAccum = 0;
  const fwdWorld = new THREE.Vector3();

  function animate(now) {
    requestAnimationFrame(animate);
    const dt = Math.min(0.05, (now - lastTime) / 1000);
    lastTime = now;

    player.update(dt);
    audio.updateListener(camera);

    // Update active bay zone & lazy companion artwork streaming
    worldManager.updateAroundPlayer(player.theta, player.z);
    worldManager.tickBackgroundStreaming(dt, player.theta, player.z);

    // Update lively museum crowd, Docent tours & audio density
    player.getForwardWorld(fwdWorld);
    const nearbyVisitors = crowdManager.update(dt, player.position, fwdWorld, player.inspect);
    storyManager.update(
      dt,
      player.position,
      player.enabled && !mapOverlay.isOpen && !hud.toursOpen,
      player.inspect.active
    );
    audio.updateCrowdDensity(nearbyVisitors);

    lineageField.update(
      dt,
      player.position,
      fwdWorld,
      player.hoveredArtwork,
      player.inspect.active ? player.inspect.record : null,
      player.floating
    );
    hud.updateLineageLegend(
      player.enabled && !mapOverlay.isOpen && !hud.toursOpen ? lineageField.getHudState() : null
    );

    if (player.enabled && !mapOverlay.isOpen && !hud.toursOpen && !player.inspect.active) {
      hud.updateTourTracker(
        storyManager.getTrackerState(player.theta, player.z, player.localYaw, player.position)
      );
    }

    if (mapOverlay.isOpen) {
      mapRefreshAccum += dt;
      if (mapRefreshAccum > 0.14) {
        mapRefreshAccum = 0;
        mapOverlay.render();
      }
    }

    renderer.render(scene, camera);
  }

  requestAnimationFrame(animate);

  installMuseumDebug({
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
  });
}

bootstrap();
