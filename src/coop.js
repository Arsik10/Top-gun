// One battle on two devices. The host runs the mission, the enemies and everybody's hull; each device flies its own jet and decides
// what its own weapons hit. Everything that belongs to the other device is shown from its reports, a moment late and smoothed.
import * as THREE from 'three';
import { JET_BY_ID } from './data.js';

const V = THREE.Vector3, PI2 = Math.PI * 2, clamp = (x, a, b) => (x < a ? a : x > b ? b : x);
const num = (v, a, b, d = 0) => (typeof v === 'number' && Number.isFinite(v) ? clamp(v, a, b) : d), label = (s, n = 28) => (typeof s === 'string' ? s.replace(/[<>&]/g, '').slice(0, n) : ''); // plain text, whatever was sent
const _q = new THREE.Quaternion();

// reports of one aircraft or missile over time
class Track {
  constructor() { this.s = []; }
  push(t, r) { const s = this.s; if (s.length && t <= s[s.length - 1].t) return; r.t = t; s.push(r); if (s.length > 30) s.shift(); }
  at(t) { const s = this.s; let i = s.length - 1; while (i > 0 && s[i].t > t) i--; const a = s[i], b = s[i + 1]; return b && t > a.t ? [a, b, (t - a.t) / (b.t - a.t), 0] : [a, a, 0, clamp(t - a.t, 0, 1000) / 1000]; } // before, after, how far between, seconds beyond the newest
}

export class Coop {
  constructor(session) { this.session = session; this.host = session.host; this.g = null; this.early = []; }
  get mate() { return this.session.mate; }
  get now() { return this.session.clock(); }

  // both devices: a mission is about to be built
  begin(epoch) { this.session.epoch = epoch; this.g = null; this.early = []; this.waiting = true; this.since = this.now; this.off = null; this.jit = 0; this.sentAt = -1e9; this.ids = new Map(); this.nextId = 1; this.shotId = 1; this.hits = new Map(); this.ghosts = new Map(); this.hudSent = ''; this.hudAt = -1e9; this.hullAt = 0; }
  attach(g) { this.g = g; if (!this.host) this.tell({ k: 'ready' }); for (const ev of this.early.splice(0)) this.event(ev); }
  enter(g) { // host: the friend joins a battle that is already running
    for (const u of [...g.aircraft, ...g.grounds]) u.nid = 0; for (const m of g.missiles) m.id = 0; g.net = this;
    const b = g.behind(g.player), m = g.addMate(this.mate, { x: b.pos.x, y: b.pos.y, z: b.pos.z, heading: 0, speed: b.speed }); m.revive(b.pos, b.path, b.speed); this.attach(g); this.put('put', m);
  }
  detach(g) { if (this.g === g) { this.g = null; this.session.epoch = 0; this.early = []; } } // not if the next mission has begun already
  tell(ev) { ev.e = this.session.epoch; this.session.push(ev); }
  name(e) { e.nid = this.nextId++; this.ids.set(e.nid, e); return e.nid; }
  makeTrack() { return new Track(); }

  // ---------- the other device's clock: when was this sent, and how late do its packets come
  get then() { const gap = this.session.line.kind === 'internet' ? 84 : 50; return this.off === null ? null : this.now - this.off - clamp(gap * 1.3 + this.jit * 2.5, 70, 330); }
  state(s) {
    if (!this.g) return; const d = s.at - s.time; if (this.off === null || d < this.off || d > this.off + 5000) this.off = d; else this.off += (d - this.off) * 0.004; this.jit += (d - this.off - this.jit) * 0.08;
    if (!this.host) this.waiting = false;
    for (const c of s.craft) { const e = this.host ? this.g.mate : this.ids.get(c.id); if (e && e.remote && e.alive) e.remote.push(s.time, c); }
    const seen = new Set(); for (const c of s.shots) { seen.add(c.id); let m = this.ghosts.get(c.id); if (!m) { m = this.g.ghostMissile(c.kind === 1, this.ids.get(c.to) || null); m.track = new Track(); this.ghosts.set(c.id, m); } m.target = this.ids.get(c.to) || null; m.track.push(s.time, c); }
    for (const [id, m] of this.ghosts) if (!seen.has(id)) { m.dead = true; this.ghosts.delete(id); }
  }
  // moves an aircraft of the other device; false if nothing is known yet
  follow(a) {
    const t = this.then, k = a.remote; if (t === null || !k.s.length) return false; const [p, n, f, more] = k.at(t), far = Math.hypot(n.x - p.x, n.y - p.y, n.z - p.z) > 700, w = far ? 1 : f;
    a.path.set(...p.q); if (w) a.path.slerp(_q.set(...n.q), w); let db = n.bank - p.bank; db -= PI2 * Math.round(db / PI2); a.bank = p.bank + db * w; a.speed = p.speed + (n.speed - p.speed) * w;
    a.pos.set(p.x + (n.x - p.x) * w, p.y + (n.y - p.y) * w, p.z + (n.z - p.z) * w); if (more) a.pos.addScaledVector(_f.set(0, 0, -1).applyQuaternion(a.path), a.speed * more);
    const s = f > 0.5 ? n : p; a.ab = s.ab; a.input.brake = s.brake; a.input.gun = s.gun; a.pull = s.pull; if (this.host) a.god = s.god; else a.hp = Math.max(1, s.hp * a.maxHp); return true;
  }
  fly(m, dt) { const t = this.then; if (t === null || !m.track.s.length) return; const [p, n, f, more] = m.track.at(t); m.prev.copy(m.pos); m.pos.set(p.x + (n.x - p.x) * f, p.y + (n.y - p.y) * f, p.z + (n.z - p.z) * f); m.dir.set(p.d[0] + (n.d[0] - p.d[0]) * f, p.d[1] + (n.d[1] - p.d[1]) * f, p.d[2] + (n.d[2] - p.d[2]) * f).normalize(); if (more) m.pos.addScaledVector(m.dir, 800 * more); if (m.life > 0.1 && dt > 0) m.speed = m.pos.distanceTo(m.prev) / dt; }

