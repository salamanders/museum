import * as THREE from "three";
import { MUSEUM_CONFIG } from "app/config";
import { MASTERPIECES, MASTERPIECE_BY_ID } from "app/data/masterpieces";
import { WING_THEMES } from "app/world/wingThemes";
import { cellKey, hashFloat } from "app/utils/prng";

/**
 * Fallback cylinder (sector, ring) mapping in case a masterpiece entry has not yet
 * declared explicit `sector` and `ring` properties.
 */
const FALLBACK_BAY_MAP = {
  // Sector 0: Americas
  "mp-cole-oxbow": { sector: 0, ring: 2 },
  "mp-whistlers-mother": { sector: 0, ring: 3 },
  "mp-homer-breezing-up": { sector: 0, ring: 3 },
  "mp-cassatt-childs-bath": { sector: 0, ring: 4 },
  "mp-sargent-swinton": { sector: 0, ring: 4 },
  "mp-american-gothic": { sector: 0, ring: 5 },
  "mp-demuth-figure-5": { sector: 0, ring: 5 },
  "mp-stella-brooklyn-bridge": { sector: 0, ring: 5 },

  // Sector 1: Britain & France
  "mp-liberty-leading": { sector: 1, ring: 2 },
  "mp-fighting-temeraire": { sector: 1, ring: 2 },
  "mp-manet-fifer": { sector: 1, ring: 3 },
  "mp-monet-sainte-adresse": { sector: 1, ring: 3 },
  "mp-monet-bennecourt": { sector: 1, ring: 3 },
  "mp-impression-sunrise": { sector: 1, ring: 3 },
  "mp-monet-gare-saint-lazare": { sector: 1, ring: 3 },
  "mp-paris-street": { sector: 1, ring: 3 },
  "mp-two-sisters": { sector: 1, ring: 3 },
  "mp-grande-jatte": { sector: 1, ring: 3 },
  "mp-signac-les-andelys": { sector: 1, ring: 3 },
  "mp-cezanne-marseille": { sector: 1, ring: 3 },
  "mp-monet-wheatstacks": { sector: 1, ring: 4 },
  "mp-water-lilies": { sector: 1, ring: 4 },
  "mp-gauguin-day-of-the-god": { sector: 1, ring: 4 },
  "mp-matisse-woman-hat": { sector: 1, ring: 4 },

  // Sector 2: Low Countries & Central Europe
  "mp-arnolfini-portrait": { sector: 2, ring: 0 },
  "mp-durer-self-portrait": { sector: 2, ring: 0 },
  "mp-night-watch": { sector: 2, ring: 1 },
  "mp-pearl-earring": { sector: 2, ring: 1 },
  "mp-wanderer-fog": { sector: 2, ring: 2 },
  "mp-vangogh-self-portrait": { sector: 2, ring: 3 },
  "mp-the-bedroom": { sector: 2, ring: 4 },
  "mp-cafe-terrace": { sector: 2, ring: 4 },
  "mp-starry-night": { sector: 2, ring: 4 },
  "mp-the-kiss": { sector: 2, ring: 4 },
  "mp-malevich-suprematist": { sector: 2, ring: 5 },
  "mp-mondrian-composition-1921": { sector: 2, ring: 5 },
  "mp-composition-8": { sector: 2, ring: 5 },
  "mp-klee-senecio": { sector: 2, ring: 5 },

  // Sector 3: Italy & Spain
  "mp-birth-of-venus": { sector: 3, ring: 0 },
  "mp-mona-lisa": { sector: 3, ring: 0 },
  "mp-school-of-athens": { sector: 3, ring: 0 },
  "mp-titian-bacchus": { sector: 3, ring: 0 },
  "mp-el-greco-assumption": { sector: 3, ring: 0 },
  "mp-las-meninas": { sector: 3, ring: 1 },
  "mp-modigliani-juan-gris": { sector: 3, ring: 4 },
  "mp-gris-picasso": { sector: 3, ring: 4 },

  // Sector 4: Middle East & South Asia
  "mp-safavid-shahnama": { sector: 4, ring: 0 },
  "mp-mughal-forktail": { sector: 4, ring: 1 },

  // Sector 5: East Asia
  "mp-tohaku-pine-trees": { sector: 5, ring: 0 },
  "mp-korin-irises": { sector: 5, ring: 1 },
  "mp-great-wave": { sector: 5, ring: 2 },
  "mp-hiroshige-plum-garden": { sector: 5, ring: 2 },
};

