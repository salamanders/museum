export function easeOutCubic(t) {
  return 1 - Math.pow(1 - t, 3);
}

export function lerpAngle(a, b, t) {
  let diff = ((b - a + Math.PI) % (Math.PI * 2)) - Math.PI;
  if (diff < -Math.PI) diff += Math.PI * 2;
  return a + diff * t;
}

export function resolveCircleAABB(pos, radius, colliders) {
  for (const box of colliders) {
    const cx = Math.max(box.minX, Math.min(pos.x, box.maxX));
    const cz = Math.max(box.minZ, Math.min(pos.z, box.maxZ));
    const dx = pos.x - cx;
    const dz = pos.z - cz;
    const distSq = dx * dx + dz * dz;
    if (distSq < radius * radius) {
      const dist = Math.sqrt(distSq);
      if (dist > 0.0001) {
        const push = radius - dist;
        pos.x += (dx / dist) * push;
        pos.z += (dz / dist) * push;
      } else {
        const dLeft = Math.abs(pos.x - box.minX);
        const dRight = Math.abs(box.maxX - pos.x);
        const dTop = Math.abs(pos.z - box.minZ);
        const dBot = Math.abs(box.maxZ - pos.z);
        const m = Math.min(dLeft, dRight, dTop, dBot);
        if (m === dLeft) pos.x = box.minX - radius;
        else if (m === dRight) pos.x = box.maxX + radius;
        else if (m === dTop) pos.z = box.minZ - radius;
        else pos.z = box.maxZ + radius;
      }
    }
  }
}
