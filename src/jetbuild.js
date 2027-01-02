// Turns an airframe definition (airframes.js) into geometry: lofted bodies, airfoil wings, open intakes,
// petalled nozzles, glazed cockpits and stores. Shapes are cached per aircraft and level of detail.
import * as THREE from 'three';
import { mergeGeometries, toCreasedNormals } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { AF, MOVES, wingLayout, rudderLayout } from './airframes.js';

// atlas layout (fractions of texture height): wings from above, body unwrapped, tunnels unwrapped, fins + tail
export const REG = { wing: [0, 0.4], body: [0.4, 0.66], nac: [0.66, 0.78], fin: [0.78, 1] };
const lerp = (a, b, t) => a + (b - a) * t;
// monotone cubic interpolation: smooth curves without overshoot between the measured stations
function curve(xs, ys) {
  const n = xs.length, d = [], m = [];
  for (let i = 0; i < n - 1; i++) d.push((ys[i + 1] - ys[i]) / (xs[i + 1] - xs[i] || 1e-6));
  m.push(d[0]); for (let i = 1; i < n - 1; i++) m.push(d[i - 1] * d[i] <= 0 ? 0 : (2 * d[i - 1] * d[i]) / (d[i - 1] + d[i])); m.push(d[n - 2]);
  return (x) => { let i = 0; while (i < n - 2 && x > xs[i + 1]) i++; const h = xs[i + 1] - xs[i] || 1e-6, t = Math.min(1, Math.max(0, (x - xs[i]) / h)), t2 = t * t, t3 = t2 * t; return (2 * t3 - 3 * t2 + 1) * ys[i] + (t3 - 2 * t2 + t) * h * m[i] + (-2 * t3 + 3 * t2) * ys[i + 1] + (t3 - t2) * h * m[i + 1]; };
}
// cross-section functions along a loft: columns are [s, x, y, w, up, dn, nt, nb]
export function loftOf(rows) { const xs = rows.map((r) => r[0]), c = []; for (let k = 1; k < 8; k++) c.push(curve(xs, rows.map((r) => r[k]))); return (s) => c.map((f) => f(s)); }
export const bodyRows = (b) => b.map((r) => [r[0], 0, r[1], r[2], r[3], r[4], r[5] || 2, r[6] || 2]);
export const nacRows = (n) => n.sec.map((r) => [r[0], n.x + r[1], r[2], r[3], r[4], r[5], r[6] || 2, r[7] || 2]);
const sp = (v, e) => Math.sign(v) * Math.pow(Math.abs(v), e);
export function ringPoint(q, a) { // a: 0 = top, PI/2 = right, PI = bottom
  const sn = Math.sin(a), cs = Math.cos(a), top = cs >= 0, n = top ? q[5] : q[6];
  return [q[0] + q[2] * sp(sn, 2 / n), q[1] + (top ? q[3] : q[4]) * sp(cs, 2 / n)];
}
export function wingAt(st, x) { let i = 0; while (i < st.length - 2 && x > st[i + 1][0]) i++; const a = st[i], b = st[i + 1], t = Math.min(1, Math.max(0, (x - a[0]) / (b[0] - a[0] || 1e-6))); return a.map((v, k) => lerp(v, b[k], t)); }
const foil = (x) => 5 * (0.2969 * Math.sqrt(x) - 0.126 * x - 0.3516 * x * x + 0.2843 * x * x * x - 0.1036 * x * x * x * x); // half thickness, peaks at 0.5

