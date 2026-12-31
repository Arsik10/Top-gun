// Paints a texture atlas for one aircraft in one colour scheme: camouflage, panel lines that follow the real
// planform (flaps, slats, rudders), hatches, vents, heat stains and wear. RGB = paint, A = surface height.
import * as THREE from 'three';
import { AF } from './airframes.js';
import { REG } from './jetbuild.js';

const css = (h, a = 1) => `rgba(${(h >> 16) & 255},${(h >> 8) & 255},${h & 255},${a})`;
const mix = (a, b, t) => { const f = (s) => Math.round(((a >> s) & 255) * (1 - t) + ((b >> s) & 255) * t); return (f(16) << 16) | (f(8) << 8) | f(0); };
export const lum = (h) => (0.3 * ((h >> 16) & 255) + 0.59 * ((h >> 8) & 255) + 0.11 * (h & 255)) / 255;
const LRU = new Map();

export function paintSkin(id, [c1, c2, c3], pat, size) {
  const key = [id, c1, c2, c3, pat, size].join(); if (LRU.has(key)) { const t = LRU.get(key); LRU.delete(key); LRU.set(key, t); return t; }
  const a = AF[id], L = a.L, N = size; let sd = 11 + id.length * 7 + id.charCodeAt(1); const R = () => ((sd = (sd * 16807) % 2147483647) / 2147483647), rr = (p, q) => p + R() * (q - p);
  const mk = () => { const c = document.createElement('canvas'); c.width = c.height = N; return c.getContext('2d', { willReadFrequently: true }); };
  const g = mk(), h = mk(); h.fillStyle = '#c8c8c8'; h.fillRect(0, 0, N, N);
  const st = (a.swing || {}).st || a.wing, hs = Math.max(...a.wing.map((r) => r[0]), ...st.map((r) => r[0])), big = a.big;
  const u1 = N / 1024, under = pat === 'display' ? c1 : mix(c1, 0xaab2ba, 0.55);
  // regions with a metre-based coordinate system: x along the aircraft, y across
  const reg = (r, u0, uw, sx0, sx1, hgt) => ({ x: u0 * N, y: r[0] * N, w: uw * N, h: (r[1] - r[0]) * N, kx: (uw * N) / (sx1 - sx0), ky: ((r[1] - r[0]) * N) / hgt, s0: sx0, len: sx1 - sx0, hgt });
  const within = (q, f) => { for (const c of [g, h]) { c.save(); c.beginPath(); c.rect(q.x, q.y, q.w, q.h); c.clip(); c.translate(q.x - q.s0 * q.kx, q.y); } f(); g.restore(); h.restore(); };
  const line = (q, pts, w = 1.3, al = 0.5, hv = 60) => { for (const c of [g, h]) { c.beginPath(); pts.forEach(([x, y], i) => (i ? c.lineTo(x * q.kx, y * q.ky) : c.moveTo(x * q.kx, y * q.ky))); } g.strokeStyle = `rgba(18,20,24,${al})`; g.lineWidth = w * u1; g.stroke(); h.strokeStyle = `rgb(${hv},${hv},${hv})`; h.lineWidth = (w + 0.5) * u1; h.stroke(); };
  const rivets = (q, x0, y0, x1, y1) => { const d = Math.hypot((x1 - x0) * q.kx, (y1 - y0) * q.ky), n = Math.floor(d / (7 * u1)); g.fillStyle = 'rgba(20,22,26,0.22)'; h.fillStyle = '#e6e6e6'; for (let i = 1; i < n; i++) { const x = (x0 + ((x1 - x0) * i) / n) * q.kx, y = (y0 + ((y1 - y0) * i) / n) * q.ky; g.fillRect(x, y, 1.1 * u1, 1.1 * u1); h.fillRect(x - 0.4, y - 0.4, 1.8 * u1, 1.8 * u1); } };
  const hatch = (q, x, y, w, d) => { line(q, [[x, y], [x + w, y], [x + w, y + d], [x, y + d], [x, y]], 1, 0.42, 95); g.fillStyle = `rgba(${R() < 0.5 ? '255,255,255' : '0,0,0'},${rr(0.03, 0.09)})`; g.fillRect(x * q.kx, y * q.ky, w * q.kx, d * q.ky); };
  const base = (q, top, fin) => { // colour scheme
    const X0 = q.s0 * q.kx, W = q.w; g.fillStyle = css(fin ? (pat === 'lowvis' ? c1 : c2) : c1); g.fillRect(X0, 0, W, q.h);
    const blob = (col, x, y, r, k) => { g.fillStyle = css(col); g.beginPath(); const n = 11; for (let i = 0; i <= n; i++) { const t = (i / n) * 6.283, d = r * (0.62 + 0.38 * Math.sin(t * 2 + x * 1.7) + 0.22 * Math.sin(t * 3 + y * 2.3)); const px = (x + Math.cos(t) * d * k) * q.kx, py = (y + Math.sin(t) * d) * q.ky; i ? g.lineTo(px, py) : g.moveTo(px, py); } g.fill(); };
    if (pat === 'lowvis') { g.fillStyle = css(c2, 0.85); if (top) { g.beginPath(); const e = q.hgt; g.moveTo((q.s0 + L * 0.3) * q.kx, 0); g.bezierCurveTo(L * 0.42 * q.kx, e * 0.62 * q.ky, L * 0.55 * q.kx, e * 0.42 * q.ky, L * 0.66 * q.kx, e * 0.6 * q.ky); g.bezierCurveTo(L * 0.74 * q.kx, e * 0.5 * q.ky, L * 0.8 * q.kx, e * 0.2 * q.ky, L * 0.92 * q.kx, 0); g.fill(); } }
    else if (pat === 'camo') for (let i = 0; i < 26; i++) blob(i % 3 === 2 ? mix(c1, c3, 0.6) : c2, q.s0 + R() * q.len, R() * q.hgt, rr(0.5, 1.25) * (big ? 2.4 : 1), 1.7);
    else if (pat === 'splinter') for (let i = 0; i < 24; i++) { const x = q.s0 + R() * q.len, y = R() * q.hgt, k = rr(0.8, 2.2) * (big ? 2.2 : 1); g.fillStyle = css(i % 3 === 0 ? mix(c1, c3, 0.55) : c2); g.beginPath(); for (let j = 0; j < 4; j++) g.lineTo((x + rr(-k, k)) * q.kx, (y + rr(-k, k) * 0.7) * q.ky); g.fill(); }
    else if (pat === 'tiger') for (let i = 0; i < 26; i++) { const x = q.s0 + (i / 26) * q.len + rr(-0.2, 0.2), w = rr(0.12, 0.34), e = rr(0.45, 1) * q.hgt; g.fillStyle = css(c2); g.beginPath(); g.moveTo(x * q.kx, 0); g.quadraticCurveTo((x + 0.7) * q.kx, e * 0.5 * q.ky, (x + 0.35) * q.kx, e * q.ky); g.quadraticCurveTo((x + 0.75) * q.kx, e * 0.4 * q.ky, (x + w) * q.kx, 0); g.fill(); }
    else if (pat === 'display') { g.fillStyle = css(c3); if (top) for (const [f, w] of [[0.62, 0.34], [0.72, 0.12]]) { g.beginPath(); g.moveTo((q.s0 + q.len * 0.22) * q.kx, q.hgt * f * 0.2 * q.ky); g.lineTo((q.s0 + q.len) * q.kx, q.hgt * f * q.ky); g.lineTo((q.s0 + q.len) * q.kx, q.hgt * (f + w * 0.35) * q.ky); g.fill(); } }
  };
  const wear = (q, n, le) => { // streaks along the airflow, stains and scratches down to bare metal
    for (let i = 0; i < n; i++) { const x = q.s0 + R() * q.len, y = R() * q.hgt, l = rr(0.3, 2.2), d = R() < 0.62; const gr = g.createLinearGradient(x * q.kx, 0, (x + l) * q.kx, 0), c = d ? '14,15,18' : '255,255,255', k = rr(0.05, d ? 0.17 : 0.13); gr.addColorStop(0, `rgba(${c},${k})`); gr.addColorStop(1, `rgba(${c},0)`); g.fillStyle = gr; g.fillRect(x * q.kx, y * q.ky, l * q.kx, rr(0.7, 4.5) * u1); }
    for (let i = 0; i < n * 0.45; i++) { const x = q.s0 + R() * q.len, y = R() * q.hgt; g.strokeStyle = `rgba(228,232,236,${rr(0.12, 0.4)})`; g.lineWidth = rr(0.5, 1.1) * u1; g.beginPath(); g.moveTo(x * q.kx, y * q.ky); g.lineTo((x + rr(-0.22, 0.22)) * q.kx, (y + rr(-0.1, 0.1)) * q.ky); g.stroke(); }
    void le;
  };
  const surface = (q, S, o) => { // S = [x, le, te] stations; draws ribs, spars and moving surfaces on a wing, fin or tail
    const at = (x) => { let i = 0; while (i < S.length - 2 && x > S[i + 1][0]) i++; const A = S[i], B = S[i + 1], t = Math.min(1, Math.max(0, (x - A[0]) / (B[0] - A[0] || 1e-6))); return [A[1] + (B[1] - A[1]) * t, A[2] + (B[2] - A[2]) * t]; };
    const P = (x, f) => { const [l, e] = at(x); return [l + (e - l) * f, o.y ? o.y(x) : x]; }, x0 = o.x0, x1 = S[S.length - 1][0], sp = x1 - x0, chord = (f, p, r, w, al, hv) => { const pts = []; for (let i = 0; i <= 12; i++) pts.push(P(x0 + sp * (p + ((r - p) * i) / 12), f)); line(q, pts, w, al, hv); return pts; };
    for (const f of o.spars || [0.3, 0.5]) { const pts = chord(f, 0.02, 0.96, 1, 0.3, 120); rivets(q, pts[0][0], pts[0][1], pts[12][0], pts[12][1]); }
    const nr = Math.max(3, Math.round(sp / (big ? 2.4 : 0.85))); for (let i = 1; i < nr; i++) { const x = x0 + (sp * i) / nr, A = P(x, 0.1), B = P(x, o.hinge || 0.75); line(q, [A, B], 0.9, 0.26, 130); }
    if (o.slat) { chord(0.1, 0.04, 0.95, 1.5, 0.5, 50); for (const f of [0.35, 0.65]) line(q, [P(x0 + sp * f, 0), P(x0 + sp * f, 0.1)], 1.2, 0.45, 70); }
    for (const [p, r, f] of o.flaps || []) { chord(f, p, r, 2, 0.72, 10); line(q, [P(x0 + sp * p, f), P(x0 + sp * p, 1)], 2, 0.72, 10); line(q, [P(x0 + sp * r, f), P(x0 + sp * r, 1)], 2, 0.72, 10); }
    for (let i = 0; i < sp * (big ? 0.6 : 1.3); i++) { const x = x0 + sp * rr(0.05, 0.85), A = P(x, rr(0.15, 0.6)); hatch(q, A[0], A[1], rr(0.12, 0.45) * (big ? 2 : 1), rr(0.08, 0.22) * (q.ky > 0 ? 1 : -1)); }
    for (let i = 0; i < sp * 14; i++) { const A = P(x0 + sp * R(), rr(-0.005, 0.035)); g.fillStyle = `rgba(206,210,214,${rr(0.15, 0.6)})`; g.fillRect(A[0] * q.kx, A[1] * q.ky, rr(1, 5) * u1, rr(0.6, 1.6) * u1); } // chipped leading edges
    return P;
  };
  // --- wings (right half; the left side mirrors it)
  const W = reg(REG.wing, 0, 1, 0, L, hs / 0.97);
  within(W, () => {
    base(W, true); if (pat === 'camo' || pat === 'splinter') void 0;
    const S = st.map((r) => [r[0], r[1], r[2]]), delta = !a.stab, root = a.wing.find((r, i) => i && a.wing[i - 1][2] - r[2] > 0.6) || a.wing[Math.min(1, a.wing.length - 1)], x0 = a.swing ? st[0][0] : Math.max(root[0], bodyHalf(a) * 0.9);
    const P = surface(W, S, { x0, slat: 1, spars: [0.28, 0.42, 0.58], hinge: delta ? 0.82 : 0.74, flaps: delta ? [[0.03, 0.42, 0.85], [0.45, 0.93, 0.85]] : [[0.03, 0.46, 0.76], [0.5, 0.9, 0.78]] });
    if (pat !== 'display') { const x1 = S[S.length - 1][0]; g.fillStyle = css(c3, pat === 'lowvis' ? 0.55 : 0.9); g.beginPath(); for (const [x, f] of [[x1 * 0.9, 0], [x1 * 0.95, 0], [x1 * 0.95, 1], [x1 * 0.9, 1]]) { const p = P(x, f); g.lineTo(p[0] * W.kx, p[1] * W.ky); } g.fill(); } // tip band
    line(W, [[a.wing[0][1], a.wing[0][0]], ...a.wing.slice(1, 3).map((r) => [(r[1] + r[2]) / 2, r[0] + 0.12])], 1, 0.2, 130); wear(W, 230);
  });
  // --- body, unwrapped: y = 0 top centre .. 1 bottom centre
  const Bq = reg(REG.body, 0, 1, 0, L, 1), nz = a.noz[0];
  within(Bq, () => {
    base(Bq, false);
    if (pat !== 'display') { g.fillStyle = css(under); g.beginPath(); g.moveTo(0, 2 * Bq.ky); for (let i = 0; i <= 40; i++) g.lineTo((L * i) / 40 * Bq.kx, (0.6 + 0.035 * Math.sin(i * 0.8) + (i < 6 ? (6 - i) * 0.015 : 0)) * Bq.ky); g.lineTo(L * Bq.kx, 2 * Bq.ky); g.fill(); }
    if (pat === 'lowvis') { g.fillStyle = css(c2, 0.75); g.beginPath(); g.moveTo(L * 0.34 * Bq.kx, 0); g.quadraticCurveTo(L * 0.42 * Bq.kx, 0.4 * Bq.ky, L * 0.6 * Bq.kx, 0.36 * Bq.ky); g.quadraticCurveTo(L * 0.8 * Bq.kx, 0.44 * Bq.ky, L * 0.95 * Bq.kx, 0); g.fill(); }
    g.fillStyle = css(big ? mix(c1, 0x2a2e33, 0.75) : mix(c1, c3, pat === 'display' ? 1 : 0.42)); g.fillRect(0, 0, a.radome * Bq.kx, Bq.h); line(Bq, [[a.radome, 0], [a.radome, 1]], 2, 0.6, 40); // radome
    const cp = a.canopy[0][0]; if (!big) { g.fillStyle = 'rgba(22,24,27,0.86)'; g.beginPath(); g.moveTo(Math.max(0.5, a.radome * 0.75) * Bq.kx, 0); g.lineTo(cp * Bq.kx, 0.2 * Bq.ky); g.lineTo((cp + 0.9) * Bq.kx, 0.2 * Bq.ky); g.lineTo((cp + 0.9) * Bq.kx, 0); g.fill(); } // anti-glare panel
    let s = a.radome; while (s < L * 0.93) { s += rr(0.55, 1.15) * (big ? 2.2 : 1); let v = 0; while (v < 1) { const e = v + rr(0.12, 0.5); if (R() < 0.86) { line(Bq, [[s, v], [s, Math.min(1, e)]], 1.2, 0.42, 85); rivets(Bq, s + 0.05, v, s + 0.05, Math.min(1, e)); } v = e; } }
    for (const v of [0.09, 0.2, 0.33, 0.47, 0.62, 0.76, 0.9]) { let x = a.radome; while (x < L * 0.93) { const e = x + rr(0.8, 3.2); if (R() < 0.72) line(Bq, [[x, v], [Math.min(L * 0.93, e), v]], 1.1, 0.38, 95); x = e; } }
    for (let i = 0; i < (big ? 40 : 34); i++) hatch(Bq, rr(a.radome + 0.2, L * 0.85), rr(0.04, 0.92), rr(0.15, 0.6), rr(0.03, 0.09));
    for (const [x, v] of [[L * 0.48, 0.13], [L * 0.62, 0.1], [L * 0.7, 0.16]]) if (!big) for (let i = 0; i < 6; i++) { g.fillStyle = 'rgba(8,9,11,0.8)'; g.fillRect((x + i * 0.075) * Bq.kx, v * Bq.ky, 0.04 * Bq.kx, 0.05 * Bq.ky); h.fillStyle = '#303030'; h.fillRect((x + i * 0.075) * Bq.kx, v * Bq.ky, 0.04 * Bq.kx, 0.05 * Bq.ky); } // louvres
    if (!big && !a.stealth) { g.fillStyle = 'rgba(10,10,12,0.9)'; g.beginPath(); g.ellipse(cp * 1.25 * Bq.kx, 0.34 * Bq.ky, 0.22 * Bq.kx, 0.022 * Bq.ky, 0, 0, 7); g.fill(); const gr = g.createLinearGradient(cp * 1.25 * Bq.kx, 0, (cp * 1.25 + 1.6) * Bq.kx, 0); gr.addColorStop(0, 'rgba(20,20,22,0.4)'); gr.addColorStop(1, 'rgba(20,20,22,0)'); g.fillStyle = gr; g.fillRect(cp * 1.25 * Bq.kx, 0.31 * Bq.ky, 1.6 * Bq.kx, 0.07 * Bq.ky); } // gun port and powder stain
    if (a.windows) { g.fillStyle = css(c3); g.fillRect(3.5 * Bq.kx, 0.5 * Bq.ky, L * Bq.kx, 0.035 * Bq.ky); g.fillStyle = '#1b2026'; for (let x = 5; x < L * 0.8; x += 0.62) g.fillRect(x * Bq.kx, 0.435 * Bq.ky, 0.24 * Bq.kx, 0.028 * Bq.ky); for (let x = 6; x < 14; x += 0.62) g.fillRect(x * Bq.kx, 0.25 * Bq.ky, 0.24 * Bq.kx, 0.024 * Bq.ky); }
    if (nz && nz.kind !== 'fan') { const x0 = nz.s0 - 1.9, gr = g.createLinearGradient(x0 * Bq.kx, 0, nz.s0 * Bq.kx, 0); gr.addColorStop(0, 'rgba(52,44,40,0)'); gr.addColorStop(1, 'rgba(46,38,35,0.72)'); g.fillStyle = gr; g.fillRect(x0 * Bq.kx, 0, 4 * Bq.kx, Bq.h); }
    wear(Bq, 260);
  });
  // --- engine tunnels
  if (a.nac && a.nac.length) { const n0 = Math.min(...a.nac.map((n) => n.sec[0][0])), n1 = Math.max(...a.nac.map((n) => n.sec[n.sec.length - 1][0])), Q = reg(REG.nac, 0, 1, n0, n1, 1);
    within(Q, () => { base(Q, false); g.fillStyle = css(pat === 'display' ? c1 : under, 0.95); g.fillRect(n0 * Q.kx, 0.56 * Q.ky, Q.w, Q.h); let s = n0; line(Q, [[n0 + 0.16, 0], [n0 + 0.16, 1]], 1.6, 0.5, 60); while (s < n1) { s += rr(0.6, 1.2) * (big ? 2 : 1); line(Q, [[s, 0], [s, 1]], 1.2, 0.42, 85); rivets(Q, s + 0.05, 0, s + 0.05, 1); } for (const v of [0.16, 0.4, 0.62, 0.84]) line(Q, [[n0 + 0.2, v], [n1, v]], 1, 0.34, 100); for (let i = 0; i < 16; i++) hatch(Q, rr(n0 + 0.3, n1 - 0.8), rr(0.05, 0.9), rr(0.2, 0.6), rr(0.05, 0.13));
      if (nz && nz.kind !== 'fan' && a.nac[0].x && n1 > nz.s0 - 1) { const gr = g.createLinearGradient((n1 - 2.6) * Q.kx, 0, n1 * Q.kx, 0); gr.addColorStop(0, 'rgba(70,62,60,0)'); gr.addColorStop(0.55, 'rgba(92,84,86,0.5)'); gr.addColorStop(1, 'rgba(58,48,46,0.88)'); g.fillStyle = gr; g.fillRect((n1 - 2.6) * Q.kx, 0, 2.7 * Q.kx, Q.h); } wear(Q, 120); }); }
  // --- fins and tailplanes / canards
  const fin = (list, u, w, o) => { if (!list) return; const s0 = Math.min(...list.map((r) => r[1])), s1 = Math.max(...list.map((r) => r[2])), H = list[list.length - 1][0], Q = reg(REG.fin, u, w, s0, s1, H / 0.96), y = o.flip ? (x) => H * 1.02 - x : (x) => x + H * 0.02; within(Q, () => { base(Q, true, o.flip && pat !== 'display'); const P = surface(Q, list.map((r) => [r[0], r[1], r[2]]), { x0: list[0][0], y, spars: o.flip ? [0.3, 0.5] : [0.45], hinge: 0.7, flaps: o.hinge ? [[0.1, 0.82, 0.72]] : [] });
      if (o.flip) { const cap = (f0, f1, col, al) => { g.fillStyle = css(col, al); g.beginPath(); for (const [x, f] of [[f0, 0], [f1, 0], [f1, 1], [f0, 1]]) { const p = P(H * x, f); g.lineTo(p[0] * Q.kx, p[1] * Q.ky); } g.fill(); }; cap(0.84, 1.02, c3, 0.95); if (pat !== 'lowvis') cap(0.77, 0.8, c3, 0.9); line(Q, [P(H * 0.84, 0), P(H * 0.84, 1)], 1.4, 0.5, 60); if (a.windows) cap(0, 1.02, c3, 0.9); } wear(Q, 60); }); };
  if (a.fins) fin(a.fins[0].st, 0, 0.5, { flip: 1, hinge: a.fins[0].cant < 40 && !(id === 'spectre' || id === 'seraph') }); fin(a.stab, 0.5, 0.25, {}); fin(a.can, 0.75, 0.25, {});
  // pack paint + height into one texture
  const px = g.getImageData(0, 0, N, N), hp = h.getImageData(0, 0, N, N).data, d = px.data; for (let i = 3; i < d.length; i += 4) d[i] = hp[i - 3];
  const flip = new Uint8Array(d.length), row = N * 4; for (let y = 0; y < N; y++) flip.set(d.subarray((N - 1 - y) * row, (N - y) * row), y * row);
  const t = new THREE.DataTexture(flip, N, N, THREE.RGBAFormat); t.colorSpace = THREE.SRGBColorSpace; t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; t.generateMipmaps = true; t.anisotropy = 4; t.needsUpdate = true;
  LRU.set(key, t); while (LRU.size > 12) { const [k, o] = LRU.entries().next().value; o.dispose(); LRU.delete(k); }
  return t;
}
function bodyHalf(a) { const m = a.body.map((b) => b[2]); return Math.max(...m); }
