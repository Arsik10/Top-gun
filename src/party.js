// Two players together: joining, leaving, keeping the line alive. Knows nothing about the battle itself (that is coop.js).
// Message = sender's number (4 bytes) + either a state packet (wire.js) or a short JSON note for joining and leaving.
import { JET_BY_ID, UPGRADES, PAINTS, EMBLEMS, TRAILS, MAX_UPGRADE, DIFFICULTIES } from './data.js';
import { CAMPAIGN, SPECIAL, buildSpecial } from './missions.js';
import { encodeState, decodeState, Reliable, MAX_PACKET } from './wire.js';
import { DirectLink } from './link.js';

const PROTO = 2, ASK_EVERY = 500, IDLE_EVERY = 330, QUIET = 4000, GONE = 15000;
const has = (o, k) => typeof k === 'string' && Object.prototype.hasOwnProperty.call(o, k), int = (v, a, b) => (Number.isFinite(v) ? Math.max(a, Math.min(b, Math.round(v))) : a), one = (list, id, other) => (list.some((x) => x.id === id) ? id : other);

// ---------- nothing from the other side is used as it comes
export function cleanName(s) { const t = typeof s === 'string' || typeof s === 'number' ? String(s).replace(/[^\p{L}\p{N} ._-]/gu, '').replace(/\s+/g, ' ').trim() : ''; return [...t].slice(0, 12).join('').trim() || 'Pilot'; }
export function cleanProfile(p) {
  p = p && typeof p === 'object' ? p : {}; const up = {}, u = p.up && typeof p.up === 'object' ? p.up : {}; for (const { id } of UPGRADES) up[id] = int(has(u, id) ? u[id] : 0, 0, MAX_UPGRADE);
  return { name: cleanName(p.name), jet: has(JET_BY_ID, p.jet) ? p.jet : 'sparrow', up, paint: one(PAINTS, p.paint, 'grey'), emblem: one(EMBLEMS, p.emblem, 'none'), trail: one(TRAILS, p.trail, 'white') };
}
// a mission is named, never sent: { t: 'c', id } from the campaign, { t: 's', op, side, diff, tier } a special operation
export function cleanMission(m) {
  if (!m || typeof m !== 'object') return null;
  if (m.t === 'c') return CAMPAIGN.some((x) => x.id === m.id) ? { t: 'c', id: m.id } : null;
  if (m.t === 's' && SPECIAL.some((x) => x.id === m.op) && (m.side === 0 || m.side === 1)) return { t: 's', op: m.op, side: m.side, diff: one(DIFFICULTIES, m.diff, 'veteran'), tier: int(m.tier, 1, 5) };
  return null;
}
export const missionFrom = (m) => (m.t === 'c' ? CAMPAIGN.find((x) => x.id === m.id) : buildSpecial(m.op, m.side, m.diff, m.tier));

export class Session {
  // ask(name, answer, kind of link): the host decides about a guest.   on(kind, value): link, joined, failed, left, shaky, event, state
  // who: a random mark of this installation; with it a friend who lost the line gets back in without being asked about again
  constructor({ host, links, profile, ask, on, who = '', clock = () => performance.now() }) {
    this.host = host; this.who = who; this.known = new Set(); this.mateWho = ''; this.version = PROTO; this.profile = cleanProfile(profile); this.ask = ask || ((n, answer) => answer(true)); this.on = on; this.clock = clock;
    this.id = 1 + Math.floor(Math.random() * 4294967290); this.epoch = 0; this.over = false; this.patience = GONE; this.asked = new Map(); this.links = []; this.mate = null; this.mateId = 0; this.fresh(); for (const l of links) this.add(l);
  }
  fresh() { this.rel = new Reliable(); this.seq = 0; this.last = -1; this.heard = this.clock(); this.sent = this.pinged = this.warm = -1e9; this.shaky = false; this.rtt = 0; this.via = null; this.fast = false; this.fastHeard = 0; if (this.direct) this.direct.close(); this.direct = null; }
  add(link) { link.onmessage = (b) => this.receive(link, b); link.onstate = (state) => this.on('link', { kind: link.kind, state, link }); this.links.push(link); }
  drop(link) { this.links = this.links.filter((l) => l !== link); link.close(); }
  get line() { return { kind: this.fast ? 'direct' : this.via ? this.via.kind : '', rtt: Math.round(this.rtt) }; }

  // ---------- sending
  raw(body, link) { const b = new Uint8Array(4 + body.length); new DataView(b.buffer).setUint32(0, this.id); b.set(body, 4); link.send(b); }
  note(o, link) { const b = new TextEncoder().encode(JSON.stringify(o)); if (link) this.raw(b, link); else for (const l of this.via ? [this.via] : this.links) this.raw(b, l); }
  push(ev) { if (this.mate) this.rel.push(ev); } // arrives exactly once, in order
  flush() { this.sendState([], [], 0); } // now, not with the next regular packet
  sendState(craft, shots, epoch = this.epoch) {
    if (!this.mate) return; const t = this.clock(); this.sent = t; this.seq = (this.seq + 1) & 0xffff;
    const b = encodeState({ epoch, seq: this.seq, ack: this.rel.got, time: Math.max(0, Math.floor(t)) >>> 0, craft, shots, events: this.rel.pack(t, MAX_PACKET - 2600) });
    this.raw(b, this.fast ? this.direct : this.via); if (this.fast && t - this.warm > 1500) { this.warm = t; this.note({ t: 'warm', to: this.mateId }, this.via); } // keep the detour ready
  }
  setProfile(p) { this.profile = cleanProfile(p); this.push({ k: 'prof', p: this.profile }); }