class Builder {
  constructor(L) { this.L = L; this.g = {}; this.log = []; this.replay = null; }
  // adds a mesh part; closed shapes are flipped automatically if they come out inside-out (a second pose of the same part replays the first decision)
  add(group, P, I, U, C, flip) {
    let vol = 0; for (let i = 0; i < I.length; i += 3) { const a = I[i] * 3, b = I[i + 1] * 3, c = I[i + 2] * 3; vol += P[a] * (P[b + 1] * P[c + 2] - P[b + 2] * P[c + 1]) + P[a + 1] * (P[b + 2] * P[c] - P[b] * P[c + 2]) + P[a + 2] * (P[b] * P[c + 1] - P[b + 1] * P[c]); }
    if (flip === undefined) flip = this.replay ? this.replay.shift() : vol < 0; this.log.push(flip);
    const n = I.length, pos = new Float32Array(n * 3), uv = new Float32Array(n * 2), col = new Float32Array(n * 3).fill(1), h = this.L / 2;
    for (let i = 0; i < n; i++) { const k = I[flip ? i - (i % 3) + [0, 2, 1][i % 3] : i]; pos[i * 3] = P[k * 3]; pos[i * 3 + 1] = P[k * 3 + 1]; pos[i * 3 + 2] = P[k * 3 + 2] - h; if (U) { uv[i * 2] = U[k * 2]; uv[i * 2 + 1] = 1 - U[k * 2 + 1]; } if (C) { col[i * 3] = C[k * 3]; col[i * 3 + 1] = C[k * 3 + 1]; col[i * 3 + 2] = C[k * 3 + 2]; } }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); g.setAttribute('color', new THREE.BufferAttribute(col, 3));
    (this.g[group] = this.g[group] || []).push(g);
  }
  // grid of points f(i,j) -> [x, y, s], uv(i,j), optional colour
  grid(group, ni, nj, f, uvf, colf) {
    const P = [], U = [], C = [], I = [];
    for (let i = 0; i <= ni; i++) for (let j = 0; j <= nj; j++) { const p = f(i, j); P.push(p[0], p[1], p[2]); if (uvf) U.push(...uvf(i, j)); if (colf) C.push(...colf(i, j)); }
    for (let i = 0; i < ni; i++) for (let j = 0; j < nj; j++) { const a = i * (nj + 1) + j, b = a + 1, c = a + nj + 1, d = c + 1; I.push(a, c, b, b, c, d); }
    this.add(group, P, I, uvf && U, colf && C);
  }
  loft(group, rows, o) { // o: seg, rings, mirror, reg [v0, v1], s0/s1 for u, shift(a, q, s) for raked mouths
    const f = loftOf(rows), S = [], s0 = rows[0][0], s1 = rows[rows.length - 1][0];
    for (let i = 0; i <= o.rings; i++) S.push(s0 + (s1 - s0) * (i / o.rings)); for (const r of rows) if (!S.some((v) => Math.abs(v - r[0]) < 0.04)) S.push(r[0]); S.sort((a, b) => a - b);
    const Q = S.map(f), sg = o.mirror ? -1 : 1, N = o.seg, u0 = o.u0 === undefined ? s0 : o.u0, u1 = o.u1 === undefined ? s1 : o.u1;
    this.grid(group, S.length - 1, N, (i, j) => { const a = (j / N) * Math.PI * 2, p = ringPoint(Q[i], a); return [sg * p[0], p[1], S[i] + (o.shift ? o.shift(a, Q[i], S[i]) : 0)]; },
      o.reg && ((i, j) => { const t = j / N, v = t <= 0.5 ? t * 2 : 2 - t * 2; return [(S[i] - u0) / (u1 - u0), lerp(o.reg[0], o.reg[1], 0.01 + v * 0.98)]; }), o.col && ((i) => o.col(S[i])));
  }
  cap(group, q, s, seg, sg = 1, shift) { const P = [sg * q[0], q[1], s], I = [], U = [0.5, 0.5]; for (let j = 0; j < seg; j++) { const a = (j / seg) * Math.PI * 2, p = ringPoint(q, a); P.push(sg * p[0], p[1], s + (shift ? shift(a, q, s) : 0)); U.push(0.5, 0.5); I.push(0, 1 + j, 1 + ((j + 1) % seg)); } this.add(group, P, I, U); }
  // wing-like surface; place(x, h, s) maps span / thickness / chord to space
  foil(group, st, nc, place, uvf) {
    const n = nc * 2, c = []; for (let k = 0; k <= nc; k++) c.push(0.5 - 0.5 * Math.cos((Math.PI * k) / nc));
    this.grid(group, st.length - 1, n, (i, j) => { const r = st[i], up = j <= nc, x = up ? c[nc - j] : c[j - nc]; return place(r, (up ? 1 : -1) * foil(x) * r[r.length - 1], lerp(r[1], r[2], x)); }, uvf && ((i, j) => { const up = j <= nc, x = up ? c[nc - j] : c[j - nc]; return uvf(st[i], lerp(st[i][1], st[i][2], x), up); }));
    const r = st[st.length - 1], P = [], I = [], U = []; // tip cap
    for (let j = 0; j <= nc; j++) for (const e of [1, -1]) { P.push(...place(r, e * foil(c[j]) * r[r.length - 1], lerp(r[1], r[2], c[j]))); U.push(...(uvf ? uvf(r, lerp(r[1], r[2], c[j]), true) : [0, 0])); }
    for (let j = 0; j < nc; j++) I.push(j * 2, j * 2 + 1, j * 2 + 2, j * 2 + 1, j * 2 + 3, j * 2 + 2);
    this.add(group, P, I, U);
  }
  // Part of an airfoil surface between the chord fractions in cs. Used to cut hinged surfaces out of a wing or fin:
  // the fixed part ends in a wall at the hinge, the moving part starts with a rounded nose centred on the hinge line.
  slice(group, rows, cs, place, uvf, o = {}) {
    const n = cs.length - 1, sec = (r) => {
      const T = (c) => foil(c) * r[r.length - 1], S = (c) => lerp(r[1], r[2], c), p = []; for (let k = n; k >= 0; k--) p.push([T(cs[k]), S(cs[k])]);
      if (o.nose) { const h = T(cs[0]), s = S(cs[0]); for (let a = 1; a < 6; a++) p.push([h * Math.cos((Math.PI * a) / 6), s - h * Math.sin((Math.PI * a) / 6)]); }
      for (let k = cs[0] === 0 ? 1 : 0; k <= n; k++) p.push([-T(cs[k]), S(cs[k])]);
      return p;
    };
    const Q = rows.map(sec), m = Q[0].length, P = [], U = [], I = [], wall = cs[n] < 1;
    rows.forEach((r, i) => Q[i].forEach(([t, s], j) => { P.push(...place(r, t, s)); U.push(...uvf(r, s, j <= n)); }));
    const J = m - 1 + (wall ? 1 : 0); for (let i = 0; i < rows.length - 1; i++) for (let j = 0; j < J; j++) { const a = i * m + j, b = i * m + ((j + 1) % m), c = a + m, d = b + m; I.push(a, c, b, b, c, d); }
    // outward = the side the thickness points to on the upper surface
    const v = (k) => [P[k * 3], P[k * 3 + 1], P[k * 3 + 2]], A = v(1), E = v(1 + m), F = v(2), e1 = E.map((x, k) => x - A[k]), e2 = F.map((x, k) => x - A[k]), nr = [e1[1] * e2[2] - e1[2] * e2[1], e1[2] * e2[0] - e1[0] * e2[2], e1[0] * e2[1] - e1[1] * e2[0]];
    const hi = place(rows[0], 1, Q[0][1][1]), lo = place(rows[0], -1, Q[0][1][1]), flip = nr[0] * (hi[0] - lo[0]) + nr[1] * (hi[1] - lo[1]) + nr[2] * (hi[2] - lo[2]) < 0;
    this.add(group, P, I, U, null, flip);
    for (const [on, i] of [[o.ribA, 0], [o.ribB, rows.length - 1]]) if (on) { const p = [], u = [], x = []; Q[i].forEach(([t, s]) => { p.push(...place(rows[i], t, s)); u.push(...uvf(rows[i], s, true)); }); for (let j = 0; j < Math.floor(m / 2); j++) x.push(j, j + 1, m - 1 - j, j + 1, m - 2 - j, m - 1 - j); this.add(group, p, x, u, null, false); }
  }
  // a wing or fin with its hinged surfaces cut out; returns the hinge line of each one
  cut(group, st, parts, nc, place, uvf) {
    const cos = []; for (let k = 0; k <= nc; k++) cos.push(0.5 - 0.5 * Math.cos((Math.PI * k) / nc));
    const cs = [...cos.filter((c) => c === 0 || c === 1 || !parts.some((p) => Math.abs(p.f - c) < 0.03)), ...new Set(parts.map((p) => p.f))].sort((a, b) => a - b);
    const span = (x0, x1) => [wingAt(st, x0), ...st.filter((r) => r[0] > x0 + 1e-3 && r[0] < x1 - 1e-3), wingAt(st, x1)], x0 = st[0][0], x1 = st[st.length - 1][0], out = []; let at = x0;
    for (const p of parts) {
      if (p.a > at + 1e-3) this.slice(group, span(at, p.a), cs, place, uvf, { ribA: at > x0, ribB: 1 });
      this.slice(group, span(p.a, p.b), cs.filter((c) => c <= p.f), place, uvf);
      this.slice('skin@' + p.name, span(p.a, p.b), cs.filter((c) => c >= p.f), place, uvf, { nose: 1, ribA: 1, ribB: 1 });
      const h = (x) => { const r = wingAt(st, x); return place(r, 0, lerp(r[1], r[2], p.f)); }; out.push({ ...p, p0: h(p.a), p1: h(p.b) }); at = p.b;
    }
    this.slice(group, span(at, x1), cs, place, uvf, { ribA: at > x0, ribB: 1 });
    return out;
  }
  box(group, x0, x1, y0, y1, s0, s1, col) { const g = new THREE.BoxGeometry(x1 - x0, y1 - y0, s1 - s0).toNonIndexed(), p = g.attributes.position, P = [], I = [], C = []; for (let i = 0; i < p.count; i++) { P.push(p.getX(i) + (x0 + x1) / 2, p.getY(i) + (y0 + y1) / 2, p.getZ(i) + (s0 + s1) / 2); I.push(i); if (col) C.push(...col); } this.add(group, P, I, null, col && C); }
  tube(group, prof, x, y, seg, col, sx = 1, sy = 1) { this.grid(group, prof.length - 1, seg, (i, j) => { const a = (j / seg) * Math.PI * 2; return [x + Math.sin(a) * prof[i][1] * sx, y + Math.cos(a) * prof[i][1] * sy, prof[i][0]]; }, null, col && ((i) => (typeof col === 'function' ? col(i) : col))); }
  done() { const out = {}; for (const [k, list] of Object.entries(this.g)) { const m = mergeGeometries(list), b = k.split('@')[0]; out[k] = b === 'dark' || b === 'glow' ? (m.computeVertexNormals(), m) : toCreasedNormals(m, 0.62); } return out; }
}

