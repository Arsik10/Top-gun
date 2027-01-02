// The instrument panels, drawn on a canvas: round dials, screens, or one wide display. Everything on them is live.
const TAU = Math.PI * 2, clamp = (x, a, b) => (x < a ? a : x > b ? b : x);
export const LOOK = { // board, edge, screen ink, second ink, warning
  west: { board: '#3a4046', edge: '#565f66', ink: '#7dffb0', two: '#ffc15a', glass: '#04140d' },
  east: { board: '#2d6468', edge: '#4b8b8e', ink: '#ffb84a', two: '#8ef0e0', glass: '#140c02' },
  glass: { board: '#23282d', edge: '#2a3138', ink: '#5fd8ff', two: '#ff9a3c', glass: '#03090f' },
};
export const SIZE = { dials: [640, 400], mixed: [640, 400], glass: [768, 320] };

const txt = (c, s, x, y, px, col, al = 'center', w = 700) => { c.font = `${w} ${px}px "Segoe UI", Roboto, Arial, sans-serif`; c.textAlign = al; c.textBaseline = 'middle'; c.fillStyle = col; c.fillText(s, x, y); };
const box = (c, x, y, w, h, r, col, line) => { c.beginPath(); c.roundRect ? c.roundRect(x, y, w, h, r) : c.rect(x, y, w, h); if (col) { c.fillStyle = col; c.fill(); } if (line) { c.strokeStyle = line; c.lineWidth = 2; c.stroke(); } };
const screw = (c, x, y) => { c.fillStyle = 'rgba(0,0,0,0.5)'; c.beginPath(); c.arc(x, y, 5, 0, TAU); c.fill(); c.strokeStyle = 'rgba(255,255,255,0.22)'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(x - 3, y - 2); c.lineTo(x + 3, y + 2); c.stroke(); };

