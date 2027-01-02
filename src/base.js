// The installation on the floor of the crater: pad, halls, cooling towers, blast doors in the wall, lights. A few merged meshes.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { patchAtmos } from './gfx.js';
import { CRATER, volcano } from './volcano.js';

const SCALE = 1.35;
const ringPos = (r, deg) => [Math.sin((deg * Math.PI) / 180) * r, Math.cos((deg * Math.PI) / 180) * r]; // 0 = the side the gorge comes from

export function craterBase() {
  let parts = {}; const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), E = new THREE.Euler(), P = new THREE.Vector3(), ONE = new THREE.Vector3(1, 1, 1);
  const put = (k, g, x, y, z, ry = 0, rx = 0) => { const n = g.index ? g.toNonIndexed() : g; n.applyMatrix4(M.compose(P.set(x, y, z), Q.setFromEuler(E.set(rx, ry, 0, 'YXZ')), ONE)); n.deleteAttribute('uv'); (parts[k] = parts[k] || []).push(n); };
  const box = (k, w, h, d, x, y, z, ry, rx) => put(k, new THREE.BoxGeometry(w, h, d), x, y, z, ry, rx);
  const flat = (k, g, y, x = 0, z = 0, ry = 0) => put(k, g.rotateX(-Math.PI / 2), x, y, z, ry);

  put('conc', new THREE.CylinderGeometry(170, 174, 2.4, 40), 0, 1.2, 0); flat('road', new THREE.RingGeometry(298, 318, 56), 0.8); flat('line', new THREE.RingGeometry(150, 152.5, 48), 2.6);
  for (const a of [45, 135, 225, 315]) { const [x, z] = ringPos(236, a); box('road', 15, 1, 134, x, 0.5, z, (a * Math.PI) / 180); }
  // reactor halls either side of the core, with pipes
  for (const s of [-1, 1]) {
    box('hall', 40, 20, 92, s * 104, 12, -10); box('conc', 44, 2, 96, s * 104, 23, -10); box('dark', 1, 9, 12, s * 83.4, 6, 14); for (let i = 0; i < 4; i++) put('metal', new THREE.CylinderGeometry(2.6, 2.6, 15, 8), s * 104, 31, -40 + i * 21);
    for (const y of [5, 9, 13]) put('metal', new THREE.CylinderGeometry(1.1, 1.1, 54, 6).rotateZ(Math.PI / 2), s * 58, y, -22 + y);
    for (const y of [9, 15.5]) for (const q of [-1, 1]) box('lamp', 0.5, 1.5, 78, s * 104 + q * 20.2, y, -10);
  }
  // cooling towers
  const prof = []; for (let i = 0; i <= 10; i++) { const t = i / 10; prof.push(new THREE.Vector2(13.5 + 11 * Math.pow(1 - t, 2.2) + 2.2 * Math.max(0, t - 0.75) * 4 * 0.5, t * 58)); } const steam = [];
  for (const a of [72, 100, 260, 288]) { const [x, z] = ringPos(245, a); put('conc', new THREE.LatheGeometry(prof, 22), x, 0, z); put('dark', new THREE.CircleGeometry(13.2, 18).rotateX(-Math.PI / 2), x, 55, z); steam.push([x, 60, z]); box('red', 3, 3, 3, x + 14, 58, z); }
  // stores, quarters, landing pad, masts
  for (const [a, r, w] of [[150, 255, 44], [162, 345, 30], [176, 350, 30], [190, 345, 30], [30, 350, 26], [330, 350, 26], [118, 365, 34], [242, 365, 34]]) { const [x, z] = ringPos(r, a), ry = (a * Math.PI) / 180; box('hall', w, 8, 15, x, 4, z, ry); box('dark', w + 2, 1, 17, x, 8.5, z, ry); const [lx, lz] = ringPos(r - 7.8, a); box('lamp', w * 0.7, 1.2, 0.5, lx, 5, lz, ry); }
  { const [x, z] = ringPos(240, 208); put('conc', new THREE.CylinderGeometry(24, 24, 1.6, 28), x, 0.8, z); flat('line', new THREE.RingGeometry(18, 20, 28), 1.8, x, z); box('line', 2.2, 0.3, 17, x - 5, 1.75, z); box('line', 2.2, 0.3, 17, x + 5, 1.75, z); box('line', 9, 0.3, 2.2, x, 1.75, z); }
  for (const a of [12, 128, 232, 348]) { const [x, z] = ringPos(390, a); put('metal', new THREE.CylinderGeometry(0.5, 1.5, 52, 5), x, 26, z); box('beacon', 2.6, 2.6, 2.6, x, 53, z); }
  // lamps along the roads
  for (let a = 0; a < 360; a += 12) { const [x, z] = ringPos(325, a); put('metal', new THREE.CylinderGeometry(0.25, 0.25, 9, 4), x, 4.5, z); box('lamp', 2, 1, 2, x, 9.2, z); } for (let a = 0; a < 360; a += 20) { const [x, z] = ringPos(163, a); box('lamp', 1.6, 1.2, 1.6, x, 3, z); }
  const pad = parts; parts = {}; // the doors keep their place in the wall when the rest is scaled up
  // blast doors cut into the crater wall
  for (const a of [140, 180, 220]) { const [x, z] = ringPos(735, a), y = volcano(CRATER.x + x, CRATER.z + z, 950) - CRATER.floor, ry = (a * Math.PI) / 180; box('conc', 62, 36, 60, x, y + 12, z, ry); const f = (r, k, w, h, d, yy) => { const [fx, fz] = ringPos(735 - r, a); box(k, w, h, d, fx, y + yy, fz, ry); }; f(30.3, 'dark', 40, 22, 1, 11); f(31, 'metal', 1.4, 22, 1, 11); f(31, 'lamp', 34, 1.4, 1, 24.5); for (const s of [-1, 1]) { const [dx, dz] = ringPos(1, a + 90); const [fx, fz] = ringPos(735 - 31, a); box('red', 2, 22, 1, fx + dx * s * 22, y + 11, fz + dz * s * 22, ry); } const [rx, rz] = ringPos(565, a); box('road', 20, 1, 290, rx, 0.45, rz, ry); }
  const group = new THREE.Group(), lam = (c) => patchAtmos(new THREE.MeshLambertMaterial({ color: c }), 'base', true), glow = (c, k) => patchAtmos(new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(k) }), 'basel', true);
  const mats = { conc: lam(0x8b8a84), hall: lam(0x626b70), metal: lam(0xa4abb0), dark: lam(0x1d2023), road: lam(0x5c5b58), line: lam(0xe8e4d4), red: lam(0xa8322a), lamp: glow(0xffc070, 3.2), beacon: glow(0xff3020, 4) };
  for (const [set, k2] of [[pad, SCALE], [parts, 1]]) for (const [k, list] of Object.entries(set)) { const mesh = new THREE.Mesh(mergeGeometries(list), mats[k]); mesh.scale.setScalar(k2); group.add(mesh); }
  group.position.set(CRATER.x, CRATER.floor, CRATER.z); group.updateMatrixWorld(true);
  return { group, steam: steam.map(([a, b, c]) => new THREE.Vector3(a * SCALE + CRATER.x, b * SCALE + CRATER.floor, c * SCALE + CRATER.z)), off() { mats.lamp.color.setRGB(0.05, 0.04, 0.03); } };
}