// One engine nozzle. tag puts it in its own movable group; k scales the exit (petals close at cruise and open with the afterburner).
function nozzle(B, n, x, tag, k, hi, seg, tvc) {
  const G = (g) => (tag ? `${g}@${tag}` : g), len = n.s1 - n.s0;
  if (n.kind === '2d') { // rectangular nozzle: upper and lower wedge flaps
    const w = n.r0 * 0.96, h0 = n.h0, h1 = n.h1 * k;
    B.loft(G('metal'), [[n.s0 - 0.35, x, n.y, w * 1.05, h0 * 1.08, h0 * 1.08, 9, 9], [n.s0 + len * 0.45, x, n.y, w, h0 * 0.8, h0 * 0.8, 10, 10], [n.s1, x, n.y, n.r1 * 0.96, h1, h1, 12, 12]], { seg: 24, rings: 6, col: (s) => { const q = (s - n.s0) / len; return [0.42 - q * 0.12, 0.42 - q * 0.13, 0.44 - q * 0.12]; } });
    B.loft(G('dark'), [[n.s0 - 0.2, x, n.y, w * 0.9, h0 * 0.7, h0 * 0.7, 9, 9], [n.s1 + 0.005, x, n.y, n.r1 * 0.9, h1 * 0.84, h1 * 0.84, 12, 12]], { seg: 24, rings: 1, col: () => [0.07, 0.06, 0.06] });
    B.cap(G('glow'), [x, n.y, w * 0.8, n.h1 * 0.7, n.h1 * 0.7, 9, 9], n.s0 + len * 0.35, 16);
    return;
  }
  const N = n.kind === 'serr' ? 15 : 18, sub = hi ? 3 : 1, burnt = (q) => [0.40 - q * 0.20, 0.36 - q * 0.19, 0.35 - q * 0.15], r1 = Math.min(n.r0 * 0.98, n.r1 * k), tooth = n.kind === 'serr' ? 0.14 : 0;
  if (tvc) { const p = []; for (let i = 0; i <= 6; i++) { const f = lerp(-1.05, 0.05, i / 6); p.push([n.s0 + n.r0 * 0.985 * Math.sin(f), n.r0 * 0.985 * Math.cos(f)]); } B.tube(G('metal'), p, x, n.y, seg, (i) => [0.36 - i * 0.012, 0.33 - i * 0.012, 0.32 - i * 0.01]); } // ball joint keeps the gap closed as the nozzle swivels
  for (let q = 0; q < N; q++) { const a0 = ((q + 0.05) / N) * 6.28319, a1 = ((q + 0.95) / N) * 6.28319;
    B.grid(G('metal'), 4, sub * 2, (i, j) => { const f = i / 4, t = lerp(a0, a1, j / (sub * 2)), r = lerp(n.r0 * 0.985, r1, Math.pow(f, 1.35)) + (q % 2 ? 0.012 : 0), ed = 1 - Math.abs((j / (sub * 2)) * 2 - 1); return [x + Math.sin(t) * r, n.y + Math.cos(t) * r, n.s0 + f * len + (i === 4 ? tooth * (ed - 0.5) : 0)]; }, null, (i, j) => { const c = burnt(i / 4), e = j === 0 || j === sub * 2 ? 0.55 : 1; return [c[0] * e, c[1] * e, c[2] * e]; }); }
  B.tube(G('dark'), [[n.s1 - 0.01, r1 * 0.965], [n.s1 - len * 0.45, lerp(n.r0 * 0.86, r1, 0.45) * 0.93], [n.s0 - 0.25, n.r0 * 0.86]], x, n.y, seg, (i) => [[0.16, 0.13, 0.12], [0.08, 0.06, 0.055], [0.03, 0.025, 0.025]][i]);
  B.cap(G('dark'), [x, n.y, n.r0 * 0.86, n.r0 * 0.86, n.r0 * 0.86, 2, 2], n.s0 - 0.24, seg);
  B.grid(G('glow'), 1, seg, (i, j) => { const t = (j / seg) * 6.28319, r = n.r0 * (i ? 0.74 : 0.42); return [x + Math.sin(t) * r, n.y + Math.cos(t) * r, n.s0 - 0.2]; });
}

