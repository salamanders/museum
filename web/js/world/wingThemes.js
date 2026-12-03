import { hashEdgeEast } from "app/utils/prng";
import {
  NUM_RINGS,
  NUM_SECTORS,
  RING_Z,
  SECTOR_THETA,
  ringIndexForZ,
  sectorIndexForTheta,
} from "app/world/cylinderMath";

/**
 * Proven public-domain Wikimedia Commons pools shared across chronological & geographic galleries.
 */
export const WIKI_POOLS = {
  prehistoric: {
    wikiQueries: [
      'filetype:bitmap (Altamira OR Lascaux OR Breuil OR Tassili) (bison OR deer OR horse OR cave OR painting) -map -diagram -sign -logo',
      'filetype:bitmap "Tomb of" MET tempera -statue -vase -jar -box',
    ],
    wikiQuery:
      'filetype:bitmap (Altamira OR Lascaux OR Breuil OR Tassili) (bison OR deer OR horse OR cave OR painting) -map -diagram -sign -logo',
    artworkType: "Rock Art",
    framePreference: "dark-wood",
  },
  antiquity: {
    wikiQueries: [
      'filetype:bitmap "Google Art Project" (fresco OR mosaic OR Egyptian OR Pompeii OR Roman OR Greek) painting -coin -vase -statue -bust -helmet',
      'filetype:bitmap (Pompeii OR Fayum OR Egyptian OR Herculaneum) (fresco OR mural OR mosaic OR portrait) -coin -vase -statue -bust -map',
    ],
    wikiQuery:
      'filetype:bitmap "Google Art Project" (fresco OR mosaic OR Egyptian OR Pompeii OR Roman OR Greek) painting -coin -vase -statue -bust -helmet',
    artworkType: "Painting",
    framePreference: "dark-wood",
  },
  medieval: {
    wikiQuery:
      'filetype:bitmap "Google Art Project" (Giotto OR Duccio OR Simone OR Byzantine OR illuminated OR Song OR Yuan) -coin -vase -bowl -armor',
    artworkType: "Painting",
    framePreference: "gilt",
  },
  renaissance: {
    wikiQuery:
      'filetype:bitmap "Google Art Project" (Botticelli OR Raphael OR Titian OR Caravaggio OR Rubens OR Veronese OR Michelangelo OR Leonardo)',
    artworkType: "Painting",
    framePreference: "gilt",
  },
  northern: {
    wikiQuery:
      'filetype:bitmap "Google Art Project" (Bruegel OR Dürer OR Cranach OR Memling OR Holbein OR Eyck OR Bosch)',
    artworkType: "Painting",
    framePreference: "dark-wood",
  },
  dutch: {
    wikiQuery:
      'filetype:bitmap "Google Art Project" (Rembrandt OR Vermeer OR Steen OR Ruisdael OR Cuyp OR Hals OR Hooch)',
    artworkType: "Painting",
    framePreference: "dark-wood",
  },
  romanticism: {
    wikiQuery:
      'filetype:bitmap "Google Art Project" (Turner OR Friedrich OR Delacroix OR Constable OR Bierstadt OR Goya OR Aivazovsky OR Waterhouse)',
    artworkType: "Painting",
    framePreference: "dark-wood",
  },
  ukiyoe: {
    wikiQuery:
      'filetype:bitmap "Google Art Project" (Hokusai OR Hiroshige OR Utamaro OR Kuniyoshi OR Hasui OR Yoshitoshi) print',
    artworkType: "Print",
    framePreference: "warm-oak",
  },
  "east-asian": {
    wikiQuery:
      'filetype:bitmap "Google Art Project" (Japanese OR Chinese) (screen OR scroll OR ink OR Kano OR Rinpa OR landscape) -vase -bowl -jar -plate -dish -armor -helmet -sword -robe',
    artworkType: "Painting",
    framePreference: "warm-oak",
  },
  persian: {
    wikiQuery:
      'filetype:bitmap "Google Art Project" (miniature OR Shahnama OR Mughal OR Persian OR Safavid) -vase -bowl -tile -carpet -helmet -armor -coin -plate -dish',
    artworkType: "Painting",
    framePreference: "gilt",
  },
  impressionism: {
    wikiQuery:
      'filetype:bitmap "Google Art Project" (Monet OR Renoir OR Pissarro OR Sisley OR Degas OR Morisot OR Manet OR Caillebotte) oil',
    artworkType: "Painting",
    framePreference: "warm-oak",
  },
  "post-impressionism": {
    wikiQuery:
      'filetype:bitmap "Google Art Project" (Gogh OR Cézanne OR Gauguin OR Seurat OR Signac OR Lautrec OR Rousseau OR Redon)',
    artworkType: "Painting",
    framePreference: "float-maple",
  },
  american: {
    wikiQuery:
      'filetype:bitmap "Google Art Project" (Sargent OR Homer OR Whistler OR Bierstadt OR Church OR Cassatt OR Remington OR Hopper)',
    artworkType: "Painting",
    framePreference: "modern-black",
  },
  "avant-garde": {
    wikiQueries: [
      'filetype:bitmap "Google Art Project" (Klimt OR Kandinsky OR Schiele OR Modigliani OR Malevich OR Marc OR Klee OR Delaunay)',
      'filetype:bitmap "Alphonse Mucha" -photo -grave -portrait -signature -stamp',
    ],
    wikiQuery:
      'filetype:bitmap "Google Art Project" (Klimt OR Kandinsky OR Schiele OR Modigliani OR Malevich OR Marc OR Klee OR Delaunay)',
    artworkType: "Painting",
    framePreference: "float-maple",
  },
  postwar: {
    wikiQueries: [
      'filetype:bitmap WPA poster -logo -diagram -stamp',
      'filetype:bitmap "Ansel Adams" National Archives -contact -sheet -portrait',
      'filetype:bitmap NASA Apollo (moon OR lunar OR Earth OR spacewalk) -diagram -chart -logo -patch -insignia',
    ],
    wikiQuery: 'filetype:bitmap WPA poster -logo -diagram -stamp',
    artworkType: "Poster / Photo",
    framePreference: "modern-black",
  },
  contemporary: {
    wikiQuery:
      'filetype:bitmap (Hubble OR Webb OR JWST) (nebula OR galaxy OR cluster OR supernova OR Carina OR Orion) NASA -diagram -chart -logo -illustration',
    artworkType: "Digital / Lens",
    framePreference: "modern-black",
  },
  "popular-classics": {
    wikiQuery:
      'filetype:bitmap "Google Art Project" (Monet OR Gogh OR Klimt OR Vermeer OR Turner OR Hokusai OR Bierstadt OR Sargent OR Waterhouse)',
    artworkType: "Painting",
    framePreference: "warm-oak",
  },
};

