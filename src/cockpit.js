// The view from the pilot's seat. Walls, frames and eye point come from each airframe's own canopy; the instruments are live (panel.js).
import * as THREE from 'three';
import { toCreasedNormals } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { AF } from './airframes.js';
import { loftOf } from './jetbuild.js';
import { gfx, atmosU, ATMOS } from './gfx.js';
import { drawPanel, LOOK, SIZE } from './panel.js';

const DIALS = ['sparrow', 'kite', 'javelin', 'spook', 'bulldog'], GLASS = ['bolt', 'wraith', 'spectre', 'gambit', 'seraph', 'widow', 'phantasm'], EAST = ['javelin', 'fulmar', 'cobra'], SIDE = ['kestrel', 'squall', 'bolt', 'wraith', 'phantasm'];
const canopyOf = (a) => loftOf(a.canopy.map((r) => [r[0], 0, r[1], r[2], r[3], 0.16, 2, 2])); // s -> [0, y, half width, height, ...]
export const seatAt = (id, k = 0) => { const a = AF[id], c0 = a.canopy[0][0], c1 = a.canopy[a.canopy.length - 1][0]; return c0 + (id === 'tempest' || id === 'spook' ? 1.35 + k * 1.45 : (c1 - c0) * 0.42); };
export function cockpitFor(id) {
  const a = AF[id], s = seatAt(id) - 0.06, q = canopyOf(a)(s);
  return { id, s, eye: [0, q[1] + q[3] * 0.62, s], half: q[2], family: DIALS.includes(id) ? 'dials' : GLASS.includes(id) ? 'glass' : 'mixed', look: EAST.includes(id) ? 'east' : GLASS.includes(id) ? 'glass' : 'west', stick: SIDE.includes(id) ? 'side' : 'centre', hud: id !== 'bolt' };
}

// ---------- what the instruments show
const DEG = 180 / Math.PI;
export function panelData(g) {
  const p = g.player, f = p.fwd, flat = Math.hypot(f.x, f.z) || 1e-6, hx = f.x / flat, hz = f.z / flat, range = 14000, rx = -hz, rz = hx, blips = [];
  const put = (e, ground) => { const dx = e.pos.x - p.pos.x, dz = e.pos.z - p.pos.z; let x = (dx * rx + dz * rz) / range, y = (dx * hx + dz * hz) / range; const m = Math.hypot(x, y); if (m > 1) { if (ground) return; x /= m; y /= m; } blips.push({ x, y, foe: e.team === 1, lock: e === p.target, ground, big: !!e.kind && e.kind !== 'fighter' && !ground }); };
  for (const e of g.aircraft) if (e.alive && e !== p) put(e, false); for (const e of g.grounds) if (e.alive && e.team === 1 && e.objective) put(e, true);
  const hdg = (Math.atan2(f.x, -f.z) * DEG + 360) % 360, t = p.target && p.target.alive ? p.target : null, n = g.navPoint;
  const upFlat = { x: -f.x * f.y / flat, y: flat, z: -f.z * f.y / flat }, bank = Math.atan2(p.up.x * rx + p.up.z * rz, p.up.x * upFlat.x + p.up.y * upFlat.y + p.up.z * upFlat.z) * DEG;
  return {
    pitch: Math.asin(Math.max(-1, Math.min(1, f.y))) * DEG, bank, hdg, kmh: p.speed * 3.6, mach: p.mach || 0, alt: p.pos.y, agl: p.pos.y - g.world.surfaceAt(p.pos.x, p.pos.z), g: p.gload || 1, thr: p.ab ? 1 : p.throttle * 0.9, ab: g.boost === undefined ? 1 : g.boost, hull: Math.max(0, p.hp / p.maxHp),
    heat: p.gun ? p.gun.heat : 0, over: !!(p.gun && p.gun.over), flares: p.flares, stores: p.slots.map((s, i) => ({ name: s.def.short, n: g.cheats && g.cheats.ammo ? '∞' : s.count, on: i === p.slot })), incoming: p.incoming || 0, locked: !!p.locked, blips, tname: t ? t.name : '', rng: t ? Math.hypot(t.pos.x - p.pos.x, t.pos.y - p.pos.y, t.pos.z - p.pos.z) / 1000 : 0,
    nav: n ? (Math.atan2(n.x - p.pos.x, -(n.z - p.pos.z)) * DEG + 360) % 360 : null,
  };
}