function store(B, kind, x, y, s, hi) { // y = attachment height
  const D = { aam: [2.9, 0.075], bvr: [3.6, 0.1], agm: [2.4, 0.15], bomb: [2.1, 0.19], tank: [4.8, 0.32], tip: [2.9, 0.075] }[kind], [len, r] = D, seg = hi ? 10 : 6, tip = kind === 'tip', py = tip ? y : y - (kind === 'tank' ? 0.62 : 0.34) - r * 0.4, a = s - len * 0.5;
  const blunt = kind === 'tank' ? [[0, 0.01], [0.12, 0.45], [0.3, 0.92], [0.42, 1], [0.66, 1], [0.88, 0.55], [1, 0.04]] : kind === 'bomb' ? [[0, 0.02], [0.06, 0.45], [0.2, 0.95], [0.5, 1], [0.78, 0.62], [1, 0.3]] : [[0, 0.05], [0.03, 0.5], [0.09, 0.9], [0.15, 1], [0.99, 1], [1, 0.7]];
  B.tube('store', blunt.map(([f, k]) => [a + f * len, r * k]), x, py, seg, kind === 'bomb' ? [0.32, 0.36, 0.28] : kind === 'agm' ? [0.62, 0.64, 0.6] : [0.86, 0.88, 0.9]);
  const fin = (f0, f1, h) => { for (let k = 0; k < 4; k++) { const t = Math.PI / 4 + (k * Math.PI) / 2, cx = Math.cos(t), cy = Math.sin(t); B.add('store', [x + cx * r * 0.8, py + cy * r * 0.8, a + f0 * len, x + cx * (r + h), py + cy * (r + h), a + lerp(f0, f1, 0.72) * len, x + cx * (r + h), py + cy * (r + h), a + f1 * len, x + cx * r * 0.8, py + cy * r * 0.8, a + f1 * len], [0, 1, 2, 0, 2, 3], null, new Array(4).fill(kind === 'bomb' ? [0.3, 0.33, 0.27] : [0.75, 0.77, 0.8]).flat()); } };
  if (kind === 'aam' || kind === 'tip') { fin(0.13, 0.22, 0.17); fin(0.86, 1, 0.24); } else if (kind === 'bvr') { fin(0.45, 0.58, 0.2); fin(0.88, 0.99, 0.2); } else if (kind === 'agm') fin(0.55, 0.98, 0.22); else fin(0.84, 1, kind === 'tank' ? 0.26 : 0.16);
  if (!tip) B.box('store', x - 0.05, x + 0.05, py + r * 0.8, y + 0.06, s - (kind === 'tank' ? 1.1 : 0.7), s + (kind === 'tank' ? 1.2 : 0.8), [0.6, 0.63, 0.66]);
}