  // ---------- every frame, after the battle has moved
  after() {
    const g = this.g, t = this.now; if (!g) return;
    if (this.host) {
      for (const a of g.aircraft) if (!a.nid && a.alive) { const i = this.name(a), at = { x: +a.pos.x.toFixed(1), y: +a.pos.y.toFixed(1), z: +a.pos.z.toFixed(1), h: +Math.atan2(a.fwd.x, -a.fwd.z).toFixed(3) }; if (a.isMate) this.tell({ k: 'you', i }); else this.tell({ k: 'new', i, ...(a.isPlayer ? { w: 'pilot' } : a.born), ...at }); }
      for (const u of g.grounds) if (!u.nid) { const i = this.name(u); u.told = u.maxHp; this.tell({ k: 'new', i, ...u.born, o: u.objective ? 1 : 0 }); if (!u.alive) this.tell({ k: 'kill', i, b: 0 }); }
      if (t - this.hullAt > 300) { this.hullAt = t; for (const u of g.grounds) if (u.alive && u.told !== u.hp) { u.told = u.hp; this.tell({ k: 'hull', i: u.nid, h: Math.round(u.hp) }); } }
      const n = g.navPoint, hud = { k: 'hud', o: g.objective, n: n ? [Math.round(n.x), Math.round(n.y), Math.round(n.z)] : 0, l: g.navLabel || '', r: g.roof ? 1 : 0, p: g.phaseIdx, w: g.wave }, s = JSON.stringify(hud); if (s !== this.hudSent && (t - this.hudAt > 450 || this.phaseSent !== g.phaseIdx)) { this.hudSent = s; this.hudAt = t; this.phaseSent = g.phaseIdx; this.tell(hud); }
      if (this.waiting && t - this.since > 25000) this.waiting = false; // the friend's device never got there: go on alone
    }
    const every = this.session.line.kind === 'internet' ? 83 : 50; if (t - this.sentAt < every - 4) return; this.sentAt = t;
    for (const [u, d] of this.hits) this.tell({ k: 'hit', i: u.nid, d: Math.round(d * 10) / 10 }); this.hits.clear();
    const craft = []; for (const a of g.aircraft) if (a.alive && !a.remote && a.nid) craft.push({ id: a.nid, x: a.pos.x, y: a.pos.y, z: a.pos.z, q: [a.path.x, a.path.y, a.path.z, a.path.w], bank: a.bank, speed: a.speed, hp: a.hp / a.maxHp, pull: a.pose.p, ab: a.ab, gun: a.input.gun && !!a.gun && !a.gun.over, brake: a.input.brake, god: a.isPlayer && !!g.cheats.god });
    const shots = []; for (const m of g.missiles) if (!m.ghost && !m.dead) { m.id = m.id || this.shotId++; shots.push({ id: m.id, x: m.pos.x, y: m.pos.y, z: m.pos.z, d: [m.dir.x, m.dir.y, m.dir.z], to: m.target && m.target.nid ? m.target.nid : 0, kind: m.def.kind === 'rocket' ? 1 : 0 }); }
    this.session.sendState(craft, shots);
  }

  // ---------- called by the battle
  hit(e, d, src) { if (this.host || e.isPlayer) return false; if (src === this.g.player && d > 0) this.hits.set(e, (this.hits.get(e) || 0) + d); return true; } // true: not ours to decide
  hurt(a, d) { if (this.host && a.isMate) this.tell({ k: 'hurt', h: +a.hp.toFixed(1), d: +d.toFixed(1) }); }
  killed(e, src, crash) { if (this.applying) return; if (this.host) { if (e.nid) this.tell({ k: 'kill', i: e.nid, b: src && src.nid ? src.nid : 0, c: crash ? 1 : 0 }); } else if (e.isPlayer) this.tell({ k: 'down' }); }
  boomed(p, size) { this.tell({ k: 'boom', p: [Math.round(p.x), Math.round(p.y), Math.round(p.z)], s: +size.toFixed(1) }); }
  flared(a) { if (!a.remote && a.nid) this.tell({ k: 'flare', i: a.nid }); }
  radioed(t, w) { if (this.host) this.tell({ k: 'radio', t, w }); }
  ended(win, reason) { if (this.host) this.tell({ k: 'end', w: win ? 1 : 0, r: reason || '' }); }
  flak(u, t) { if (this.host && t && t.nid && u.nid) this.tell({ k: 'flak', i: u.nid, t: t.nid }); }
  aim(e) { if (this.host && e.nid) this.tell({ k: 'aim', i: e.nid }); }
  repaired() { if (!this.host) this.tell({ k: 'fix' }); }
  back(a) { if (this.host) this.put('back', a); }
  put(k, a) { this.tell({ k, i: a.nid, p: a.pos.toArray().map((v) => +v.toFixed(1)), q: a.path.toArray().map((v) => +v.toFixed(4)), s: +a.speed.toFixed(1) }); }

