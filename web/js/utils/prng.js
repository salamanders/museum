export function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function hashCoords(gx, gz, salt = 0) {
  let h = Math.imul(gx | 0, 374761393) ^ Math.imul(gz | 0, 668265263) ^ Math.imul(salt | 0, 1442695041);
  h = (h ^ (h >>> 13)) >>> 0;
  h = Math.imul(h, 1274126177) >>> 0;
  return (h ^ (h >>> 16)) >>> 0;
}

export function hashFloat(gx, gz, salt = 0) {
  return hashCoords(gx, gz, salt) / 4294967296;
}

export function hashEdgeEast(gx, gz) {
  return hashFloat(gx, gz, 9187);
}

export function hashEdgeSouth(gx, gz) {
  return hashFloat(gx, gz, 4391);
}

export function cellKey(gx, gz) {
  return `${gx},${gz}`;
}