// Seat, pilot and instrument hood at distance s behind the nose. Close up with visor, mask, hose, harness and arms; from afar a helmet, shoulders and a headrest.
function crew(B, s, cf, hi, k) {
  const q = cf(s), y0 = q[1], h = q[3], X = Math.min(1, q[2] / 0.42), HEL = [0.74, 0.76, 0.75], AMB = [0.72, 0.33, 0.04], SUIT = [0.085, 0.115, 0.17], VEST = [0.10, 0.12, 0.075], DK = [0.025, 0.027, 0.03], y = y0 + h * 0.60;
  const ell = (g, cx, cy, cs, rx, ry, rs, col, a0 = 0, a1 = Math.PI * 2, e0 = -Math.PI / 2, e1 = Math.PI / 2, n = hi ? 12 : 7, m = hi ? 9 : 5) => B.grid(g, n, m, (i, j) => { const a = a0 + ((a1 - a0) * i) / n, e = e0 + ((e1 - e0) * j) / m; return [cx + Math.sin(a) * Math.cos(e) * rx, cy + Math.sin(e) * ry, cs - Math.cos(a) * Math.cos(e) * rs]; }, null, typeof col === 'function' ? col : () => col);
  const limb = (P, r, col, seg = 7) => B.grid('cock', P.length - 1, seg, (i, j) => { const A = P[Math.max(0, i - 1)], C = P[Math.min(P.length - 1, i + 1)], d = [C[0] - A[0], C[1] - A[1], C[2] - A[2]], l = Math.hypot(...d), t = d.map((v) => v / l), u = Math.abs(t[1]) > 0.9 ? [1, 0, 0] : [0, 1, 0], b = [t[1] * u[2] - t[2] * u[1], t[2] * u[0] - t[0] * u[2], t[0] * u[1] - t[1] * u[0]], bl = Math.hypot(...b), v = b.map((w) => w / bl), c = [t[1] * v[2] - t[2] * v[1], t[2] * v[0] - t[0] * v[2], t[0] * v[1] - t[1] * v[0]], a = (j / seg) * Math.PI * 2; return [0, 1, 2].map((w) => P[i][w] + (v[w] * Math.cos(a) + c[w] * Math.sin(a)) * r[i]); }, null, () => col);
  ell('cock', 0, y, s - 0.02, 0.135, 0.15, 0.158, (i, j) => (hi && (i === 0 || i === 12 || i === 6) && j > 4 ? AMB : HEL)); // helmet, amber stripe over the crown
  ell('visor', 0, y + 0.005, s - 0.03, 0.143, 0.15, 0.166, [1, 1, 1], -1.15, 1.15, -0.32, 0.62, hi ? 8 : 4, hi ? 4 : 2);
  ell('cock', 0, y - 0.30, s + 0.05, 0.215 * X, 0.19, 0.13, VEST); B.box('cock', -0.105, 0.105, y - 0.10, y + 0.13, s + 0.16, s + 0.25, [0.09, 0.10, 0.10]); B.box('cock', -0.19 * X, 0.19 * X, y0 - 0.1, y - 0.12, s + 0.17, s + 0.30, [0.07, 0.08, 0.075]);
  if (hi) {
    ell('cock', 0, y - 0.075, s - 0.145, 0.052, 0.058, 0.058, DK); limb([[0.01, y - 0.11, s - 0.17], [0.05, y - 0.19, s - 0.15], [0.09, y - 0.30, s - 0.08]], [0.016, 0.016, 0.016], [0.06, 0.06, 0.055], 6);
    for (const g of [1, -1]) { limb([[g * 0.17 * X, y - 0.22, s + 0.05], [g * 0.235 * X, y - 0.34, s - 0.02], [g * 0.23 * X, y - 0.44, s - 0.20]], [0.066, 0.06, 0.05], SUIT); B.box('cock', g * 0.075 - 0.02, g * 0.075 + 0.02, y - 0.38, y - 0.15, s - 0.095, s - 0.06, [0.16, 0.17, 0.10]); B.box('cock', g * 0.075 - 0.016, g * 0.075 + 0.016, y - 0.26, y - 0.235, s - 0.105, s - 0.09, AMB); B.box('cock', g * 0.06 - 0.025, g * 0.06 + 0.025, y + 0.13, y + 0.155, s + 0.18, s + 0.215, AMB); } // arms, harness with buckles, ejection handles
  } else B.box('cock', -0.22 * X, 0.22 * X, y - 0.36, y - 0.20, s - 0.06, s + 0.14, SUIT);
  const f = cf(s - 0.62), w = Math.min(q[2] * 0.78, f[2] * 0.95), top = Math.min(y0 + h * 0.34, f[1] + f[3] * 0.62); B.grid('cock', hi ? 8 : 4, 2, (i, j) => { const u = (i / (hi ? 8 : 4)) * 2 - 1; return [u * w, top - 0.05 * u * u * u * u - (j === 2 ? 0.16 : 0) - (j === 0 ? 0.07 : 0), s - 0.52 - (j === 0 ? 0.42 : 0)]; }, null, () => [0.022, 0.024, 0.027]); // hood over the instruments
  if (hi && !k) { const g0 = [0.05, 0.055, 0.06]; for (const g of [1, -1]) limb([[g * 0.085, top - 0.01, s - 0.62], [g * 0.085, top + 0.13, s - 0.70]], [0.007, 0.006], g0, 5); limb([[-0.085, top + 0.13, s - 0.70], [0.085, top + 0.13, s - 0.70]], [0.005, 0.005], g0, 5); } // sight frame
}