  // ---------- news from the other device
  event(ev) {
    if (ev.e !== this.session.epoch) return; if (!this.g) { if (this.early.length < 2000) this.early.push(ev); return; }
    this.applying = true; try { this.host ? this.fromGuest(ev) : this.fromHost(ev); } finally { this.applying = false; }
  }
  fromGuest(ev) {
    const g = this.g, m = g.mate; if (!m) return;
    switch (ev.k) {
      case 'ready': this.waiting = false; break;
      case 'hit': { const e = this.ids.get(ev.i); if (e && e.alive && e.team === 1) { this.applying = false; e.damage(num(ev.d, 0, 5000), m, m.pos); if (e.isAircraft && e.ai && Math.random() < 0.3) e.jinkT = 1.6; } break; }
      case 'down': if (m.alive) { this.applying = false; m.crashed = true; m.kill(m.lastHitBy, true); } break;
      case 'flare': if (m.alive) g.spawnFlare(m); break;
      case 'fix': if (m.alive) m.hp = m.maxHp; break;
      case 'boom': this.blast(ev); break;
    }
  }
  fromHost(ev) {
    const g = this.g, e = this.ids.get(ev.i);
    switch (ev.k) {
      case 'you': g.player.nid = num(ev.i, 1, 65535); this.ids.set(g.player.nid, g.player); break;
      case 'new': if (!e && this.ids.size < 120) { const u = g.addRemote(ev); if (u) { u.nid = num(ev.i, 1, 65535); this.ids.set(u.nid, u); } } break;
      case 'kill': if (e && e.alive) { if (!e.isAircraft) e.kill(this.ids.get(ev.b) || null); else { e.crashed = !!ev.c; e.kill(this.ids.get(ev.b) || null, !!ev.c); } } break;
      case 'hurt': { const p = g.player; if (p.alive) { p.hp = num(ev.h, 0, p.maxHp, p.hp); g.onPlayerHit(num(ev.d, 0, 999)); } break; }
      case 'hull': if (e && !e.isAircraft && e.alive) e.hp = num(ev.h, 1, e.maxHp, e.hp); break;
      case 'hud': g.objective = label(ev.o, 200); g.navPoint = Array.isArray(ev.n) ? new V(num(ev.n[0], -1e5, 1e5), num(ev.n[1], -1e5, 1e5), num(ev.n[2], -1e5, 1e5)) : null; g.navLabel = label(ev.l, 16); g.roof = ev.r && g.mission.roof ? g.mission.roof : null; g.wave = num(ev.w, 0, 999); if (ev.p !== g.phaseIdx) { g.phaseIdx = num(ev.p, -1, 99); g.objFlash = 3; } break;
      case 'radio': g.radio(label(ev.t, 200), label(ev.w, 24), true); break;
      case 'flare': if (e && e.isAircraft && e.alive) g.spawnFlare(e); break;
      case 'flak': { const t = this.ids.get(ev.t); if (e && !e.isAircraft && e.alive && t && t.isAircraft) e.show(t); break; }
      case 'boom': this.blast(ev); break;
      case 'aim': if (e && e.alive) g.aimAt(e, true); break;
      case 'put': case 'back': { const a = ev.k === 'put' ? g.player : e; if (!a || !a.isAircraft || (a === e && a.alive) || !Array.isArray(ev.p) || !Array.isArray(ev.q)) break; const q = new THREE.Quaternion(...[0, 1, 2, 3].map((i) => num(ev.q[i], -1, 1))); if (q.lengthSq() < 0.2) q.set(0, 0, 0, 1); a.revive(new V(...[0, 1, 2].map((i) => num(ev.p[i], -1e5, 1e5))), q.normalize(), num(ev.s, 50, 700, 200)); } break;
      case 'end': g.end(!!ev.w, label(ev.r, 80)); break;
    }
  }
  blast(ev) { if (Array.isArray(ev.p)) this.g.boom(new V(num(ev.p[0], -1e5, 1e5), num(ev.p[1], -1e5, 1e5), num(ev.p[2], -1e5, 1e5)), num(ev.s, 0.3, 5, 1)); }
}
const _f = new V();
export const knownJet = (id) => (Object.prototype.hasOwnProperty.call(JET_BY_ID, id) ? id : 'sparrow');