  // ---------- receiving
  receive(link, b) {
    if (!b || b.length < 5 || b.length > MAX_PACKET + 4) return; const from = new DataView(b.buffer, b.byteOffset, b.byteLength).getUint32(0), body = b.subarray(4); if (from === this.id) return;
    if (body[0] === 0x7b) { if (body.length > 1500) return; let m; try { m = JSON.parse(new TextDecoder().decode(body)); } catch (e) { return; } if (m && typeof m === 'object' && typeof m.t === 'string' && (m.to === undefined || m.to === this.id)) this.control(link, from, m); } else if (this.mateId && from === this.mateId) this.packet(link, body);
  }
  control(link, from, m) {
    if (from && from === this.mateId) {
      this.heard = this.clock(); if (m.t === 'bye') return this.left('left the party'); if (m.t === 'ping' && Number.isFinite(m.s)) return this.note({ t: 'pong', to: from, s: m.s }, this.fast ? this.direct : link);
      if (m.t === 'pong' && Number.isFinite(m.s)) { const r = this.clock() - m.s; if (r >= 0 && r < 20000) this.rtt = this.rtt ? this.rtt + (r - this.rtt) * 0.3 : r; return; }
    }
    if (this.host && m.t === 'join' && from) {
      if (m.v !== this.version) return this.note({ t: 'version', to: from }, link); const who = typeof m.w === 'string' && m.w.length > 5 ? m.w.slice(0, 40) : '';
      if (this.mateId && from !== this.mateId) { if (who && who === this.mateWho) this.left('lost the connection', true); else return this.note({ t: 'full', to: from }, link); } // the friend's game has started anew
      const a = this.asked.get(from), yes = () => this.note({ t: 'welcome', to: from, p: this.profile }, link); if (from === this.mateId) return yes(); if (a === false) return this.note({ t: 'no', to: from }, link); if (a !== undefined) return; // still thinking
      const p = cleanProfile(m.p); this.asked.set(from, null); if (this.asked.size > 50) this.asked.clear();
      const take = (ok) => { if (!ok) { this.asked.set(from, false); return; } this.asked.delete(from); if (this.mateId) return; this.mateWho = who; if (who) this.known.add(who); this.meet(from, p, link, yes); }; if (who && this.known.has(who)) take(true); else this.ask(p.name, take, link.kind);
    } else if (!this.host && !this.mateId && m.to === this.id) {
      if (m.t === 'welcome') this.meet(from, cleanProfile(m.p), link);
      else if (!this.over && ['full', 'no', 'version'].includes(m.t)) { this.over = true; this.on('failed', { full: 'That party is already full.', no: 'The host declined.', version: 'Your friend has a different version of the game. Install the same version on both devices.' }[m.t]); }
    }
  }
  meet(from, profile, link, greet) {
    this.fresh(); this.mateId = from; this.mate = profile; this.via = link; this.heard = this.clock(); if (greet) greet(); this.on('joined', profile);
    if (link.kind === 'internet' && this.host) this.connectDirectly();
  }
  connectDirectly() { // try for a direct line; the detour stays in use until it stands
    const d = (this.direct = new DirectLink({ host: this.host, signal: (m) => this.push({ k: 'rtc', m }) })); d.onmessage = (b) => { this.fastHeard = this.clock(); this.receive(d, b); };
    d.onstate = (s) => { if (this.direct !== d) return; this.fast = s === 'open'; this.fastHeard = this.clock(); if (s === 'closed') this.direct = null; this.on('link', { kind: 'direct', state: s, link: d }); };
  }
  packet(link, body) {
    const s = decodeState(body); if (!s) return; const t = (this.heard = this.clock()); if (this.shaky) { this.shaky = false; this.on('shaky', false); } this.rel.ack(s.ack);
    const news = s.epoch && s.epoch === this.epoch && ((s.seq - this.last) & 0xffff) < 0x8000; if (news) this.last = s.seq;
    for (const ev of this.rel.take(s.events)) {
      if (ev.k === 'prof') { this.mate = cleanProfile(ev.p); this.on('mate', this.mate); } else if (ev.k === 'rtc') { if (!this.direct && !this.host) this.connectDirectly(); if (this.direct && ev.m && typeof ev.m === 'object') this.direct.take(ev.m); } else this.on('event', ev);
      if (!this.mate) return; // the event ended the party
    }
    if (news && s.epoch === this.epoch) { s.at = t; this.on('state', s); }
  }

  // ---------- several times a second
  tick(t = this.clock()) {
    if (!this.mate) { if (!this.host && !this.over && t - this.sent >= ASK_EVERY) { this.sent = t; this.note({ t: 'join', v: this.version, w: this.who, p: this.profile }); } return; }
    if (t - this.sent >= IDLE_EVERY) this.sendState([], [], 0);
    if (t - this.pinged >= 2000) { this.pinged = t; this.note({ t: 'ping', to: this.mateId, s: t }, this.fast ? this.direct : this.via); }
    if (this.fast && t - this.fastHeard > 2500 && t - this.heard < 2500) { this.fast = false; } else if (this.direct && this.direct.state === 'open' && !this.fast && t - this.fastHeard < 500) this.fast = true;
    const quiet = t - this.heard; if (quiet > this.patience) this.left('lost the connection', true); else if (quiet > QUIET && !this.shaky) { this.shaky = true; this.on('shaky', true); }
  }
  left(why, lost = false) { const name = this.mate.name; this.mate = null; this.mateId = 0; this.fresh(); if (!this.host) this.over = true; this.on('left', { name, why, lost }); }
  close() { if (this.mate) for (let i = 0; i < 2; i++) this.note({ t: 'bye', to: this.mateId }, this.via); this.on = () => {}; this.over = true; this.mate = null; this.mateId = 0; if (this.direct) this.direct.close(); const l = this.links; this.links = []; setTimeout(() => l.forEach((q) => q.close()), 120); }
}
