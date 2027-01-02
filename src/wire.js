// What two devices say to each other: small state packets many times a second, which may get lost, and events that must arrive
// exactly once (they ride along in the packets until the other side confirms them). Nothing received is trusted.
const TYPE = 0xa7, VERSION = 1, HEAD = 18, CRAFT = 30, SHOT = 20;
export const MAX_PACKET = 12288;
const cl = (v, a, b) => Math.round(v < a ? a : v > b ? b : v || 0);
const text = { enc: new TextEncoder(), dec: new TextDecoder() };

// craft: { id, x, y, z, q: [x, y, z, w], bank, speed, hp: 0..1, pull: -1..1, ab, gun, brake, god }   shots: { id, x, y, z, d: [x, y, z], to, kind }
export function encodeState({ epoch, seq, ack, time, craft = [], shots = [], events = [] }) {
  const ev = events.length ? text.enc.encode(JSON.stringify(events)) : new Uint8Array(0), nc = Math.min(255, craft.length), ns = Math.min(255, shots.length);
  const out = new Uint8Array(HEAD + nc * CRAFT + ns * SHOT + ev.length), d = new DataView(out.buffer);
  d.setUint8(0, TYPE); d.setUint8(1, VERSION); d.setUint16(2, epoch); d.setUint16(4, seq); d.setUint32(6, ack); d.setUint32(10, time); d.setUint8(14, nc); d.setUint8(15, ns); d.setUint16(16, ev.length);
  let p = HEAD;
  for (let i = 0; i < nc; i++, p += CRAFT) {
    const c = craft[i]; d.setUint16(p, c.id); d.setFloat32(p + 2, c.x); d.setFloat32(p + 6, c.y); d.setFloat32(p + 10, c.z);
    for (let k = 0; k < 4; k++) d.setInt16(p + 14 + k * 2, cl(c.q[k] * 32767, -32767, 32767));
    d.setInt16(p + 22, cl(c.bank * 10000, -32767, 32767)); d.setUint16(p + 24, cl(c.speed * 50, 0, 65535));
    d.setUint8(p + 26, (c.ab ? 1 : 0) | (c.gun ? 2 : 0) | (c.brake ? 4 : 0) | (c.god ? 8 : 0)); d.setUint8(p + 27, cl(c.hp * 255, 0, 255)); d.setInt8(p + 28, cl(c.pull * 127, -127, 127));
  }
  for (let i = 0; i < ns; i++, p += SHOT) {
    const s = shots[i]; d.setUint16(p, s.id); d.setFloat32(p + 2, s.x); d.setFloat32(p + 6, s.y); d.setFloat32(p + 10, s.z);
    for (let k = 0; k < 3; k++) d.setInt8(p + 14 + k, cl(s.d[k] * 127, -127, 127)); d.setUint16(p + 17, s.to || 0); d.setUint8(p + 19, s.kind || 0);
  }
  out.set(ev, p); return out;
}

export function decodeState(bytes) {
  try {
    if (!bytes || bytes.length < HEAD || bytes.length > MAX_PACKET) return null;
    const d = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength); if (d.getUint8(0) !== TYPE || d.getUint8(1) !== VERSION) return null;
    const nc = d.getUint8(14), ns = d.getUint8(15), el = d.getUint16(16); if (bytes.length !== HEAD + nc * CRAFT + ns * SHOT + el) return null;
    const s = { epoch: d.getUint16(2), seq: d.getUint16(4), ack: d.getUint32(6), time: d.getUint32(10), craft: [], shots: [], events: [] }; let p = HEAD;
    for (let i = 0; i < nc; i++, p += CRAFT) {
      const q = [0, 1, 2, 3].map((k) => d.getInt16(p + 14 + k * 2) / 32767), l = Math.hypot(...q), c = { id: d.getUint16(p), x: d.getFloat32(p + 2), y: d.getFloat32(p + 6), z: d.getFloat32(p + 10) };
      if (!(l > 0.5) || !(Math.abs(c.x) < 1e6 && Math.abs(c.y) < 1e6 && Math.abs(c.z) < 1e6)) return null; // also catches NaN
      const f = d.getUint8(p + 26); s.craft.push(Object.assign(c, { q: q.map((v) => v / l), bank: d.getInt16(p + 22) / 10000, speed: d.getUint16(p + 24) / 50, hp: d.getUint8(p + 27) / 255, pull: d.getInt8(p + 28) / 127, ab: !!(f & 1), gun: !!(f & 2), brake: !!(f & 4), god: !!(f & 8) }));
    }
    for (let i = 0; i < ns; i++, p += SHOT) {
      const c = { id: d.getUint16(p), x: d.getFloat32(p + 2), y: d.getFloat32(p + 6), z: d.getFloat32(p + 10), d: [0, 1, 2].map((k) => d.getInt8(p + 14 + k) / 127), to: d.getUint16(p + 17), kind: d.getUint8(p + 19) };
      if (!(Math.abs(c.x) < 1e6 && Math.abs(c.y) < 1e6 && Math.abs(c.z) < 1e6)) return null; s.shots.push(c);
    }
    if (el) { s.events = JSON.parse(text.dec.decode(bytes.subarray(p))); if (!Array.isArray(s.events)) return null; }
    return s;
  } catch (e) { return null; }
}

const REPEAT = 300, WINDOW = 4096; // ms until an unconfirmed event is sent again; how far ahead events may arrive
export class Reliable {
  constructor() { this.out = []; this.next = 1; this.got = 0; this.early = new Map(); } // got: everything up to this number has arrived
  push(ev) { this.out.push({ n: this.next++, ev, at: -1e9, size: JSON.stringify(ev).length * 1.15 + 12 }); }
  pack(now, max) { // what goes into the next packet, oldest first, at most about `max` bytes
    const list = []; let used = 2;
    for (const e of this.out) { if (now - e.at < REPEAT) continue; if (used + e.size > max && list.length) break; used += e.size; e.at = now; list.push([e.n, e.ev]); }
    return list;
  }
  ack(n) { while (this.out.length && this.out[0].n <= n) this.out.shift(); }
  take(list) { // returns the events that are new, in order
    const news = []; if (!Array.isArray(list)) return news;
    for (const e of list) { if (!Array.isArray(e)) continue; const [n, ev] = e; if (Number.isInteger(n) && n > this.got && n <= this.got + WINDOW && ev && typeof ev === 'object' && !Array.isArray(ev)) this.early.set(n, ev); }
    while (this.early.has(this.got + 1)) { const ev = this.early.get(++this.got); this.early.delete(this.got); news.push(ev); }
    return news;
  }
}