// Backwards-compatible map keyed by poolId for ArtworkService lookups
export const WING_THEMES = Object.fromEntries(
  Object.entries(WIKI_POOLS).map(([id, cfg]) => [
    id,
    {
      id,
      poolId: id,
      name: id,
      ...cfg,
    },
  ])
);

/**
 * 6 World Sectors arranged around the 360° Time-World Cylinder.
 */
export const WORLD_SECTORS = [
  {
    index: 0,
    id: "americas",
    name: "Americas",
    shortName: "Americas",
    theta: SECTOR_THETA[0],
    mapColor: "#506e85",
    wallKey: "slate",
    trimKey: "cream",
    signInk: "#f5efe3",
    poolFallback: "american",
  },
  {
    index: 1,
    id: "britain-france",
    name: "Britain & France",
    shortName: "Britain & France",
    theta: SECTOR_THETA[1],
    mapColor: "#8e7348",
    wallKey: "limestone",
    trimKey: "cream",
    signInk: "#26231e",
    poolFallback: "impressionism",
  },
  {
    index: 2,
    id: "low-countries-central-europe",
    name: "Low Countries & Central Europe",
    shortName: "Low Countries & C. Europe",
    theta: SECTOR_THETA[2],
    mapColor: "#536e5b",
    wallKey: "sage",
    trimKey: "cream",
    signInk: "#f5efe3",
    poolFallback: "dutch",
  },
  {
    index: 3,
    id: "italy-spain",
    name: "Italy & Spain",
    shortName: "Italy & Spain",
    theta: SECTOR_THETA[3],
    mapColor: "#8c4a43",
    wallKey: "burgundy",
    trimKey: "cream",
    signInk: "#f5efe3",
    poolFallback: "renaissance",
  },
  {
    index: 4,
    id: "middle-east-south-asia",
    name: "Middle East & South Asia",
    shortName: "Middle East & S. Asia",
    theta: SECTOR_THETA[4],
    mapColor: "#b58642",
    wallKey: "ochre",
    trimKey: "cream",
    signInk: "#26231e",
    poolFallback: "persian",
  },
  {
    index: 5,
    id: "east-asia",
    name: "East Asia",
    shortName: "East Asia",
    theta: SECTOR_THETA[5],
    mapColor: "#8a725a",
    wallKey: "warm-linen",
    trimKey: "cedar",
    signInk: "#26231e",
    poolFallback: "east-asian",
  },
];