/**
 * Legacy 3-Column Chronological Core map retained for compatibility.
 */
const CORE_CURATION_MAP = {
  "-1,2": ["mp-titian-bacchus", "mp-el-greco-assumption"],
  "0,2": ["mp-mona-lisa", "mp-school-of-athens", "mp-birth-of-venus"],
  "1,2": ["mp-arnolfini-portrait", "mp-durer-self-portrait"],
  "-1,1": ["mp-wanderer-fog", "mp-liberty-leading", "mp-fighting-temeraire"],
  "0,1": ["mp-pearl-earring", "mp-las-meninas", "mp-night-watch"],
  "1,1": ["mp-great-wave", "mp-hiroshige-plum-garden"],
  "-1,0": [
    "mp-impression-sunrise",
    "mp-water-lilies",
    "mp-monet-bennecourt",
    "mp-monet-sainte-adresse",
    "mp-two-sisters",
    "mp-monet-wheatstacks",
  ],
  "0,0": [
    "mp-grande-jatte",
    "mp-manet-fifer",
    "mp-paris-street",
    "mp-monet-gare-saint-lazare",
    "mp-signac-les-andelys",
    "mp-vangogh-self-portrait",
  ],
  "1,0": ["mp-cezanne-marseille", "mp-whistlers-mother", "mp-the-bedroom", "mp-gauguin-day-of-the-god"],
  "-1,-1": [
    "mp-starry-night",
    "mp-cafe-terrace",
    "mp-matisse-woman-hat",
    "mp-klee-senecio",
    "mp-stella-brooklyn-bridge",
  ],
  "0,-1": ["mp-demuth-figure-5", "mp-american-gothic", "mp-sargent-swinton", "mp-modigliani-juan-gris"],
  "1,-1": ["mp-composition-8", "mp-the-kiss", "mp-gris-picasso", "mp-mondrian-composition-1921"],
};

const CORE_ARTWORK_CELL = new Map();
for (const [key, ids] of Object.entries(CORE_CURATION_MAP)) {
  const [gx, gz] = key.split(",").map(Number);
  for (const id of ids) {
    CORE_ARTWORK_CELL.set(id, { gx, gz });
  }
}

export function getCoreArtworkCell(artworkId) {
  return CORE_ARTWORK_CELL.get(artworkId) || null;
}

/**
 * Resolves a masterpiece's (sector, ring) bay coordinates, preferring explicit fields
 * on MASTERPIECES and falling back to FALLBACK_BAY_MAP cleanly.
 */
export function resolveMasterpieceBay(masterpiece) {
  if (Number.isInteger(masterpiece.sector) && Number.isInteger(masterpiece.ring)) {
    return { sector: masterpiece.sector, ring: masterpiece.ring };
  }
  return FALLBACK_BAY_MAP[masterpiece.id] || { sector: 1, ring: 3 };
}

/**
 * Returns all curated local masterpieces belonging to Cylinder Bay (sectorIdx, ringIdx).
 */
export function getBayCuratedMasterpieces(sectorIdx, ringIdx) {
  const results = [];
  for (const m of MASTERPIECES) {
    const bay = resolveMasterpieceBay(m);
    if (bay.sector === sectorIdx && bay.ring === ringIdx) {
      results.push({
        ...m,
        sector: bay.sector,
        ring: bay.ring,
        url: m.localPath,
        isStreamed: false,
      });
    }
  }
  // Larger / flagship works first so monumental paintings claim wide solo monolith faces
  results.sort(
    (a, b) =>
      Number(Boolean(b.isFlagship)) - Number(Boolean(a.isFlagship)) ||
      b.widthCm * b.heightCm - a.widthCm * a.heightCm
  );
  return results;
}

