export const MUSEUM_CONFIG = {
  // Spatial grid & real metric proportions (1 world unit = 1 meter)
  CELL_SIZE: 18.0,
  HALF_CELL: 9.0,
  WALL_THICKNESS: 0.42,
  PORTAL_WIDTH: 3.6,
  PORTAL_HEIGHT: 3.6,

  // Active streaming radius in grid cells (5x5 = 25 active rooms)
  ACTIVE_RADIUS: 2,

  // Artwork hanging standards (real-scale eye-level baseline)
  EYE_CENTER_Y: 1.54,
  MIN_FRAME_BOTTOM_Y: 0.45,
  ARTWORK_MAX_RAYCAST_DIST: 5.5,

  // Player locomotion & dimensions
  PLAYER_EYE_HEIGHT: 1.68,
  PLAYER_RADIUS: 0.38,
  WALK_SPEED: 4.5,
  BRISK_SPEED: 7.9,
  VELOCITY_DAMPING: 12.0,
  MOUSE_SENSITIVITY: 0.0018,

  // Crowd simulation (Lively Weekend Crowd: ~6-9 visitors per inner room)
  INNER_ROOM_VISITOR_MIN: 6,
  INNER_ROOM_VISITOR_MAX: 9,
  OUTER_ROOM_VISITOR_MIN: 3,
  OUTER_ROOM_VISITOR_MAX: 5,
  VISITOR_SEPARATION_DIST: 0.7,
  VISITOR_PLAYER_MIN_DIST: 0.58,
  POLITE_STEP_ASIDE_DELAY: 2.0,

  // Texture & API settings
  MAX_CONCURRENT_TEXTURE_LOADS: 6,
  MAX_CACHED_TEXTURES: 140,
  WIKIMEDIA_API_BASE: "https://commons.wikimedia.org/w/api.php",

  // Architectural trim & furniture palette
  COLORS: {
    SHADOW_REVEAL: 0x242421,
    TRACK_BLACK: 0x1e1e1c,
    MULLION_ALUM: 0xd4d2cc,
    OAK_BENCH: 0xd8c3a5,
    COGNAC_LEATHER: 0x7c4e31,
  },
};