// ---------- geometry: everything in metres from the pilot's eye, x right, y up, z back
const rgb = (h, k = 1) => { const c = new THREE.Color(h); return [c.r * k, c.g * k, c.b * k]; };
class Shape {
  constructor() { this.p = []; this.c = []; }
  tri(a, b, c, col) { this.p.push(...a, ...b, ...c); for (let i = 0; i < 3; i++) this.c.push(...col); }
  quad(a, b, c, d, col) { this.tri(a, b, c, col); this.tri(a, c, d, col); }
  sheet(n, m, f, col) { const P = []; for (let i = 0; i <= n; i++) for (let j = 0; j <= m; j++) P.push(f(i / n, j / m)); for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) { const a = i * (m + 1) + j; this.quad(P[a], P[a + 1], P[a + m + 2], P[a + m + 1], typeof col === 'function' ? col(i / n, j / m) : col); } }
  box(x, y, z, w, h, d, col, rot) { const g = new THREE.BoxGeometry(w, h, d); if (rot) g.rotateX(rot[0]).rotateY(rot[1]).rotateZ(rot[2]); g.translate(x, y, z); this.geo(g, col); }
  ball(x, y, z, rx, ry, rz, col, a = 12, b = 9) { const g = new THREE.SphereGeometry(1, a, b); g.scale(rx, ry, rz).translate(x, y, z); this.geo(g, col); }
  tube(pts, r, col, seg = 8) { const n = pts.length, R = (i) => (Array.isArray(r) ? r[i] : r), v = pts.map((p) => new THREE.Vector3(...p)), rings = v.map((p, i) => { const t = new THREE.Vector3().subVectors(v[Math.min(n - 1, i + 1)], v[Math.max(0, i - 1)]).normalize(), u = new THREE.Vector3(0.13, 0.97, 0.2).cross(t).normalize(), w = new THREE.Vector3().crossVectors(t, u); return Array.from({ length: seg + 1 }, (_, k) => { const a = (k / seg) * Math.PI * 2; return p.clone().addScaledVector(u, Math.cos(a) * R(i)).addScaledVector(w, Math.sin(a) * R(i)).toArray(); }); }); for (let i = 0; i < n - 1; i++) for (let k = 0; k < seg; k++) this.quad(rings[i][k], rings[i][k + 1], rings[i + 1][k + 1], rings[i + 1][k], col); for (const [e, s] of [[0, 1], [n - 1, 0]]) for (let k = 0; k < seg; k++) s ? this.tri(pts[e], rings[e][k + 1], rings[e][k], col) : this.tri(pts[e], rings[e][k], rings[e][k + 1], col); }
  geo(g, col) { const q = g.index ? g.toNonIndexed() : g, a = q.attributes.position; for (let i = 0; i < a.count; i++) { this.p.push(a.getX(i), a.getY(i), a.getZ(i)); this.c.push(...col); } }
  done(deep = true) { // the lower it lies, the less light gets there
    const g = new THREE.BufferGeometry(); if (deep) for (let i = 0; i < this.p.length / 3; i++) { const k = 0.40 + 0.60 * Math.min(1, Math.max(0, (this.p[i * 3 + 1] + 0.95) / 0.70)) ** 1.3; for (let q = 0; q < 3; q++) this.c[i * 3 + q] *= k; }
    g.setAttribute('position', new THREE.Float32BufferAttribute(this.p, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(this.c, 3)); return toCreasedNormals(g, 0.7);
  }
}