/**
 * 11 Chronological Era Rings running along the Z axis (+90m = c. 45,000 BCE -> -90m = 2026 CE).
 */
export const ERA_RINGS = [
  {
    index: 0,
    z: RING_Z[0],
    label: "45,000–3,000 BCE",
    shortLabel: "45k–3k BCE",
    eraName: "First Human & Rock Art",
    floor: "marble",
    architecture: "classical",
  },
  {
    index: 1,
    z: RING_Z[1],
    label: "3,000 BCE–500 CE",
    shortLabel: "3k BCE–500",
    eraName: "Antiquity & Classical World",
    floor: "marble",
    architecture: "classical",
  },
  {
    index: 2,
    z: RING_Z[2],
    label: "500–1420",
    shortLabel: "500–1420",
    eraName: "Medieval, Song & Byzantine",
    floor: "marble",
    architecture: "classical",
  },
  {
    index: 3,
    z: RING_Z[3],
    label: "1430–1590",
    shortLabel: "1430–1590",
    eraName: "Renaissance & Courts",
    floor: "marble",
    architecture: "classical",
  },
  {
    index: 4,
    z: RING_Z[4],
    label: "1600–1780",
    shortLabel: "1600–1780",
    eraName: "Baroque & Imperial Studios",
    floor: "parquet",
    architecture: "classical",
  },
  {
    index: 5,
    z: RING_Z[5],
    label: "1790–1860",
    shortLabel: "1790–1860",
    eraName: "Romanticism & Floating World",
    floor: "parquet",
    architecture: "classical",
  },
  {
    index: 6,
    z: RING_Z[6],
    label: "1865–1889",
    shortLabel: "1865–1889",
    eraName: "Impressionism & Crossroads",
    floor: "oak",
    architecture: "classical",
  },
  {
    index: 7,
    z: RING_Z[7],
    label: "1888–1914",
    shortLabel: "1888–1914",
    eraName: "Post-Impressionism & Avant-Garde",
    floor: "oak",
    architecture: "modern",
  },
  {
    index: 8,
    z: RING_Z[8],
    label: "1915–1945",
    shortLabel: "1915–1945",
    eraName: "Modernism & Abstraction",
    floor: "concrete",
    architecture: "modern",
  },
  {
    index: 9,
    z: RING_Z[9],
    label: "1946–1989",
    shortLabel: "1946–1989",
    eraName: "Postwar, Space & Early Code",
    floor: "concrete",
    architecture: "modern",
  },
  {
    index: 10,
    z: RING_Z[10],
    label: "1990–2026",
    shortLabel: "1990–2026",
    eraName: "Contemporary, Lens & Generative",
    floor: "concrete",
    architecture: "modern",
  },
];

const BAY_POOL_MATRIX = [
  // Sector 0: Americas (rings 0..10)
  ["prehistoric", "antiquity", "medieval", "american", "american", "romanticism", "american", "american", "american", "postwar", "contemporary"],
  // Sector 1: Britain & France
  ["prehistoric", "antiquity", "medieval", "renaissance", "romanticism", "romanticism", "impressionism", "post-impressionism", "avant-garde", "postwar", "contemporary"],
  // Sector 2: Low Countries & Central Europe
  ["prehistoric", "antiquity", "medieval", "northern", "dutch", "romanticism", "post-impressionism", "post-impressionism", "avant-garde", "postwar", "contemporary"],
  // Sector 3: Italy & Spain
  ["prehistoric", "antiquity", "medieval", "renaissance", "renaissance", "romanticism", "impressionism", "avant-garde", "avant-garde", "postwar", "contemporary"],
  // Sector 4: Middle East & South Asia
  ["prehistoric", "antiquity", "persian", "persian", "persian", "persian", "persian", "persian", "persian", "postwar", "contemporary"],
  // Sector 5: East Asia
  ["prehistoric", "antiquity", "east-asian", "east-asian", "east-asian", "ukiyoe", "ukiyoe", "east-asian", "east-asian", "postwar", "contemporary"],
];

const ZONE_CACHE = new Map();

/**
 * Returns the complete Cylinder Zone descriptor for (sectorIdx, ringIdx).
 */