function horizon(c, x, y, r, d, L, round) { // sky and ground that turn and slide behind a fixed aircraft symbol
  c.save(); c.beginPath(); round ? c.arc(x, y, r, 0, TAU) : c.rect(x - r, y - r, r * 2, r * 2); c.clip(); c.translate(x, y); c.rotate((-d.bank * Math.PI) / 180); const k = r / 42, o = clamp(d.pitch, -85, 85) * k;
  c.fillStyle = round ? '#3c86c4' : '#0b3350'; c.fillRect(-r * 2, -r * 4 + o, r * 4, r * 4); c.fillStyle = round ? '#7a5230' : '#33230f'; c.fillRect(-r * 2, o, r * 4, r * 4); c.strokeStyle = '#eef4f8'; c.lineWidth = 2; c.beginPath(); c.moveTo(-r * 2, o); c.lineTo(r * 2, o); for (let a = -60; a <= 60; a += 10) if (a) { const w = a % 20 ? r * 0.16 : r * 0.3; c.moveTo(-w, o - a * k); c.lineTo(w, o - a * k); } c.stroke(); c.restore();
  c.strokeStyle = L.two; c.lineWidth = 3.5; c.beginPath(); c.moveTo(x - r * 0.5, y); c.lineTo(x - r * 0.16, y); c.lineTo(x, y + r * 0.13); c.lineTo(x + r * 0.16, y); c.lineTo(x + r * 0.5, y); c.stroke();
}
function gauge(c, x, y, r, v, label, marks, L, redFrom = 2) { // v 0..1 over 290 degrees
  c.fillStyle = '#0b0d0f'; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); c.strokeStyle = L.edge; c.lineWidth = Math.max(3, r * 0.1); c.stroke(); const A = (t) => ((-235 + 290 * t) * Math.PI) / 180;
  c.strokeStyle = '#e9eef0'; c.lineWidth = 2; c.beginPath(); for (let i = 0; i <= 20; i++) { const a = A(i / 20), q = i % 4 ? 0.84 : 0.74; c.moveTo(x + Math.cos(a) * r * 0.9, y + Math.sin(a) * r * 0.9); c.lineTo(x + Math.cos(a) * r * q, y + Math.sin(a) * r * q); } c.stroke();
  if (redFrom < 1) { c.strokeStyle = '#e2402c'; c.lineWidth = r * 0.09; c.beginPath(); c.arc(x, y, r * 0.86, A(redFrom), A(1)); c.stroke(); }
  if (marks && r > 36) marks.forEach((m, i) => { const a = A(i / (marks.length - 1)); txt(c, m, x + Math.cos(a) * r * 0.58, y + Math.sin(a) * r * 0.58, r * 0.2, '#dfe6e8'); });
  txt(c, label, x, y + r * 0.42, Math.max(9, r * 0.17), '#9fb0b6'); const a = A(clamp(v, 0, 1)); c.strokeStyle = '#f6f8f8'; c.lineWidth = Math.max(2.5, r * 0.07); c.beginPath(); c.moveTo(x - Math.cos(a) * r * 0.16, y - Math.sin(a) * r * 0.16); c.lineTo(x + Math.cos(a) * r * 0.76, y + Math.sin(a) * r * 0.76); c.stroke(); c.fillStyle = '#33393d'; c.beginPath(); c.arc(x, y, r * 0.11, 0, TAU); c.fill();
}
function scope(c, x, y, r, d, L, round, t) { // radar picture, own nose up
  c.save(); c.beginPath(); round ? c.arc(x, y, r, 0, TAU) : c.rect(x - r, y - r, r * 2, r * 2); c.fillStyle = L.glass; c.fill(); c.clip(); const oy = y + r * 0.35; c.strokeStyle = L.ink; c.globalAlpha = 0.3; c.lineWidth = 1.5; for (const q of [0.45, 0.9, 1.35]) { c.beginPath(); c.arc(x, oy, r * q, 0, TAU); c.stroke(); } c.beginPath(); c.moveTo(x, oy); c.lineTo(x - r * 1.3, oy - r * 1.35); c.moveTo(x, oy); c.lineTo(x + r * 1.3, oy - r * 1.35); c.stroke();
  const s = Math.sin(t * 2.1) * 0.75; c.globalAlpha = 0.5; c.lineWidth = 3; c.beginPath(); c.moveTo(x, oy); c.lineTo(x + Math.sin(s) * r * 1.6, oy - Math.cos(s) * r * 1.6); c.stroke(); c.globalAlpha = 1;
  for (const b of d.blips) { const bx = x + b.x * r * 1.35, by = oy - b.y * r * 1.35, q = b.big ? 7 : 5; c.fillStyle = b.foe ? (b.lock ? '#ffffff' : '#ff6a4a') : '#6fc3ff'; if (b.ground) c.fillRect(bx - q, by - q, q * 2, q * 2); else { c.beginPath(); c.moveTo(bx, by - q * 1.3); c.lineTo(bx + q, by + q); c.lineTo(bx - q, by + q); c.closePath(); c.fill(); } if (b.lock) { c.strokeStyle = '#fff'; c.lineWidth = 2; c.strokeRect(bx - 11, by - 11, 22, 22); } }
  c.fillStyle = L.ink; c.beginPath(); c.moveTo(x, oy - 9); c.lineTo(x + 7, oy + 8); c.lineTo(x - 7, oy + 8); c.closePath(); c.fill(); c.restore();
}
function rose(c, x, y, r, d, L) { // heading, and the way to the next point
  c.save(); c.translate(x, y); c.strokeStyle = L.ink; c.lineWidth = 2; c.beginPath(); c.arc(0, 0, r * 0.82, 0, TAU); c.stroke(); c.rotate((-d.hdg * Math.PI) / 180); for (let a = 0; a < 360; a += 30) { c.save(); c.rotate((a * Math.PI) / 180); c.beginPath(); c.moveTo(0, -r * 0.82); c.lineTo(0, -r * 0.72); c.stroke(); if (a % 90 === 0) txt(c, 'NESW'[a / 90], 0, -r * 0.57, r * 0.2, L.ink); c.restore(); }
  if (d.nav !== null) { c.rotate((d.nav * Math.PI) / 180); c.strokeStyle = L.two; c.lineWidth = 4; c.beginPath(); c.moveTo(0, r * 0.3); c.lineTo(0, -r * 0.78); c.lineTo(-7, -r * 0.62); c.moveTo(0, -r * 0.78); c.lineTo(7, -r * 0.62); c.stroke(); } c.restore();
}
const bar = (c, x, y, w, h, v, col, L) => { c.strokeStyle = L.ink; c.globalAlpha = 0.6; c.lineWidth = 1.5; c.strokeRect(x, y, w, h); c.globalAlpha = 1; c.fillStyle = col; const q = clamp(v, 0, 1) * (h - 4); c.fillRect(x + 2, y + h - 2 - q, w - 4, q); };
function systems(c, x, y, w, h, d, L) { // engine, afterburner, hull, gun; stores below
  c.fillStyle = L.glass; c.fillRect(x, y, w, h); const n = [['PWR', d.thr, L.ink], ['A/B', d.ab, L.two], ['HULL', d.hull, d.hull > 0.5 ? L.ink : d.hull > 0.25 ? '#ffd24a' : '#ff5a4a'], ['HEAT', d.heat, d.heat > 0.7 ? '#ff5a4a' : L.ink]], k = w / 4; n.forEach(([t, v, col], i) => { bar(c, x + k * i + k * 0.28, y + 14, k * 0.44, h * 0.44, v, col, L); txt(c, t, x + k * (i + 0.5), y + h * 0.44 + 28, 12, L.ink); });
  d.stores.slice(0, 3).forEach((s, i) => { const yy = y + h * 0.7 + i * 19; if (s.on) { c.fillStyle = L.ink; c.globalAlpha = 0.2; c.fillRect(x + 8, yy - 9, w - 16, 18); c.globalAlpha = 1; } txt(c, s.name, x + 16, yy, 14, L.ink, 'left'); txt(c, String(s.n), x + w - 16, yy, 14, L.two, 'right'); }); txt(c, `FLR ${d.flares}`, x + w / 2, y + h - 12, 13, d.flares ? L.ink : '#ff5a4a');
}
const lamps = (c, x, y, w, d, t, few) => { const on = Math.floor(t * 5) % 2 === 0, L = [['MISSILE', d.incoming > 0 && on, '#ff3b2a'], ['LOCK', d.locked, '#63ff8f'], ['PULL UP', d.agl < 320 && d.pitch < -3 && on, '#ff3b2a'], ['GUN HOT', d.over, '#ffb229'], ['FIRE', d.hull < 0.3 && on, '#ff3b2a']].slice(0, few || 5), k = w / L.length; L.forEach(([s, v, col], i) => { box(c, x + k * i + 3, y, k - 6, 22, 3, v ? col : '#1b1411', '#0a0a0a'); txt(c, s, x + k * (i + 0.5), y + 12, 11, v ? '#140a04' : '#6b574c'); }); };
const bezel = (c, x, y, w, h, L) => { box(c, x - 13, y - 13, w + 26, h + 26, 6, '#0d0f11', L.edge); c.fillStyle = '#41494f'; for (let i = 0; i < 5; i++) { const a = x + (w * (i + 0.5)) / 5, b = y + (h * (i + 0.5)) / 5; c.fillRect(a - 7, y - 11, 14, 7); c.fillRect(a - 7, y + h + 4, 14, 7); c.fillRect(x - 11, b - 6, 7, 12); c.fillRect(x + w + 4, b - 6, 7, 12); } };