const TONE = { west: { wall: 0x6d767d, top: 0x3d444a, rail: 0x4a5259, hood: 0x1f2326 }, east: { wall: 0x4a9297, top: 0x3c7b80, rail: 0x5b6b70, hood: 0x22282a }, glass: { wall: 0x565f68, top: 0x333a41, rail: 0x3c444b, hood: 0x1b1f22 } };
const SUIT = rgb(0x4a5f7a), PIPE = rgb(0xe08a1e), GLOVE = rgb(0x34393e), BOOT = rgb(0x101214);
function build(C) {
  const a = AF[C.id], cv = canopyOf(a), T = TONE[C.look], [, ey, es] = C.eye, c0 = a.canopy[0][0], c1 = a.canopy[a.canopy.length - 1][0], sill = (s) => { const q = cv(Math.min(c1 - 0.05, Math.max(c0 + 0.05, s))); return [q[2], q[1] - ey, q[3]]; }, S = new Shape(), wall = rgb(T.wall), top = rgb(T.top), rail = rgb(T.rail), hood = rgb(T.hood);
  const z0 = -Math.min(1.45, es - c0 - 0.12), z1 = Math.min(1.0, c1 - es - 0.35), hw = C.half, Z = (k) => z0 + (z1 - z0) * k;
  // walls, rails and side consoles
  for (const g of [1, -1]) {
    S.sheet(14, 4, (u, v) => { const z = Z(u), [w, y] = sill(es + z), k = v * v; return [g * (w * (0.985 - 0.10 * k)), y + 0.02 - v * 0.40, z]; }, wall); for (let i = 0; i < 5; i++) { const z = -0.42 + i * 0.17, [w, y] = sill(es + z); S.box(g * w * 0.955, y - 0.16 - (i % 2) * 0.03, z, 0.012, 0.085, 0.12, top, [0, 0, -g * 0.16]); for (let k = 0; k < 3; k++) S.box(g * w * 0.945, y - 0.14 - (i % 2) * 0.03, z - 0.035 + k * 0.035, 0.014, 0.014, 0.014, rgb(k === i % 3 ? 0xc98a1e : 0x14181a), [0, 0, -g * 0.16]); }
    S.tube(Array.from({ length: 15 }, (_, i) => { const z = Z(i / 14), [w, y] = sill(es + z); return [g * w * 0.975, y + 0.03, z]; }), 0.022, rail, 6);
    const x0 = Math.min(0.2, hw * 0.5), y = -0.545; S.sheet(8, 1, (u, v) => { const z = -0.5 + u * 0.95, w = sill(es + z)[0] * 0.9; return [g * (x0 + (w - x0) * v), y + v * 0.02, z]; }, top); S.quad([g * x0, y, -0.5], [g * x0, y, 0.45], [g * x0, y - 0.35, 0.45], [g * x0, y - 0.35, -0.5], top.map((q) => q * 0.8));
    let sd = g > 0 ? 7 : 23; const rnd = () => ((sd = (sd * 16807) % 2147483647) / 2147483647); for (let r = 0; r < 7; r++) for (let k = 0; k < 4; k++) { const z = -0.44 + r * 0.115, w = sill(es + z)[0] * 0.84, x = x0 + 0.035 + ((w - x0 - 0.06) * k) / 3, q = rnd(); if ((g < 0 && r > 1 && r < 5) || (g > 0 && C.stick === 'side' && r > 1 && r < 5)) continue; if (q < 0.35) S.tube([[g * x, y + 0.005, z], [g * x, y + 0.035, z]], 0.011, rgb(0x0d0f10), 7); else if (q < 0.8) { S.box(g * x, y + 0.006, z, 0.03, 0.006, 0.036, rgb(0x0c0e10)); S.box(g * x, y + 0.017, z, 0.008, 0.024, 0.01, rgb(q < 0.45 ? 0xc23a22 : 0xb9c1c4)); } else S.box(g * x, y + 0.008, z, 0.034, 0.012, 0.05, rgb(q < 0.9 ? 0x6d1d14 : 0x14181b)); }
  }
  S.quad([-0.45, -0.98, -1.2], [0.45, -0.98, -1.2], [0.45, -0.98, 0.5], [-0.45, -0.98, 0.5], rgb(0x08090a)); // floor
  // hood over the instruments, running forward into the windscreen
  const [pw, ph] = C.family === 'glass' ? [0.37, 0.305] : [0.315, 0.39], yp = -0.225, zp = -0.60, wide = (z) => Math.min(pw + 0.045, sill(es + z)[0] * 0.95), crown = (u) => 0.035 * (1 - (2 * u - 1) ** 2) - 0.05 * Math.abs(2 * u - 1) ** 4;
  S.sheet(12, 7, (u, v) => { const z = zp + 0.035 - v * (zp + 0.035 - Math.max(z0, -1.32)), w = wide(z); return [(2 * u - 1) * w, yp + 0.012 + crown(u) - v * v * 0.13, z]; }, hood); S.sheet(12, 1, (u, v) => { const w = wide(zp); return [(2 * u - 1) * w, yp + 0.012 + crown(u) - v * 0.022, zp + 0.035 + v * 0.004]; }, hood.map((q) => q * 1.9)); // rolled front edge
  for (const g of [1, -1]) { const w = wide(zp); const e = wide(Math.max(z0, zp - 0.5)); S.quad([g * w, yp - 0.042, zp + 0.035], [g * e, yp - 0.075, Math.max(z0, zp - 0.5)], [g * e * 0.98, yp - 0.5, Math.max(z0, zp - 0.5)], [g * w * 0.98, yp - 0.5, zp + 0.06], hood); S.quad([g * pw, yp, zp], [g * w, yp, zp + 0.01], [g * w, yp - ph - 0.05, zp + 0.1], [g * pw, yp - ph - 0.05, zp + 0.1], top); } S.quad([-pw, yp - ph, zp + 0.085], [pw, yp - ph, zp + 0.085], [pw * 0.6, yp - ph - 0.3, zp + 0.05], [-pw * 0.6, yp - ph - 0.3, zp + 0.05], top.map((q) => q * 0.7));
  // canopy frames: arches at the places where this airframe has them
  for (const b of a.bows || []) { const dz = b - es; if (dz < -1.5 || dz > 1.2) continue; const q = cv(b), n = 22, R = (k, dx) => Array.from({ length: n + 1 }, (_, i) => { const t = (i / n - 0.5) * Math.PI * 1.02; return [Math.sin(t) * q[2] * k, q[1] - ey + Math.cos(t) * q[3] * k, dz - 0.10 * Math.sin(Math.abs(t)) + dx]; }), A = R(0.995, -0.028), B = R(0.955, -0.022), D = R(0.955, 0.026), E = R(0.995, 0.03), fr = rgb(0x17191b); for (let i = 0; i < n; i++) { S.quad(A[i], A[i + 1], B[i + 1], B[i], fr); S.quad(B[i], B[i + 1], D[i + 1], D[i], fr.map((v) => v * 1.5)); S.quad(D[i], D[i + 1], E[i + 1], E[i], fr); } }
  if (C.family === 'dials') for (const g of [1, -1]) { const b = (a.bows || [])[0], q = b && cv(b), t = 0.72, z = Math.max(z0 - 0.15, c0 + 0.12 - es), e = sill(es + z); if (q && b < es) S.tube([[g * Math.sin(t) * q[2] * 0.97, q[1] - ey + Math.cos(t) * q[3] * 0.97, b - es - 0.05], [g * e[0] * 0.34, e[1] + e[2] * 0.25, z]], 0.016, rgb(0x1b1e20), 5); } // posts of the flat armoured windscreen
  // sight: two posts and a slanted glass (the glass itself is a separate mesh)
  if (C.hud) { S.box(0, yp + 0.055, zp - 0.10, 0.17, 0.045, 0.16, hood.map((q) => q * 1.4)); for (const g of [1, -1]) S.tube([[g * 0.09, yp + 0.05, zp - 0.05], [g * 0.092, yp + 0.315, zp - 0.18]], 0.0055, rgb(0x2a2e31), 5); S.tube([[-0.092, yp + 0.315, zp - 0.18], [0.092, yp + 0.315, zp - 0.18]], 0.004, rgb(0x2a2e31), 5); } else S.box(0, yp + 0.035, zp - 0.2, 0.05, 0.02, 0.09, hood.map((q) => q * 1.5));
  // seat and bulkhead behind, legs in front
  S.box(0, -0.02, 0.34, 0.21, 0.17, 0.07, rgb(0x3a4145)); S.box(0, -0.40, 0.36, 0.42, 0.50, 0.09, rgb(0x46504a)); for (const g of [1, -1]) { S.box(g * 0.195, -0.42, 0.28, 0.03, 0.62, 0.13, rgb(0x59626a)); S.box(g * 0.075, 0.075, 0.34, 0.05, 0.022, 0.03, rgb(0xd79a1e)); S.tube([[g * 0.07, -0.14, 0.30], [g * 0.085, -0.40, 0.27]], 0.014, rgb(0x6b7468), 5); }
  S.sheet(6, 4, (u, v) => { const z = 0.40 + u * (c1 - es - 0.55), [w, y] = sill(es + z); return [(2 * v - 1) * w * 0.97, y - 0.03 - 0.03 * (2 * v - 1) ** 2, z]; }, rgb(0x2a2f33)); S.quad([-hw, -0.34, 0.40], [hw, -0.34, 0.40], [hw, -0.98, 0.42], [-hw, -0.98, 0.42], rgb(0x1a1e20));
  for (const g of [1, -1]) { S.tube([[g * 0.10, -0.66, 0.16], [g * 0.135, -0.60, -0.12], [g * 0.165, -0.545, -0.40]], [0.10, 0.092, 0.074], SUIT, 10); S.ball(g * 0.168, -0.545, -0.42, 0.074, 0.07, 0.078, SUIT); S.tube([[g * 0.168, -0.56, -0.45], [g * 0.16, -0.78, -0.58], [g * 0.15, -0.97, -0.66]], [0.066, 0.06, 0.05], SUIT, 9); S.box(g * 0.15, -0.95, -0.74, 0.10, 0.08, 0.22, BOOT); S.tube([[g * 0.19, -0.615, 0.02], [g * 0.222, -0.545, -0.32]], 0.006, PIPE, 5); }
  S.box(0.158, -0.462, -0.30, 0.115, 0.012, 0.17, rgb(0x15181a), [0.17, 0, 0]); S.box(0.158, -0.454, -0.30, 0.10, 0.004, 0.15, rgb(0xd9d6c8), [0.17, 0, 0]); for (let i = 0; i < 6; i++) S.box(0.15, -0.4515 - i * 0.0036 + 0.009, -0.355 + i * 0.021, 0.06 + (i % 3) * 0.008, 0.002, 0.003, rgb(0x3c4044), [0.17, 0, 0]); // checklist on the knee
  const hand = (H, x, y, z, g) => { H.ball(x, y, z, 0.036, 0.046, 0.042, GLOVE); for (let i = 0; i < 4; i++) H.tube([[x - g * 0.03, y + 0.026 - i * 0.018, z + 0.012], [x - g * 0.034, y + 0.026 - i * 0.018, z - 0.034], [x - g * 0.004, y + 0.024 - i * 0.018, z - 0.048]], 0.0105, GLOVE, 6); H.tube([[x + g * 0.02, y + 0.03, z + 0.02], [x - g * 0.002, y + 0.052, z - 0.014]], 0.012, GLOVE, 6); H.box(x + g * 0.03, y + 0.01, z + 0.005, 0.012, 0.03, 0.05, PIPE); };
  // stick with the right hand, throttle with the left
  const K = new Shape(), side = C.stick === 'side', kx = side ? hw * 0.70 : 0, ky = side ? -0.45 : -0.50, kz = side ? -0.24 : -0.36; if (!side) K.tube([[0, -0.95, -0.30], [0, -0.60, -0.35]], [0.02, 0.014], rgb(0x1a1d1f), 7); else K.tube([[kx, -0.54, kz], [kx, ky - 0.04, kz]], 0.018, rgb(0x0c0e0f), 7); K.tube([[kx, ky - 0.075, kz + 0.01], [kx, ky + 0.03, kz - 0.005], [kx, ky + 0.062, kz - 0.02]], [0.017, 0.02, 0.024], rgb(0x0e1011), 9); K.ball(kx - 0.01, ky + 0.074, kz - 0.022, 0.008, 0.006, 0.008, rgb(0xd0301c), 7, 5); hand(K, kx + 0.028, ky - 0.008, kz + 0.022, 1); K.tube([[kx + 0.045, ky - 0.012, kz + 0.055], [kx + (side ? 0.0 : 0.15), ky - 0.06, kz + 0.30], [kx + (side ? -0.02 : 0.24), ky - 0.09, kz + 0.52]], [0.036, 0.05, 0.062], SUIT, 9);
  const Q = new Shape(), tx = -hw * 0.66; Q.box(tx, -0.50, -0.20, 0.02, 0.09, 0.03, rgb(0x15181a)); Q.box(tx, -0.445, -0.205, 0.062, 0.05, 0.085, rgb(0x0e1012)); hand(Q, tx - 0.008, -0.42, -0.185, -1); Q.tube([[tx - 0.02, -0.425, -0.145], [tx - 0.015, -0.47, 0.10], [tx + 0.02, -0.50, 0.32]], [0.036, 0.05, 0.062], SUIT, 9);
  // glass: the whole canopy from inside, and the slanted plate of the sight
  const P = [], N = []; { const n = 16, m = 14, G = []; for (let i = 0; i <= n; i++) for (let j = 0; j <= m; j++) { const s = c0 + 0.1 + (c1 - c0 - 0.3) * (i / n), q = cv(s), t = (j / m - 0.5) * Math.PI; G.push([Math.sin(t) * q[2] * 0.99, q[1] - ey + Math.cos(t) * q[3] * 0.99, s - es]); } for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) { const k = i * (m + 1) + j; for (const v of [k, k + 1, k + m + 2, k, k + m + 2, k + m + 1]) P.push(...G[v]); } } const glass = new THREE.BufferGeometry(); glass.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); glass.computeVertexNormals(); void N;
  const pane = new THREE.PlaneGeometry(0.178, 0.27).rotateX(-0.46).translate(0, yp + 0.19, zp - 0.115), plate = new THREE.PlaneGeometry(pw * 2, ph), lean = Math.atan2(0.085, ph); plate.rotateX(-lean).translate(0, yp - ph / 2, zp + 0.0425);
  return { body: S.done(), stick: K.done(), lever: Q.done(), glass, pane, plate, pivot: [kx, side ? -0.54 : -0.95, side ? kz : -0.30] };
}