export function getCylinderZone(sectorIdx, ringIdx) {
  const s = ((Math.round(sectorIdx) % NUM_SECTORS) + NUM_SECTORS) % NUM_SECTORS;
  const r = Math.max(0, Math.min(NUM_RINGS - 1, Math.round(ringIdx)));
  const cacheKey = `${s},${r}`;
  if (ZONE_CACHE.has(cacheKey)) {
    return ZONE_CACHE.get(cacheKey);
  }

  const sector = WORLD_SECTORS[s];
  const ring = ERA_RINGS[r];
  const poolId = BAY_POOL_MATRIX[s]?.[r] || sector.poolFallback || "impressionism";
  const pool = WIKI_POOLS[poolId] || WIKI_POOLS.impressionism;

  const isPureModern = r >= 8;
  const wallKey = isPureModern ? "gallery-white" : sector.wallKey;
  const trimKey = ring.architecture === "modern" ? "modern" : sector.trimKey;
  const signInk = isPureModern ? "#222220" : sector.signInk;

  const zone = {
    id: `zone-${s}-${r}`,
    name: `${sector.name} · ${ring.label}`,
    shortName: `${sector.shortName} · ${ring.shortLabel}`,
    sector: s,
    ring: r,
    sectorId: sector.id,
    sectorName: sector.name,
    sectorShortName: sector.shortName,
    eraLabel: ring.label,
    eraName: ring.eraName,
    floor: ring.floor,
    wallKey,
    trimKey,
    signInk,
    mapColor: sector.mapColor,
    poolId,
    wikiQuery: pool.wikiQuery,
    wikiQueries: pool.wikiQueries || [pool.wikiQuery],
    artworkType: pool.artworkType,
    framePreference: pool.framePreference,
    architecture: ring.architecture,
  };

  ZONE_CACHE.set(cacheKey, zone);
  return zone;
}

/**
 * Resolves the Cylinder Zone for any (theta, z) cylinder coordinate.
 */
export function getZoneAtThetaZ(theta, z) {
  return getCylinderZone(sectorIndexForTheta(theta), ringIndexForZ(z));
}

// --- Legacy flat-grid exports retained for compatibility ---

const ERA_META = {
  2: { label: "1434–1590", short: "Renaissance & Mannerism" },
  1: { label: "1640–1860", short: "Baroque, Romanticism & Edo" },
  0: { label: "1866–1906", short: "Impressionism & Crossroads" },
  "-1": { label: "1888–1943", short: "Fauvism, Cubism & Modernism" },
};

const STREAM_META = {
  "-1": { name: "Color & Atmosphere", short: "West · Color" },
  0: { name: "Realism & Observation", short: "Center · Realism" },
  1: { name: "Line, Print & Structure", short: "East · Structure" },
};

