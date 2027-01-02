// The gorge, the dead volcano at its end and the radar roof over both. Plain numbers, shared by the terrain, the missions and the tests.
const sstep = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

export function canyonCenter(z) { return 1500 * Math.sin(z / 2700) + 600 * Math.sin(z / 950 + 1.3); }

// centre, height of the floor and its radius, height and radius of the rim, radius of the foot (metres)
export const CRATER = { x: canyonCenter(-13000), z: -13000, floor: 260, floorR: 600, rim: 1500, rimR: 2200, outR: 4200 };
const C = CRATER;
const ragged = (a) => 45 * Math.sin(3 * a - 1.3) + 28 * Math.sin(7 * a - 1.4) + 18 * Math.sin(13 * a + 1); // lowest on the side the gorge comes from
export const rimRadius = (a) => C.rimR + 70 * Math.sin(2 * a + 1) + 50 * Math.sin(5 * a + 0.5);

// ground height of the volcano over a plateau of the given height, null outside its foot
export function volcano(x, z, plateau) {
  const dx = x - C.x, dz = z - C.z, r = Math.hypot(dx, dz); if (r >= C.outR) return null;
  if (r <= C.floorR) return C.floor;
  const a = Math.atan2(dx, dz), R = rimRadius(a), top = C.rim + ragged(a);
  const in1 = R - 90, out0 = R + 90; // the crest is wide enough for the terrain grid to draw it without teeth
  if (r < in1) { const u = (r - C.floorR) / (in1 - C.floorR); return C.floor + (top - C.floor) * (0.3 * u * u * (2 - u) + 0.7 * Math.pow(u, 2.4)); } // rubble at the bottom, cliffs at the top
  if (r < out0) return top + 14 * (1 - ((r - R) / 90) ** 2);
  const v = (r - out0) / (C.outR - out0), gully = 26 * Math.sin(19 * a + 1.5 * Math.sin(3 * a)) * 4 * v * (1 - v);
  return plateau + (top - plateau) * Math.pow(1 - v, 2.1) + gully * (1 - v);
}

// how deep the gorge is cut: 1 = all the way down, 0 = closed. It climbs out at the foot of the volcano and ends there.
export function gorgeDepth(x, z) {
  return z < C.z ? 0 : sstep(C.outR - 790, C.outR + 1190, Math.hypot(x - C.x, z - C.z));
}

// highest altitude that radar cannot see
export const ROOF = 820;
export function roofAt(x, z) {
  return ROOF + (C.rim + 300 - ROOF) * (1 - sstep(3000, 5390, Math.hypot(x - C.x, z - C.z)));
}