export function drawPanel(c, family, L, d, t) {
  const [W, H] = SIZE[family]; c.fillStyle = L.board; c.fillRect(0, 0, W, H); const sh = c.createLinearGradient(0, 0, 0, H); sh.addColorStop(0, 'rgba(0,0,0,0.55)'); sh.addColorStop(0.35, 'rgba(0,0,0,0.08)'); sh.addColorStop(1, 'rgba(0,0,0,0.35)'); c.fillStyle = sh; c.fillRect(0, 0, W, H);
  if (family === 'dials') {
    for (const [x, y] of [[14, 14], [W - 14, 14], [14, H - 14], [W - 14, H - 14], [W / 2, 384]]) screw(c, x, y); lamps(c, 130, 12, 380, d, t);
    c.fillStyle = '#0b0d0f'; c.beginPath(); c.arc(320, 130, 84, 0, TAU); c.fill(); horizon(c, 320, 130, 76, d, L, true); c.strokeStyle = L.edge; c.lineWidth = 8; c.beginPath(); c.arc(320, 130, 80, 0, TAU); c.stroke();
    gauge(c, 178, 108, 56, d.kmh / 2500, 'KM/H', ['0', '5', '10', '15', '20', '25'], L); gauge(c, 178, 232, 50, d.mach / 2.5, 'MACH', ['0', '.5', '1', '1.5', '2', '2.5'], L, 0.8); gauge(c, 462, 108, 56, (d.alt % 10000) / 10000, 'ALT km', ['0', '2', '4', '6', '8', '10'], L); gauge(c, 462, 232, 50, (d.g + 2) / 12, 'G', ['-2', '0', '3', '5', '8', '10'], L, 0.85);
    gauge(c, 68, 92, 38, d.thr, 'RPM', null, L, 0.93); gauge(c, 68, 184, 38, d.ab, 'A/B', null, L); gauge(c, 68, 276, 38, d.hull, 'HYD', null, L); gauge(c, 572, 92, 38, d.heat, 'GUN', null, L, 0.72);
    c.fillStyle = '#0b0d0f'; c.beginPath(); c.arc(572, 196, 48, 0, TAU); c.fill(); rose(c, 572, 196, 50, d, L); scope(c, 320, 306, 74, d, L, true, t); c.strokeStyle = L.edge; c.lineWidth = 9; c.beginPath(); c.arc(320, 306, 78, 0, TAU); c.stroke();
    box(c, 412, 308, 212, 74, 5, '#0d0f11', L.edge); d.stores.slice(0, 2).forEach((s, i) => { txt(c, s.name, 424, 330 + i * 24, 17, s.on ? L.two : '#8f9a9e', 'left'); txt(c, String(s.n), 560, 330 + i * 24, 17, s.on ? L.two : '#8f9a9e', 'right'); }); txt(c, `FLR ${d.flares}`, 594, 342, 14, d.flares ? '#cfd8da' : '#ff5a4a'); for (let i = 0; i < 6; i++) { c.fillStyle = '#9aa4a8'; c.fillRect(120 + i * 20, 330, 5, 18); c.fillStyle = '#15181a'; c.beginPath(); c.arc(122.5 + i * 20, 352, 6, 0, TAU); c.fill(); }
  } else if (family === 'mixed') {
    for (const [x, y] of [[12, 12], [W - 12, 12], [12, H - 12], [W - 12, H - 12]]) screw(c, x, y); lamps(c, 226, 10, 188, d, t, 3);
    bezel(c, 40, 48, 160, 160, L); scope(c, 120, 128, 80, d, L, false, t); txt(c, `${Math.round(d.hdg)}°`, 120, 62, 14, L.ink); if (d.rng) txt(c, `${d.rng.toFixed(1)} km`, 192, 198, 13, '#ffffff', 'right');
    bezel(c, 440, 48, 160, 160, L); systems(c, 440, 48, 160, 160, d, L);
    box(c, 232, 44, 176, 92, 5, '#0d0f11', L.edge); c.fillStyle = L.glass; c.fillRect(242, 52, 156, 34); txt(c, `${Math.round(d.kmh)}  M${d.mach.toFixed(2)}`, 320, 69, 18, L.two); for (let i = 0; i < 10; i++) { box(c, 246 + (i % 5) * 31, 92 + Math.floor(i / 5) * 20, 26, 16, 3, '#3a4248'); }
    bezel(c, 238, 166, 164, 196, L); horizon(c, 320, 248, 82, d, L, false); c.fillStyle = L.glass; c.fillRect(238, 330, 164, 32); txt(c, `ALT ${Math.round(d.alt)}   G ${d.g.toFixed(1)}`, 320, 346, 15, L.ink);
    gauge(c, 78, 304, 42, d.thr, 'RPM %', null, L, 0.94); gauge(c, 172, 304, 42, d.ab, 'FUEL', null, L); c.fillStyle = '#0b0d0f'; c.beginPath(); c.arc(520, 304, 58, 0, TAU); c.fill(); rose(c, 520, 304, 60, d, L);
  } else {
    box(c, 14, 22, W - 28, H - 58, 12, '#06090c', L.edge); const g0 = 30; c.fillStyle = L.glass; c.fillRect(26, 34, W - 52, H - 82); systems(c, 32, 40, 176, H - 96, d, L); c.strokeStyle = L.ink; c.globalAlpha = 0.35; c.lineWidth = 2; for (const x of [214, 540]) { c.beginPath(); c.moveTo(x, 40); c.lineTo(x, H - 54); c.stroke(); } c.globalAlpha = 1;
    scope(c, 377, 148, 106, d, { ...L, glass: L.glass }, false, t); txt(c, `HDG ${String(Math.round(d.hdg) % 360).padStart(3, '0')}`, 377, 50, 15, L.ink); txt(c, `${Math.round(d.kmh)} km/h`, 226, 246, 16, L.two, 'left'); txt(c, `${Math.round(d.alt)} m`, 530, 246, 16, L.two, 'right'); horizon(c, 604, 104, 58, d, L, false); rose(c, 694, 104, 48, d, L);
    txt(c, d.tname || 'NO TARGET', 648, 192, 17, d.tname ? '#ffffff' : '#50707c'); if (d.rng) txt(c, `${d.rng.toFixed(1)} km${d.locked ? '   LOCK' : ''}`, 648, 216, 15, d.locked ? '#63ff8f' : L.ink); txt(c, `M ${d.mach.toFixed(2)}    ${d.g.toFixed(1)} G`, 648, 244, 15, L.ink); lamps(c, 190, H - 30, 388, d, t); void g0;
  }
}
