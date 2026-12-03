import { MUSEUM_CONFIG } from "app/config";
import { cellKey } from "app/utils/prng";
import { buildRoom } from "app/world/roomBuilder";

export class WorldManager {
  constructor(scene, materials, artworkService) {
    this.scene = scene;
    this.materials = materials;
    this.artworkService = artworkService;

    this.activeRooms = new Map(); // key -> roomRecord
    this.visitedRooms = new Map(); // key -> { gx, gz, wing, archetype, hx, hz, portals }
    this.discoveredWings = new Map(); // wingId -> wingTheme

    this.currentCell = { gx: 0, gz: 0 };
    this.currentWing = null;
    this.onWingChanged = null;
  }

  worldToCell(x, z) {
    return {
      gx: Math.round(x / MUSEUM_CONFIG.CELL_SIZE),
      gz: Math.round(z / MUSEUM_CONFIG.CELL_SIZE),
    };
  }

  updateAroundPosition(x, z, force = false) {
    const cell = this.worldToCell(x, z);
    const cellChanged = force || cell.gx !== this.currentCell.gx || cell.gz !== this.currentCell.gz;
    this.currentCell = cell;

    if (!cellChanged && this.activeRooms.size > 0) {
      return;
    }

    const r = MUSEUM_CONFIG.ACTIVE_RADIUS;
    const neededKeys = new Set();

    for (let dx = -r; dx <= r; dx++) {
      for (let dz = -r; dz <= r; dz++) {
        const gx = cell.gx + dx;
        const gz = cell.gz + dz;
        const key = cellKey(gx, gz);
        neededKeys.add(key);

        if (!this.activeRooms.has(key)) {
          const room = buildRoom(gx, gz, this.materials, this.artworkService);
          this.scene.add(room.group);
          this.activeRooms.set(key, room);
        }
      }
    }

    // Unload rooms beyond active streaming radius (keep artwork assignments persistent in ArtworkService)
    for (const [key, room] of this.activeRooms.entries()) {
      if (!neededKeys.has(key)) {
        this.scene.remove(room.group);
        room.dispose();
        this.activeRooms.delete(key);
      }
    }

    // Record discovered room & wing changes
    const currKey = cellKey(cell.gx, cell.gz);
    const currRoom = this.activeRooms.get(currKey);
    if (currRoom) {
      if (!this.visitedRooms.has(currKey)) {
        this.visitedRooms.set(currKey, {
          gx: currRoom.gx,
          gz: currRoom.gz,
          wing: currRoom.wing,
          archetype: currRoom.archetype,
          hx: currRoom.hx,
          hz: currRoom.hz,
          portals: currRoom.portals,
        });
      }
      if (!this.discoveredWings.has(currRoom.wing.id)) {
        this.discoveredWings.set(currRoom.wing.id, currRoom.wing);
      }

      if (!this.currentWing || this.currentWing.id !== currRoom.wing.id) {
        const prev = this.currentWing;
        this.currentWing = currRoom.wing;
        if (prev && this.onWingChanged) {
          this.onWingChanged(currRoom.wing, currRoom);
        }
      }
    }
  }

  getRoomAtCell(gx, gz) {
    return this.activeRooms.get(cellKey(gx, gz)) || null;
  }

  getCurrentRoom() {
    return this.getRoomAtCell(this.currentCell.gx, this.currentCell.gz);
  }

  getNearbyColliders(x, z) {
    const cell = this.worldToCell(x, z);
    const list = [];
    for (let dx = -1; dx <= 1; dx++) {
      for (let dz = -1; dz <= 1; dz++) {
        const room = this.getRoomAtCell(cell.gx + dx, cell.gz + dz);
        if (room) {
          for (const col of room.colliders) {
            list.push(col);
          }
        }
      }
    }
    return list;
  }

  getNearbyArtworkMeshes(x, z) {
    const cell = this.worldToCell(x, z);
    const meshes = [];
    for (let dx = -1; dx <= 1; dx++) {
      for (let dz = -1; dz <= 1; dz++) {
        const room = this.getRoomAtCell(cell.gx + dx, cell.gz + dz);
        if (!room) continue;
        for (const rec of room.artworks) {
          if (rec?.canvasMesh && rec.group?.visible) {
            meshes.push(rec.canvasMesh);
          }
        }
      }
    }
    return meshes;
  }

  getRoomsWithinChebyshev(cgx, cgz, radius) {
    const result = [];
    for (const room of this.activeRooms.values()) {
      if (Math.max(Math.abs(room.gx - cgx), Math.abs(room.gz - cgz)) <= radius) {
        result.push(room);
      }
    }
    return result;
  }
}