function stripHtml(text) {
  if (!text) return "";
  return String(text)
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&quot;/gi, '"')
    .replace(/&#0?39;/gi, "'")
    .replace(/\s+/g, " ")
    .trim();
}

function cleanWikiFilename(pageTitle) {
  return String(pageTitle || "")
    .replace(/^File:/i, "")
    .replace(/\.[a-z0-9]{2,5}$/i, "")
    .replace(/\s*-\s*Google Art Project.*$/i, "")
    .replace(/\s*-\s*Google Cultural Institute.*$/i, "")
    .replace(/_/g, " ")
    .trim();
}

function isVerifiedPublicDomainOrCC0(em) {
  if (!em) return false;
  const licenseShort = stripHtml(em.LicenseShortName?.value);
  const usageTerms = stripHtml(em.UsageTerms?.value);
  const copyrighted = stripHtml(em.Copyrighted?.value).toLowerCase();
  const nonFree = stripHtml(em.NonFree?.value).toLowerCase();
  const combined = `${licenseShort} ${usageTerms}`.trim();

  if (!combined) return false;
  if (nonFree === "true" || nonFree === "yes") return false;

  // Reject anything carrying attribution, share-alike, non-commercial, GFDL, or all-rights restrictions
  if (/(?:cc[\s-]*by|by-sa|by-nc|by-nd|gfdl|all\s*rights|fair\s*use|copyrighted)/i.test(combined)) {
    return false;
  }

  // Accept only explicit Public Domain or CC0 dedications
  const isPdOrCc0 = /\b(public\s*domain|pd(?:-[a-z0-9-]+)?|cc0|cc-zero)\b/i.test(combined);
  if (!isPdOrCc0) return false;

  // If explicitly marked Copyrighted=True, only permit when dedicated under CC0
  if (copyrighted === "true" && !/\b(cc0|cc-zero)\b/i.test(combined)) {
    return false;
  }

  return true;
}