const CORE_GALLERIES = {
  "-1,2": {
    id: "venetian-mannerism",
    poolId: "renaissance",
    name: "Venetian Color & Mannerism",
    shortName: "Venice & Mannerism",
    eraLabel: "1520–1590",
    architecture: "classical",
    floor: "marble",
    wallKey: "burgundy",
    trimKey: "cream",
    signInk: "#f5efe3",
    mapColor: "#8c5749",
  },
  "0,2": {
    id: "florentine-roman-ren",
    poolId: "renaissance",
    name: "Florentine & Roman Renaissance",
    shortName: "Florence & Rome",
    eraLabel: "1484–1520",
    architecture: "classical",
    floor: "marble",
    wallKey: "limestone",
    trimKey: "cream",
    signInk: "#26231e",
    mapColor: "#9c7c56",
  },
  "1,2": {
    id: "ren-north",
    poolId: "northern",
    name: "Northern Renaissance",
    shortName: "Northern Renaissance",
    eraLabel: "1434–1560",
    architecture: "classical",
    floor: "parquet",
    wallKey: "sage",
    trimKey: "cream",
    signInk: "#f5efe3",
    mapColor: "#5c6e58",
  },
  "-1,1": {
    id: "romantic-sublime",
    poolId: "romanticism",
    name: "Romanticism & Atmospheric Drama",
    shortName: "Romanticism",
    eraLabel: "1818–1845",
    architecture: "classical",
    floor: "parquet",
    wallKey: "charcoal-blue",
    trimKey: "cream",
    signInk: "#f5efe3",
    mapColor: "#546575",
  },
  "0,1": {
    id: "baroque-optics",
    poolId: "dutch",
    name: "17th-Century Realism & Chiaroscuro",
    shortName: "17th-c. Realism",
    eraLabel: "1640–1670",
    architecture: "classical",
    floor: "parquet",
    wallKey: "sage",
    trimKey: "cream",
    signInk: "#f5efe3",
    mapColor: "#536957",
  },
  "1,1": {
    id: "edo-ukiyoe",
    poolId: "ukiyoe",
    name: "Edo Ukiyo-e & The Floating World",
    shortName: "Edo Ukiyo-e",
    eraLabel: "1800–1860",
    architecture: "classical",
    floor: "oak",
    wallKey: "warm-linen",
    trimKey: "cedar",
    signInk: "#26231e",
    mapColor: "#8a725a",
  },
  "-1,0": {
    id: "impressionism-light",
    poolId: "impressionism",
    name: "Impressionism & En Plein Air",
    shortName: "Impressionism",
    eraLabel: "1867–1906",
    architecture: "classical",
    floor: "parquet",
    wallKey: "slate",
    trimKey: "cream",
    signInk: "#f5efe3",
    mapColor: "#6d889c",
  },
  "0,0": {
    id: "watershed-origin",
    poolId: "impressionism",
    name: "Paris Crossroads: Realism to Pointillism",
    shortName: "Paris Crossroads",
    eraLabel: "1866–1887",
    architecture: "classical",
    floor: "marble",
    wallKey: "limestone",
    trimKey: "cream",
    signInk: "#26231e",
    mapColor: "#8e7348",
  },
  "1,0": {
    id: "japonisme-structure",
    poolId: "post-impressionism",
    name: "Post-Impressionism: Japonisme & Form",
    shortName: "Japonisme & Form",
    eraLabel: "1871–1895",
    architecture: "classical",
    floor: "oak",
    wallKey: "ochre",
    trimKey: "cream",
    signInk: "#26231e",
    mapColor: "#b88a44",
  },
  "-1,-1": {
    id: "fauvism-color",
    poolId: "post-impressionism",
    name: "Post-Impressionism, Fauvism & Color",
    shortName: "Fauvism & Color",
    eraLabel: "1888–1943",
    architecture: "classical",
    floor: "parquet",
    wallKey: "ochre",
    trimKey: "cream",
    signInk: "#26231e",
    mapColor: "#a8793e",
  },
  "0,-1": {
    id: "modern-realism",
    poolId: "american",
    name: "Modern Realism & Portraiture",
    shortName: "Modern Realism",
    eraLabel: "1897–1942",
    architecture: "modern",
    floor: "oak",
    wallKey: "gallery-white",
    trimKey: "modern",
    signInk: "#222220",
    mapColor: "#506478",
  },
  "1,-1": {
    id: "cubism-abstraction",
    poolId: "avant-garde",
    name: "Cubism, Secession & Abstraction",
    shortName: "Cubism & Abstraction",
    eraLabel: "1907–1925",
    architecture: "modern",
    floor: "concrete",
    wallKey: "gallery-white",
    trimKey: "modern",
    signInk: "#222220",
    mapColor: "#46494c",
  },
};

function enrichTheme(base, gx, gz) {
  const pool = WIKI_POOLS[base.poolId] || WIKI_POOLS.impressionism;
  const col = Math.max(-1, Math.min(1, gx));
  return {
    ...pool,
    ...base,
    streamCol: col,
    streamName: STREAM_META[String(col)].name,
    isFrontier: Math.abs(gx) > 1 || gz > 2 || gz < -1,
  };
}

export function getWingForCell(gx, gz) {
  const exact = CORE_GALLERIES[`${gx},${gz}`];
  if (exact) return enrichTheme(exact, gx, gz);
  const col = Math.max(-1, Math.min(1, gx));
  const eraBucket = Math.max(-1, Math.min(2, gz));
  const template = CORE_GALLERIES[`${col},${eraBucket}`] || CORE_GALLERIES["0,0"];
  return enrichTheme(
    {
      ...template,
      id: `${template.id}-ext-${col}-${eraBucket}`,
      eraLabel: template.eraLabel || ERA_META[String(eraBucket)].label,
    },
    gx,
    gz
  );
}

export function hasEastPortal(gx, gz) {
  if (gz === 0) return true;
  if (gx >= -1 && gx <= 0 && gz >= -1 && gz <= 2) return true;
  return hashEdgeEast(gx, gz) > 0.28;
}

export function getPortalSignage(gx, gz, dir, currentWing, neighborWing) {
  if (!neighborWing || neighborWing.id === currentWing?.id) return null;
  return {
    title: neighborWing.name,
    sub: `${neighborWing.eraLabel} · Gallery Wing →`,
  };
}