// Depth inside is squeezed in front of everything else, so that the cockpit covers the jet's own skin without clearing the picture's depth.
const inside = (m, tag) => { const prev = m.onBeforeCompile; m.fog = false; m.onBeforeCompile = (s, r) => { if (prev) prev(s, r); s.vertexShader = s.vertexShader.replace('#include <project_vertex>', '#include <project_vertex>\ngl_Position.z=-0.998*gl_Position.w-0.0001;'); }; m.customProgramCacheKey = () => 'inside' + tag; return m; };
const GLASS_FS = `varying vec3 vN, vP; uniform float uK;\n${ATMOS}
  void main(){ vec3 n=normalize(vN), V=normalize(vP); float f=pow(1.0-abs(dot(n,V)),3.0), s=max(dot(reflect(V,n),uSunDir),0.0), h=pow(s,90.0)*0.5+pow(s,900.0)*2.5; vec3 r=skyLut(normalize(vec3(reflect(V,n).x,abs(reflect(V,n).y)+0.05,reflect(V,n).z))); float a=(0.025+0.20*f)*uK+min(h*0.5,0.5); if(a<0.004) discard; gl_FragColor=vec4(mix(r,uSunCol*2.0,clamp(h*1.5,0.0,1.0)),a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  }`;

export class Cockpit {
  constructor(id) {
    const C = (this.c = cockpitFor(id)), G = build(C), dark = atmosU.uDark.value, M = gfx.q >= 2 ? THREE.MeshStandardMaterial : THREE.MeshLambertMaterial; this.group = new THREE.Group(); this.t = 0; this.next = 0; this.head = new THREE.Vector3(); this.nod = 0; this.parts = [];
    const mat = inside(new M({ vertexColors: true, side: THREE.DoubleSide, emissive: new THREE.Color(0x24372c).multiplyScalar(0.10 + 0.35 * dark), ...(gfx.q >= 2 ? { roughness: 0.82, metalness: 0.05 } : {}) }), 'm' + gfx.q);
    const put = (g, m, o = this.group, order = 20) => { const k = new THREE.Mesh(g, m); k.frustumCulled = false; k.renderOrder = order; o.add(k); this.parts.push(g, m); return k; };
    put(G.body, mat); const at = (p) => { const o = new THREE.Group(); o.position.set(...p); this.group.add(o); return o; }, sh = (g, p) => g.translate(-p[0], -p[1], -p[2]); this.stick = at(G.pivot); put(sh(G.stick, G.pivot), mat, this.stick); this.lever = at([0, 0, 0]); put(G.lever, mat, this.lever);
    const [w, h] = SIZE[C.family]; this.cv = document.createElement('canvas'); this.cv.width = w; this.cv.height = h; this.ctx = this.cv.getContext('2d'); this.tex = new THREE.CanvasTexture(this.cv); this.tex.colorSpace = THREE.SRGBColorSpace; this.tex.anisotropy = 4; this.tex.generateMipmaps = false; this.tex.minFilter = THREE.LinearFilter; put(G.plate, inside(new THREE.MeshBasicMaterial({ map: this.tex, color: new THREE.Color().setScalar(1.25 - 0.45 * dark) }), 'p'), this.group, 21);
    const gl = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, uniforms: { ...atmosU, uK: { value: 1 } }, vertexShader: 'varying vec3 vN, vP; void main(){ vec4 w=modelMatrix*vec4(position,1.0); vN=mat3(modelMatrix)*normal; vP=w.xyz-cameraPosition; gl_Position=projectionMatrix*viewMatrix*w; gl_Position.z=-0.998*gl_Position.w-0.0001; }', fragmentShader: GLASS_FS });
    if (gfx.q >= 1) put(G.glass, gl, this.group, 30); if (C.hud) put(G.pane, inside(new THREE.MeshBasicMaterial({ color: 0x6dffb4, transparent: true, opacity: 0.055 - 0.04 * dark, depthWrite: false, side: THREE.DoubleSide }), 'g'), this.group, 31);
    this.group.traverse((o) => o.layers.set(1)); // the mirror in the water does not see it
  }
  // places the cockpit on the jet and returns where the pilot's eye is; g load and roll push the head about
  place(p, dt, out) {
    const C = this.c, k = Math.min(1, dt * 6), gl = THREE.MathUtils.clamp(p.gload || 1, -3, 9); this.head.x += (-p.cr * 0.030 - this.head.x) * k; this.head.y += (-(gl - 1) * 0.0055 - this.head.y) * k; this.head.z += ((p.ab ? 0.022 : 0) + Math.max(0, gl - 1) * 0.003 - this.head.z) * k;
    this.group.quaternion.copy(p.quat); this.group.position.set(0, C.eye[1], C.eye[2] - AF[C.id].L / 2).applyQuaternion(p.quat).add(p.pos); return out.copy(this.head).applyQuaternion(p.quat).add(this.group.position);
  }
  update(g, dt) {
    const p = g.player, C = this.c; this.t += dt; const r = C.stick === 'side' ? 0.10 : 0.16; this.stick.rotation.set(p.cp * r, 0, -p.cr * r); this.lever.position.z = 0.10 - (p.ab ? 0.2 : p.throttle * 0.14);
    if (this.t >= this.next) { this.next = this.t + (gfx.q >= 1 ? 0.1 : 0.2); drawPanel(this.ctx, C.family, LOOK[C.look], panelData(g), this.t); this.tex.needsUpdate = true; }
  }
  dispose() { if (this.group.parent) this.group.parent.remove(this.group); for (const x of this.parts) x.dispose(); this.tex.dispose(); }
}