function parseWikiArtwork(page, theme) {
  const ii = page?.imageinfo?.[0];
  if (!ii?.thumburl || !ii.width || !ii.height) return null;

  const aspect = ii.width / ii.height;
  if (!Number.isFinite(aspect) || aspect < 0.35 || aspect > 3.2) return null;
  if (ii.width < 450 || ii.height < 400) return null;

  const em = ii.extmetadata || {};
  if (!isVerifiedPublicDomainOrCC0(em)) return null;

  const licenseShort = stripHtml(em.LicenseShortName?.value) || "Public Domain";
  const licenseUrl = stripHtml(em.LicenseUrl?.value) || ii.descriptionurl || "";
  const cleanedFile = cleanWikiFilename(page.title);
  const parts = cleanedFile.split(/\s+-\s+/);

  let title = stripHtml(em.ObjectName?.value)
    .split(/\s*(?:label|title)\s*QS:/i)[0]
    .replace(/^["“]+|["”]+$/g, "")
    .trim();
  if (!title || title.length > 140) {
    title = parts.length >= 2 ? parts.slice(1).join(" — ") : cleanedFile;
  }

  let artist = stripHtml(em.Artist?.value)
    .split(/\s*(?:label|title)\s*QS:/i)[0]
    .replace(/^(Artist|Painter|Attributed to|After):\s*/i, "")
    .split(/\(/)[0]
    .trim();
  if (!artist || artist.length > 72 || /^unknown/i.test(artist)) {
    artist = parts.length >= 2 ? parts[0] : "Collection Master";
  }

  let date = stripHtml(em.DateTimeOriginal?.value)
    .split(/\s*(?:date|label|title)\s*QS:/i)[0]
    .replace(/[()]/g, "")
    .trim();
  if (date.length > 28) {
    const yearMatch = date.match(/\b(1[3-9]\d{2}|20[0-2]\d)\b/);
    date = yearMatch ? yearMatch[1] : "";
  }

  const medium =
    stripHtml(em.Medium?.value).slice(0, 80) ||
    (theme.artworkType === "Print" ? "Polychrome woodblock print on paper" : "Oil on canvas");

  const institution =
    stripHtml(em.Institution?.value).slice(0, 72) || "Wikimedia Commons Public Domain";

  const isPrint = theme.artworkType === "Print";

  let widthCm = 0;
  let heightCm = 0;
  let estimated = true;

  const dimRaw = stripHtml(em.Dimensions?.value);
  const dimMatch = dimRaw.match(/(\d+(?:\.\d+)?)\s*[×x]\s*(\d+(?:\.\d+)?)\s*cm/i);
  if (dimMatch) {
    const a = parseFloat(dimMatch[1]);
    const b = parseFloat(dimMatch[2]);
    if (a >= 15 && b >= 15 && a <= 450 && b <= 450) {
      const longSide = Math.max(a, b);
      if (aspect >= 1) {
        widthCm = longSide;
        heightCm = Math.round((longSide / aspect) * 10) / 10;
      } else {
        heightCm = longSide;
        widthCm = Math.round(longSide * aspect * 10) / 10;
      }
      estimated = false;
    }
  }

  if (!widthCm || !heightCm) {
    const longSide = isPrint
      ? 38
      : Math.round(88 + hashFloat(page.pageid || 1, 17, 29) * 105);
    if (aspect >= 1) {
      widthCm = longSide;
      heightCm = Math.round((longSide / aspect) * 10) / 10;
    } else {
      heightCm = longSide;
      widthCm = Math.round(longSide * aspect * 10) / 10;
    }
  }

  const desc =
    stripHtml(em.ImageDescription?.value).slice(0, 260) ||
    `${artist} — "${title}"${date ? ` (${date})` : ""}, curated in ${theme.name}.`;

  return {
    id: `wiki-${page.pageid}`,
    externalId: page.pageid,
    title: title || "Untitled",
    artist: artist || "Collection Master",
    date,
    medium,
    widthCm,
    heightCm,
    imageAspect: aspect,
    dimensionsEstimated: estimated,
    collection: institution,
    credit: "Wikimedia Commons",
    license: licenseShort,
    licenseUrl,
    frameStyle: theme.framePreference || "warm-oak",
    isPrint,
    isFlagship: widthCm >= 150 || heightCm >= 150,
    isStreamed: true,
    url: ii.thumburl,
    description: desc,
  };
}

export class ArtworkService {
  constructor(maxAnisotropy = 8) {
    this.maxAnisotropy = Math.min(maxAnisotropy, 16);
    this.roomAssignments = new Map();
    this.bayAssignments = new Map(); // `bay-${sector}-${ring}` -> Array<artwork | { pending } | null>
    this.fillingBays = new Set();
    this.usedExternalIds = new Set();
    this.usedTitleKeys = new Set();
    this.wingPools = new Map();
    this.textureCache = new Map();
    this.inFlightTextures = new Map();
    this.textureQueue = [];
    this.activeLoads = 0;
    this.frameCounter = 0;
    this.stats = {
      localLoaded: 0,
      streamedLoaded: 0,
      failedLoads: 0,
    };

    // Stagger pre-warming of core public-domain Wikimedia pools (nearest/most-demanded first)
    this.prewarmPools([
      "impressionism",
      "post-impressionism",
      "romanticism",
      "avant-garde",
      "dutch",
      "american",
      "postwar",
      "contemporary",
      "renaissance",
      "persian",
      "east-asian",
      "antiquity",
      "medieval",
      "prehistoric",
      "ukiyoe",
      "northern",
      "popular-classics",
    ]);
  }

  prewarmPools(poolIds) {
    poolIds.forEach((poolId, idx) => {
      setTimeout(() => {
        this.ensureWingPool(poolId);
      }, idx * 450);
    });
  }

  getWingPool(poolId) {
    if (!this.wingPools.has(poolId)) {
      this.wingPools.set(poolId, {
        items: [],
        queryIdx: 0,
        offsets: [],
        exhaustedQueries: new Set(),
        loading: false,
        exhausted: false,
        consecutiveFailures: 0,
        retryAfter: 0,
        waiters: [],
      });
    }
    return this.wingPools.get(poolId);
  }

  async ensureWingPool(poolId, wingTheme = null) {
    const pool = this.getWingPool(poolId);
    if (pool.items.length >= 24 || pool.loading || pool.exhausted || Date.now() < pool.retryAfter) {
      return;
    }

    const theme = wingTheme || WING_THEMES[poolId] || WING_THEMES.impressionism;
    const queries =
      Array.isArray(theme.wikiQueries) && theme.wikiQueries.length > 0
        ? theme.wikiQueries
        : [theme.wikiQuery];

    while (pool.offsets.length < queries.length) {
      pool.offsets.push(0);
    }

    let chosenIdx = -1;
    for (let k = 0; k < queries.length; k++) {
      const idx = (pool.queryIdx + k) % queries.length;
      if (!pool.exhaustedQueries.has(idx) && queries[idx]) {
        chosenIdx = idx;
        break;
      }
    }
    if (chosenIdx === -1) {
      pool.exhausted = true;
      return;
    }

    pool.loading = true;

    try {
      const params = new URLSearchParams({
        action: "query",
        generator: "search",
        gsrnamespace: "6",
        gsrsearch: queries[chosenIdx],
        gsrlimit: "45",
        gsroffset: String(pool.offsets[chosenIdx] || 0),
        prop: "imageinfo",
        iiprop: "url|size|extmetadata",
        iiurlwidth: "960",
        format: "json",
        origin: "*",
      });

      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 10000);
      const res = await fetch(`${MUSEUM_CONFIG.WIKIMEDIA_API_BASE}?${params.toString()}`, {
        mode: "cors",
        signal: controller.signal,
      });
      clearTimeout(timeout);

      if (!res.ok) {
        throw new Error(`Wikimedia HTTP ${res.status}`);
      }
      const json = await res.json();
      const pages = Object.values(json?.query?.pages || {});

      pool.consecutiveFailures = 0;

      if (pages.length === 0) {
        pool.exhaustedQueries.add(chosenIdx);
      } else {
        pool.offsets[chosenIdx] += 45;
        for (const page of pages) {
          if (!page?.pageid || this.usedExternalIds.has(page.pageid)) continue;
          const item = parseWikiArtwork(page, theme);
          if (item) {
            pool.items.push(item);
          }
        }
        if (!json?.continue?.gsroffset) {
          pool.exhaustedQueries.add(chosenIdx);
        }
      }

      pool.queryIdx = (chosenIdx + 1) % queries.length;
      if (pool.exhaustedQueries.size >= queries.length && pool.items.length === 0) {
        pool.exhausted = true;
      }
    } catch (_) {
      pool.consecutiveFailures += 1;
      pool.retryAfter = Date.now() + Math.min(15000, 2500 * pool.consecutiveFailures);
      if (pool.consecutiveFailures >= 4) {
        pool.exhausted = true;
      }
    } finally {
      pool.loading = false;
      const waiters = pool.waiters.splice(0, pool.waiters.length);
      for (const resolve of waiters) resolve();
    }
  }

  /**
   * Returns curated local masterpieces for Cylinder Bay (sectorIdx, ringIdx).
   */
  getBayCuratedMasterpieces(sectorIdx, ringIdx) {
    return getBayCuratedMasterpieces(sectorIdx, ringIdx);
  }

  /**
   * Assigns persistent artworks for Cylinder Bay (sectorIdx, ringIdx).
   * Curated local works take the leading slots; remaining spare faces stay pending
   * until filled from the bay's thematic Wikimedia pool (never blank placeholder frames).
   */
  assignBayArtworks(sectorIdx, ringIdx, slotCount, zone) {
    const key = `bay-${sectorIdx}-${ringIdx}`;
    if (this.bayAssignments.has(key)) {
      return this.bayAssignments.get(key).slice(0, slotCount);
    }

    const poolId = zone?.poolId || "impressionism";
    const pool = this.getWingPool(poolId);
    const curated = this.getBayCuratedMasterpieces(sectorIdx, ringIdx);
    const perSlot = new Array(slotCount).fill(null);

    for (let i = 0; i < Math.min(slotCount, curated.length); i++) {
      perSlot[i] = curated[i];
    }

    for (let i = curated.length; i < slotCount; i++) {
      const nextItem = this.takeUniqueFromPool(pool);
      if (nextItem) {
        perSlot[i] = { ...nextItem, sector: sectorIdx, ring: ringIdx };
      } else if (!pool.exhausted) {
        perSlot[i] = { pending: true, pendingPoolId: poolId };
      } else {
        perSlot[i] = null;
      }
    }

    this.bayAssignments.set(key, perSlot);
    return perSlot;
  }

  async _pullFromPoolWithRetry(poolId, theme, maxAttempts = 3) {
    const pool = this.getWingPool(poolId);
    let item = this.takeUniqueFromPool(pool);
    for (let attempt = 0; !item && attempt < maxAttempts; attempt++) {
      if (pool.exhausted) break;
      if (pool.loading) {
        await new Promise((res) => pool.waiters.push(res));
      } else if (Date.now() < pool.retryAfter) {
        break;
      } else {
        await this.ensureWingPool(poolId, theme);
      }
      item = this.takeUniqueFromPool(pool);
    }
    return { item, pool };
  }

  /**
   * Lazily fills pending spare monolith slots for a bay near the player.
   * Falls back to `popular-classics` if a thematic pool exhausts, and keeps slots
   * pending during transient backoff rather than dropping them permanently.
   */
  async fillPendingBaySlots(sectorIdx, ringIdx, zone, onSlotFilled = null) {
    const key = `bay-${sectorIdx}-${ringIdx}`;
    const list = this.bayAssignments.get(key);
    if (!list || this.fillingBays.has(key)) return [];

    const pendingIndices = [];
    for (let i = 0; i < list.length; i++) {
      if (list[i]?.pending) pendingIndices.push(i);
    }
    if (pendingIndices.length === 0) return [];

    this.fillingBays.add(key);
    const filled = [];
    const poolId = zone?.poolId || list[pendingIndices[0]]?.pendingPoolId || "impressionism";
    const poolTheme = zone || WING_THEMES[poolId] || WING_THEMES.impressionism;
    const fallbackTheme = WING_THEMES["popular-classics"];

    try {
      for (const slotIdx of pendingIndices) {
        if (!list[slotIdx]?.pending) continue;

        let { item, pool } = await this._pullFromPoolWithRetry(poolId, poolTheme, 3);
        let fallbackPool = null;

        if (!item && (pool.exhausted || Date.now() < pool.retryAfter)) {
          const fbRes = await this._pullFromPoolWithRetry("popular-classics", fallbackTheme, 2);
          item = fbRes.item;
          fallbackPool = fbRes.pool;
        }

        if (item) {
          const tagged = { ...item, sector: sectorIdx, ring: ringIdx };
          list[slotIdx] = tagged;
          filled.push({ slotIdx, artwork: tagged });
          onSlotFilled?.(slotIdx, tagged);
        } else if (pool.exhausted && (!fallbackPool || fallbackPool.exhausted)) {
          list[slotIdx] = null;
        } else {
          // Keep pending for next background wave once transient backoff elapses
          list[slotIdx] = { pending: true, pendingPoolId: poolId };
        }
      }

      const pool = this.getWingPool(poolId);
      if (pool.items.length < 10 && !pool.exhausted && !pool.loading && Date.now() >= pool.retryAfter) {
        this.ensureWingPool(poolId, poolTheme);
      }
    } finally {
      this.fillingBays.delete(key);
    }

    return filled;
  }

  /**
   * Resolves a fresh replacement artwork when a streamed image fails to load.
   */
  async fetchReplacementArtwork(sectorIdx, ringIdx, slotIdx, zone) {
    const key = `bay-${sectorIdx}-${ringIdx}`;
    const list = this.bayAssignments.get(key);
    const poolId = zone?.poolId || "impressionism";
    const poolTheme = zone || WING_THEMES[poolId] || WING_THEMES.impressionism;

    let { item } = await this._pullFromPoolWithRetry(poolId, poolTheme, 2);
    if (!item) {
      const fbRes = await this._pullFromPoolWithRetry("popular-classics", WING_THEMES["popular-classics"], 2);
      item = fbRes.item;
    }

    if (item) {
      const tagged = { ...item, sector: sectorIdx, ring: ringIdx };
      if (list && slotIdx < list.length) {
        list[slotIdx] = tagged;
      }
      return tagged;
    }

    if (list && slotIdx < list.length) {
      list[slotIdx] = { pending: true, pendingPoolId: poolId };
    }
    return null;
  }

  /**
   * Legacy room slot assignment retained for compatibility.
   */
  assignRoomArtworks(gx, gz, slots, wing) {
    const key = cellKey(gx, gz);
    if (this.roomAssignments.has(key)) {
      return this.roomAssignments.get(key).slice(0, slots.length);
    }

    const poolId = wing.poolId || wing.id;
    const pool = this.getWingPool(poolId);
    const curatedIds = CORE_CURATION_MAP[key] || [];
    const perSlot = new Array(slots.length).fill(null);

    if (curatedIds.length > 0) {
      const curatedItems = curatedIds
        .map((id) => MASTERPIECE_BY_ID.get(id))
        .filter(Boolean)
        .map((m) => ({
          ...m,
          url: m.localPath,
          isStreamed: false,
        }));

      const slotOrder = slots
        .map((s, idx) => ({ idx, area: s.maxWidthM * s.maxHeightM, isHero: s.isHero }))
        .sort((a, b) => Number(b.isHero) - Number(a.isHero) || b.area - a.area);

      const sortedArt = [...curatedItems].sort((a, b) => b.widthCm * b.heightCm - a.widthCm * a.heightCm);
      for (let i = 0; i < Math.min(slotOrder.length, sortedArt.length); i++) {
        perSlot[slotOrder[i].idx] = sortedArt[i];
      }
    }

    const unfilledCount = perSlot.filter((x) => !x).length;
    if (unfilledCount > 0 && pool.items.length < unfilledCount) {
      this.ensureWingPool(poolId, wing);
    }

    for (let i = 0; i < slots.length; i++) {
      if (perSlot[i]) continue;
      const nextItem = this.takeUniqueFromPool(pool);
      if (nextItem) {
        perSlot[i] = nextItem;
      } else if (!pool.exhausted) {
        perSlot[i] = { pending: true, pendingPoolId: poolId };
      } else {
        perSlot[i] = null;
      }
    }

    this.roomAssignments.set(key, perSlot);
    return perSlot;
  }

  takeUniqueFromPool(pool) {
    while (pool.items.length > 0) {
      const candidate = pool.items.shift();
      const titleKey = `${candidate.artist}|${candidate.title}`.toLowerCase().replace(/[^a-z0-9]/g, "");
      if (!this.usedExternalIds.has(candidate.externalId) && !this.usedTitleKeys.has(titleKey)) {
        this.usedExternalIds.add(candidate.externalId);
        this.usedTitleKeys.add(titleKey);
        return candidate;
      }
    }
    return null;
  }

  async resolvePendingArtwork(gx, gz, slotIdx, wing) {
    const key = cellKey(gx, gz);
    const poolId = wing.poolId || wing.id;
    const pool = this.getWingPool(poolId);

    for (let attempt = 0; attempt < 2; attempt++) {
      if (pool.items.length > 0) break;
      if (pool.exhausted) break;
      if (!pool.loading) {
        await this.ensureWingPool(poolId, wing);
      } else {
        await new Promise((res) => pool.waiters.push(res));
      }
    }

    const item = this.takeUniqueFromPool(pool);
    if (pool.items.length < 10 && !pool.exhausted && !pool.loading) {
      this.ensureWingPool(poolId, wing);
    }

    const list = this.roomAssignments.get(key);
    if (list && slotIdx < list.length) {
      list[slotIdx] = item || null;
    }
    return item || null;
  }

  requestTexture(artwork, onTextureReady, priority = 0, onTextureFailed = null) {
    const url = artwork.url;
    if (!url) {
      onTextureFailed?.(artwork);
      return;
    }

    this.frameCounter += 1;
    const cached = this.textureCache.get(url);
    if (cached) {
      cached.lastUsed = this.frameCounter;
      onTextureReady(cached.texture, artwork);
      return;
    }

    if (this.inFlightTextures.has(url)) {
      this.inFlightTextures.get(url).then((tex) => {
        if (tex) onTextureReady(tex, artwork);
        else onTextureFailed?.(artwork);
      });
      return;
    }

    const promise = new Promise((resolve) => {
      this.textureQueue.push({
        url,
        artwork,
        priority,
        resolve: (tex) => {
          if (tex) onTextureReady(tex, artwork);
          else onTextureFailed?.(artwork);
          resolve(tex);
        },
      });
      this.textureQueue.sort((a, b) => b.priority - a.priority);
      this.pumpTextureQueue();
    });

    this.inFlightTextures.set(url, promise);
  }

  pumpTextureQueue() {
    while (this.activeLoads < MUSEUM_CONFIG.MAX_CONCURRENT_TEXTURE_LOADS && this.textureQueue.length > 0) {
      const job = this.textureQueue.shift();
      this.activeLoads += 1;
      this.loadImageTexture(job.url, job.artwork)
        .then((tex) => {
          job.resolve(tex);
        })
        .finally(() => {
          this.activeLoads -= 1;
          this.inFlightTextures.delete(job.url);
          this.pumpTextureQueue();
        });
    }
  }

  async _fetchImgElement(url) {
    return new Promise((resolve, reject) => {
      const el = new Image();
      el.crossOrigin = "anonymous";
      el.decoding = "async";
      const timer = setTimeout(() => {
        el.src = "";
        reject(new Error("Image load timeout"));
      }, 12000);
      el.onload = () => {
        clearTimeout(timer);
        resolve(el);
      };
      el.onerror = () => {
        clearTimeout(timer);
        reject(new Error("Image load error"));
      };
      el.src = url;
    });
  }

  async loadImageTexture(url, artwork) {
    try {
      let img = null;
      try {
        img = await this._fetchImgElement(url);
      } catch (firstErr) {
        if (!artwork.isStreamed) throw firstErr;
        await new Promise((r) => setTimeout(r, 1200));
        img = await this._fetchImgElement(url);
      }

      if (img.decode) {
        await img.decode().catch(() => {});
      }

      const texture = new THREE.Texture(img);
      texture.flipY = true;
      texture.colorSpace = THREE.SRGBColorSpace;
      texture.anisotropy = this.maxAnisotropy;
      texture.minFilter = THREE.LinearMipmapLinearFilter;
      texture.magFilter = THREE.LinearFilter;
      texture.generateMipmaps = true;
      texture.needsUpdate = true;

      if (artwork.isStreamed) {
        this.stats.streamedLoaded += 1;
      } else {
        this.stats.localLoaded += 1;
      }

      this.cacheTexture(url, texture, !artwork.isStreamed);
      return texture;
    } catch (_) {
      this.stats.failedLoads += 1;
      return null;
    }
  }

  cacheTexture(url, texture, pinned = false) {
    this.frameCounter += 1;
    this.textureCache.set(url, {
      texture,
      lastUsed: this.frameCounter,
      pinned,
    });

    if (this.textureCache.size > MUSEUM_CONFIG.MAX_CACHED_TEXTURES) {
      let oldestKey = null;
      let oldestUse = Infinity;
      for (const [k, entry] of this.textureCache.entries()) {
        if (!entry.pinned && entry.lastUsed < oldestUse) {
          oldestUse = entry.lastUsed;
          oldestKey = k;
        }
      }
      if (oldestKey) {
        const evicted = this.textureCache.get(oldestKey);
        evicted.texture.dispose();
        this.textureCache.delete(oldestKey);
      }
    }
  }

  getStats() {
    return {
      ...this.stats,
      cachedTextures: this.textureCache.size,
      assignedRooms: this.roomAssignments.size,
      assignedBays: this.bayAssignments.size,
      usedExternalCount: this.usedExternalIds.size,
    };
  }
}