const CACHE = {};
export function airframe(id, hi) {
  const key = id + (hi ? 'H' : 'L'); if (CACHE[key]) return CACHE[key];
  const a = AF[id], L = a.L, B = new Builder(L), seg = hi ? 32 : 18, big = a.big ? 1 : 0, nc = hi ? 9 : 5, h2 = L / 2;
  const bf = loftOf(bodyRows(a.body)), hs = Math.max(...a.wing.map((r) => r[0]), ...(a.swing ? a.swing.st.map((r) => r[0]) : [0]));
  // --- body
  B.loft('skin', bodyRows(a.body), { seg, rings: hi ? 46 : 22, reg: REG.body, u0: 0, u1: L });
  if (a.openNose) { const q = bf(0), inn = q.slice(); inn[2] *= 0.9; inn[3] *= 0.9; inn[4] *= 0.9; B.loft('dark', [[0, ...inn], [1.1, ...inn.map((v, k) => (k > 1 && k < 5 ? v * 0.8 : v))]], { seg, rings: 2 }); B.grid('skin', 1, seg, (i, j) => { const p = ringPoint(i ? inn : q, (j / seg) * Math.PI * 2); return [p[0], p[1], 0]; }, () => [0.002, REG.body[0] + 0.02]); B.cap('dark', bf(1), 1.0, seg); B.tube('metal', [[-0.5, 0.01], [-0.1, a.spike * 0.62], [0.35, a.spike], [1, a.spike]], 0, 0, seg, [0.45, 0.48, 0.45]); }
  // --- engine tunnels and intakes
  const nacs = a.nac || [], uvN = [Math.min(...nacs.map((n) => n.sec[0][0]), 99), Math.max(...nacs.map((n) => n.sec[n.sec.length - 1][0]), 0)];
  for (const n of nacs) for (const m of n.x ? [0, 1] : [0]) {
    const rows = nacRows(n), s0 = rows[0][0], fade = rows[1][0] - s0 + 0.6, f = loftOf(rows), sg = m ? -1 : 1;
    // raked / leaning / smiling intake lips: the front ring is sheared and the shear fades out behind it
    const shift = (t, q, s) => { const k = Math.max(0, 1 - (s - s0) / fade), p = ringPoint(q, t), v = (p[1] - q[1]) / (q[3] + q[4]), w = (p[0] - q[0]) / q[2]; return k * k * (-(n.rake || 0) * (v + 0.1) + (n.lean || 0) * w * 1.6 + (n.smile || 0) * (n.x ? 0 : w * w)); };
    B.loft('skin', rows, { seg, rings: hi ? 20 : 9, mirror: m, reg: REG.nac, u0: uvN[0], u1: uvN[1], shift });
    const q = f(s0), inn = q.slice(); const th = Math.min(0.06, q[2] * 0.1); inn[2] -= th; inn[3] -= th; inn[4] -= th;
    B.grid('skin', 1, seg, (i, j) => { const t = (j / seg) * Math.PI * 2, p = ringPoint(i ? inn : q, t); return [sg * p[0], p[1], s0 + shift(t, q, s0) + (i ? 0.03 : 0)]; }, (i, j) => [0.004, lerp(REG.nac[0], REG.nac[1], 0.1 + 0.8 * (j / seg))]);
    const dep = n.fan ? 0.35 : 1.7; B.grid('dark', 3, seg, (i, j) => { const t = (j / seg) * Math.PI * 2, k = 1 - i * 0.05, p = ringPoint([inn[0], inn[1], inn[2] * k, inn[3] * k, inn[4] * k, inn[5], inn[6]], t); return [sg * p[0], p[1], s0 + shift(t, q, s0) * (1 - i / 3) + 0.03 + (i / 3) * dep]; }, null, (i) => { const c = 0.13 * (1 - i / 3) + 0.008; return [c, c, c]; });
    B.cap('dark', [inn[0], inn[1], inn[2] * 0.86, inn[3] * 0.86, inn[4] * 0.86, inn[5], inn[6]], s0 + dep, seg, sg);
    if (n.fan) { for (let k = 0; k < (hi ? 22 : 12); k++) { const t = (k / (hi ? 22 : 12)) * 6.2832, r = inn[2] * 0.95, c = Math.cos(t), d = Math.sin(t); B.add('metal', [sg * q[0] + c * 0.1, q[1] + d * 0.1, s0 + 0.28, sg * q[0] + c * r - d * 0.06, q[1] + d * r + c * 0.06, s0 + 0.24, sg * q[0] + c * r + d * 0.06, q[1] + d * r - c * 0.06, s0 + 0.34], [0, 1, 2], null, [0.3, 0.32, 0.34, 0.5, 0.52, 0.55, 0.3, 0.32, 0.34]); } B.tube('metal', [[s0 + 0.02, 0.01], [s0 + 0.14, inn[2] * 0.2], [s0 + 0.3, inn[2] * 0.3]], sg * q[0], q[1], 10, [0.55, 0.57, 0.6]); }
    if (n.cone) B.grid('metal', 5, 10, (i, j) => { const t = (j / 10) * Math.PI, r = n.cone * Math.min(1, 0.02 + i / 4); return [sg * (q[0] - q[2] * 0.75 + Math.sin(t) * r * 1.1), q[1] + Math.cos(t) * r * 1.35, s0 - 0.42 + i * 0.2]; }, null, () => [0.5, 0.53, 0.55]);
    if (n.duct2) B.box('metal', -0.03, 0.03, q[1] - q[4], q[1] + q[3], s0 + 0.05, s0 + 1.2, [0.4, 0.42, 0.45]);
    if (n.split) B.foil('skin', [[-0.62, s0 - 0.75, s0 + 0.5, 0.05], [0.0, s0 - n.split, s0 + 0.5, 0.05], [0.6, s0 - 0.7, s0 + 0.5, 0.05]], 3, (r, t, s) => [sg * (q[0] - q[2] - 0.04 + t), q[1] + r[0], s], () => [0.3, REG.nac[0] + 0.05]);
  }
  for (const p of a.pods || []) for (const sg of [1, -1]) { const n = p.s1 - p.s0, k = p.flat || 1; B.tube('skin', [[0, 0.02], [0.08, 0.6], [0.2, 0.95], [0.4, 1], [0.7, 0.95], [0.92, 0.55], [1, 0.05]].map(([f, r]) => [p.s0 + f * n, p.r * r]), sg * p.x, p.y, hi ? 14 : 8, null, 1, k); }
  // --- lifting surfaces. On the close-up model every control surface is its own hinged part.
  const mv = MOVES[id] || {}, live = hi && !big, parts = [], hinge = (o) => parts.push(o), W = (a.swing || {}).st || a.wing;
  const wuv = (r, s) => [s / L, lerp(REG.wing[0], REG.wing[1], 0.015 + 0.97 * (r[0] / hs))];
  const swing = a.swing && [];
  for (const sg of [1, -1]) {
    const T = sg > 0 ? 'R' : 'L', flat = (r, t, s) => [sg * r[0], r[3] + t, s];
    const panel = (group, st, parent) => { if (!live) return B.foil(group, st, nc, flat, wuv); for (const p of B.cut(group, st, wingLayout(id).list.map((f, i) => ({ ...f, name: `f${i}${T}` })), nc, flat, wuv)) hinge({ ...p, side: sg, parent }); };
    if (a.swing) { B.foil('skin', a.wing, nc, flat, wuv); panel('skin@sw' + T, a.swing.st, 'sw' + T); } else panel('skin', a.wing);
    const tail = (st, part, job) => { const s0 = Math.min(...st.map((r) => r[1])), s1 = Math.max(...st.map((r) => r[2])), x0 = st[0][0], x1 = st[st.length - 1][0], v = REG.fin, uv = (r, s) => [0.5 + part * 0.25 + 0.005 + 0.24 * ((s - s0) / (s1 - s0)), lerp(v[0], v[1], 0.02 + 0.95 * (r[0] / x1))], name = job + T;
      B.foil(job && live ? 'skin@' + name : 'skin', st, nc, flat, uv);
      if (job && live) { const m = wingAt(st, x0 + (x1 - x0) * 0.35), s = lerp(m[1], m[2], 0.5), p0 = flat(st[0], 0, s), e = st[st.length - 1]; hinge({ name, job, side: sg, p0, p1: [sg * x1, lerp(st[0][3], e[3], 1), s] }); } };
    if (a.stab) tail(a.stab, 0, 'stab'); if (a.can) tail(a.can, 1, mv.fixedCan ? '' : 'can');
    for (const l of a.link || []) { if (l.up) for (const s of [1]) B.foil('skin', [[l.y0, l.le + 0.5 * s, l.te, l.t], [l.y1, l.le, l.te + 0.6, l.t]], 4, (r, t, z) => [sg * (l.x0 + l.x1) / 2 + t, r[0], z], () => [0.3, REG.nac[0] + 0.05]); else B.foil('skin', [[l.x0, l.le, l.te, l.y0, l.t], [l.x1, l.le, l.te, l.y1, l.t]], 4, (r, t, z) => [sg * r[0], r[3] + t, z], () => [0.6, REG.body[0] + 0.05]); }
  }
  const finSet = (list, down) => { for (const f of list || []) for (const sg of f.x ? [1, -1] : [1]) { const c = (f.cant * Math.PI) / 180, cs = Math.cos(c), sn = Math.sin(c), d = down ? -1 : 1, st = f.st, s0 = Math.min(...st.map((r) => r[1])), s1 = Math.max(...st.map((r) => r[2])), H = st[st.length - 1][0], v = REG.fin, side = f.x ? sg : 0, T = sg > 0 ? 'R' : 'L';
    const place = (r, t, s) => [sg * (f.x + sn * r[0] + cs * t), f.y + d * (cs * r[0]) - d * sn * t, s], uv = (r, s) => (down ? [0.02 + 0.1 * ((s - s0) / (s1 - s0)), lerp(v[0], v[1], 0.2)] : [0.005 + 0.49 * ((s - s0) / (s1 - s0)), lerp(v[0], v[1], 0.98 - 0.96 * (r[0] / H))]), ru = live && !down && rudderLayout(id);
    if (ru) for (const p of B.cut('skin', st, [{ ...ru, name: 'rud' + T }], nc, place, uv)) hinge({ ...p, job: 'rud', side });
    else if (live && !down) { const m = wingAt(st, H * 0.4), s = lerp(m[1], m[2], 0.5); B.foil('skin@fin' + T, st, nc, place, uv); hinge({ name: 'fin' + T, job: 'fin', side, vtail: f.cant > 35, p0: place(st[0], 0, s), p1: place(st[st.length - 1], 0, s) }); }
    else B.foil('skin', st, nc, place, uv); } };
  finSet(a.fins, false); finSet(a.vent, true);
  // --- nozzles: built twice on the close-up model (cruise and afterburner exit size) so the petals can open
  const exits = [], O = live ? new Builder(L) : null;
  a.noz.forEach((n, i) => { for (const sg of n.x ? [1, -1] : [1]) {
    const x = sg * n.x, fan = n.kind === 'fan', flat = n.kind === '2d', tag = live && !fan ? `noz${i}${sg > 0 ? 'R' : 'L'}` : '', tvc = mv.tvc;
    if (fan) { B.tube('dark', [[n.s0 - 0.1, n.r1 * 0.96], [n.s1 - 0.4, n.r1 * 0.3]], x, n.y, seg, [0.05, 0.05, 0.05]); B.tube('metal', [[n.s0 - 0.2, n.r1 * 0.45], [n.s1, n.r1 * 0.36], [n.s1 + 0.5, 0.03]], x, n.y, seg, [0.35, 0.33, 0.32]); }
    else {
      if (!flat) B.tube('metal', [[n.s0 - 0.45, n.r0 * 1.0], [n.s0 + (tvc ? -0.04 : 0.02), n.r0 * 1.015], [n.s0 + (tvc ? -0.01 : 0.05), n.r0 * (tvc ? 0.985 : 0.96)]], x, n.y, seg, (k) => (k < 2 ? [0.50, 0.47, 0.46] : [0.2, 0.19, 0.19])); // heat-stained ring ahead of the petals
      B.log = []; nozzle(B, n, x, tag, tag ? (flat ? 0.8 : 0.92) : 1, hi, seg, tag && tvc && !flat);
      if (O) { O.replay = B.log.slice(); nozzle(O, n, x, tag, flat ? 1.35 : 1.2, hi, seg, tvc && !flat); hinge({ name: tag, job: 'noz', side: n.x ? sg : 0, tvc: tvc || null, p0: [x, n.y, n.s0 - (flat ? 0.1 : 0)], p1: [x + 1, n.y, n.s0 - (flat ? 0.1 : 0)] }); }
    }
    exits.push({ tag, x, y: n.y, z: n.s1 - h2 - (fan ? 0 : 0.12), rx: n.r1 * 0.88, ry: flat ? n.h1 * 0.9 : n.r1 * 0.88, fan });
  } });
  // --- cockpit
  const cr = a.canopy.map((r) => [r[0], 0, r[1], r[2], r[3], 0.16, 2, 2]), cf = loftOf(cr), c0 = cr[0][0], c1 = cr[cr.length - 1][0];
  B.grid('glass', hi ? 22 : 9, hi ? 16 : 8, (i, j) => { const s = lerp(c0, c1, i / (hi ? 22 : 9)), q = cf(s), t = lerp(-Math.PI / 2, Math.PI / 2, j / (hi ? 16 : 8)), p = ringPoint(q, t); return [p[0], p[1], s]; });
  for (const b of a.bows || []) B.grid('metal', 1, 14, (i, j) => { const s = b + i * (big ? 0.12 : 0.075), q = cf(s), t = lerp(-Math.PI / 2, Math.PI / 2, j / 14), p = ringPoint([q[0], q[1], q[2] * 1.02, q[3] * 1.02, q[4], 2, 2], t); return [p[0], p[1], s - (big ? 0 : 0.10) * Math.sin(Math.abs(t))]; }, null, () => [0.17, 0.18, 0.2]);
  if (!big) for (const sg of [1, -1]) B.grid('metal', 14, 1, (i, j) => { const s = lerp(c0 + 0.08, c1 - 0.25, i / 14), q = cf(s); return [sg * (q[2] * (1.03 - j * 0.03)), q[1] + (j ? 0.055 : -0.05), s]; }, null, () => [0.2, 0.21, 0.23]); // canopy sill
  if (!big) {
    B.grid('dark', 12, 4, (i, j) => { const s = lerp(c0 + 0.12, c1 - 0.25, i / 12), q = cf(s), b = bf(s), y = Math.max(q[1] + 0.03 + 0.02 * q[3], b[1] + b[3] + 0.015), k = Math.min(0.97, Math.max(0, (y - q[1]) / q[3])); return [(j / 2 - 1) * q[2] * 0.95 * Math.sqrt(1 - k * k), y, s]; }, null, () => [0.03, 0.032, 0.035]); // cockpit floor
    const n = a.seats || (id === 'spook' ? 2 : 1), len = c1 - c0; for (let k = 0; k < n; k++) crew(B, c0 + (id === 'tempest' || id === 'spook' ? 1.35 + k * 1.45 : len * 0.42), cf, hi, k);
  }
  // --- small parts
  const nq = bf(0.0);
  if (a.pitot) B.tube('metal', [[-a.pitot, 0.012], [-a.pitot * 0.5, 0.02], [0.12, 0.045]], 0, a.pitotY || nq[1], 6, [0.5, 0.52, 0.55]);
  if (a.probe) { const q = bf(c0 + 0.2); B.tube('metal', [[c0 - 1.25, 0.03], [c0 - 0.95, 0.055], [c0 - 0.9, 0.035], [c0 + 0.5, 0.05]], 0.2, q[1] + q[3] + 0.16, 8, [0.55, 0.57, 0.6]); }
  if (a.irst) { const q = bf(c0 - 0.15); B.tube('glassb', [[-0.13, 0.02], [-0.08, 0.1], [0, 0.13], [0.08, 0.1], [0.12, 0.02]].map(([s, r]) => [c0 - 0.15 + s, r]), 0.1, q[1] + q[3] + 0.02, 10, [0.1, 0.12, 0.16]); }
  if (a.gun) for (let k = 0; k < 7; k++) { const t = (k / 7) * 6.2832; B.tube('metal', [[-0.35, 0.025], [0.9, 0.025]], Math.cos(t) * 0.09, -0.42 + Math.sin(t) * 0.09, 6, [0.16, 0.16, 0.17]); }
  if (!big && hi) { const s = L * 0.42, q = bf(s); B.foil('skin', [[0, s, s + 0.5, 0.04], [0.26, s + 0.2, s + 0.48, 0.02]], 3, (r, t, z) => [t, q[1] + q[3] - 0.03 + r[0], z], () => [0.45, REG.body[0] + 0.03]); const p = bf(s * 0.8); B.foil('skin', [[0, s * 0.8, s * 0.8 + 0.4, 0.04], [0.22, s * 0.8 + 0.16, s * 0.8 + 0.38, 0.02]], 3, (r, t, z) => [t, p[1] - p[4] + 0.03 - r[0], z], () => [0.4, REG.body[1] - 0.03]); }
  const tip = W[W.length - 1];
  for (const st of a.stores || []) for (const sg of [1, -1]) { if (st[2] === 'tip') store(B, 'tip', sg * (tip[0] + 0.05), tip[3], (tip[1] + tip[2]) / 2 - 0.35, hi); else { const r = wingAt(a.wing, st[0]); store(B, st[2], sg * st[0], r[3] - r[4] * 0.4, st[1], hi); } }
  const lights = [[tip[0], tip[3], (tip[1] + tip[2]) / 2, 0], [-tip[0], tip[3], (tip[1] + tip[2]) / 2, 1]];
  const geo = B.done();
  if (O) for (const [k, list] of Object.entries(O.g)) if (!k.startsWith('glow')) geo[k].morphAttributes.position = [mergeGeometries(list).attributes.position]; // "open" pose
  if (swing) swing.push(geo['skin@swR'], geo['skin@swL']);
  for (const p of parts) { // hinge axes always point right (or up), so a positive angle means trailing edge down (or right) on both sides
    const d = p.p1.map((v, i) => v - p.p0[i]), l = Math.hypot(...d), s = (p.job === 'rud' || p.job === 'fin' ? d[1] : d[0]) < 0 ? -1 : 1;
    p.axis = d.map((v) => (v * s) / l); p.at = [p.p0[0], p.p0[1], p.p0[2] - h2]; p.geo = ['skin', 'metal', 'dark', 'glow'].filter((g) => geo[`${g}@${p.name}`]).map((g) => [g, geo[`${g}@${p.name}`]]);
  }
  return (CACHE[key] = { id, a, geo, parts, swing, exits, lights, hs, uvN, bf, cf });
}
