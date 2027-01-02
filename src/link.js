// Ways to reach another device. All of them carry small binary messages that may get lost: { kind, send(bytes), onmessage, onstate, close() }.
import nacl from 'tweetnacl';

const LETTERS = '23456789ABCDEFGHJKMNPQRSTUVWXYZ'; // without the ones that look alike
export const CODE_LEN = 6, HUB_PORT = 47800;
// free public MQTT servers, also used by other peer-to-peer projects. Everything sent through them is encrypted with the party code.
// the first one uses the port of ordinary websites, which school and hotel networks let through
export const RELAYS = ['wss://mqtt.eclipseprojects.io/mqtt', 'wss://broker.emqx.io:8084/mqtt', 'wss://broker.hivemq.com:8884/mqtt', 'wss://test.mosquitto.org:8081/mqtt'];
const now = () => Date.now(), utf8 = (s) => new TextEncoder().encode(s), hex = (b) => [...b].map((v) => v.toString(16).padStart(2, '0')).join('');

export function newCode() { let s = ''; while (s.length < CODE_LEN) for (const v of nacl.randomBytes(16)) if (v < 248 && s.length < CODE_LEN) s += LETTERS[v % 31]; return s; }
export function cleanCode(t) { const s = String(t || '').toUpperCase().replace(/[\s-]/g, ''); return s.length === CODE_LEN && [...s].every((c) => LETTERS.includes(c)) ? s : null; }

// ---------- nearby: a WebSocket hub that one of the phones runs
const FULL = 4003; // closing code of Hub.java: two are connected already
export class HubLink { // url: text, or a function that gives the address for each attempt.  keep: never give up, even if the first attempt fails
  constructor(url, { keep = false } = {}) { this.kind = 'nearby'; this.onmessage = this.onstate = () => {}; this.url = url; this.keep = keep; this.done = false; this.open(); }
  open() {
    const ws = (this.ws = new WebSocket(typeof this.url === 'function' ? this.url() : this.url)); ws.binaryType = 'arraybuffer'; let stood = false; ws.onopen = () => { stood = true; this.onstate('open'); };
    let over = false; const end = (code) => { if (over || this.done) return; over = true; if (code !== FULL) this.keep = this.keep || stood; else if (!this.keep) this.done = true; this.onstate(code === FULL ? 'full' : 'closed'); if (this.keep && !this.done) this.again = setTimeout(() => this.open(), 900); }; // a break: try again until somebody closes this link
    ws.onclose = (e) => end(e && e.code); ws.onerror = () => { if (ws.readyState !== 1) setTimeout(() => end(0), 50); }; // refused; the closing code, if there is one, comes right after
    ws.onmessage = (e) => { if (e.data instanceof ArrayBuffer) this.onmessage(new Uint8Array(e.data)); };
  }
  send(b) { if (this.ws.readyState === 1 && this.ws.bufferedAmount < 60000) this.ws.send(b); } // a clogged line: skip, newer data follows
  close() { this.done = true; clearTimeout(this.again); this.onstate = this.onmessage = () => {}; try { this.ws.close(); } catch (e) { /* already closed */ } }
}

// ---------- internet: one connection to an MQTT server over WebSocket, quality 0 only
class Mqtt {
  constructor(url, topicIn, topicOut, on, pingEvery) {
    this.url = url; this.out = utf8(topicOut); this.up = false; this.buf = new Uint8Array(0); this.on = on; const ws = (this.ws = new WebSocket(url, 'mqtt')); ws.binaryType = 'arraybuffer';
    ws.onopen = () => { const id = utf8('pgs' + hex(nacl.randomBytes(8))); this.put(0x10, [0, 4, 77, 81, 84, 84, 4, 2, 0, 30, 0, id.length, ...id]); };
    ws.onmessage = (e) => { if (!(e.data instanceof ArrayBuffer)) return; this.unheard = 0; const b = new Uint8Array(this.buf.length + e.data.byteLength); b.set(this.buf); b.set(new Uint8Array(e.data), this.buf.length); this.buf = b; this.parse(topicIn); };
    ws.onclose = () => this.end(); ws.onerror = () => { if (ws.readyState !== 1) this.end(); };
    this.late = setTimeout(() => { if (!this.up) this.close(); }, 9000); this.unheard = 0; this.ping = setInterval(() => { if (!this.up) return; if (++this.unheard > 2) return this.close(); this.put(0xc0, []); }, pingEvery); // two questions without an answer: the line is dead
  }
  put(head, body, more) { // fixed header with a variable length, then the body
    const n = body.length + (more ? more.length : 0), h = [head]; let v = n; do { h.push((v & 127) | (v > 127 ? 128 : 0)); v >>= 7; } while (v);
    const b = new Uint8Array(h.length + n); b.set(h); b.set(body, h.length); if (more) b.set(more, h.length + body.length); if (this.ws.readyState === 1 && this.ws.bufferedAmount < 60000) this.ws.send(b);
  }
  parse(topicIn) {
    for (;;) {
      const b = this.buf; let n = 0, k = 1, f = 1; for (;; k++) { if (b.length <= k) return; n += (b[k] & 127) * f; f *= 128; if (!(b[k] & 128)) break; if (k > 3) return this.close(); } k++;
      if (n > 60000) return this.close(); if (b.length < k + n) return; const type = b[0] >> 4, body = b.subarray(k, k + n); this.buf = b.slice(k + n);
      if (type === 2) { if (body[1]) return this.close(); const t = utf8(topicIn); this.put(0x82, [0, 1, t.length >> 8, t.length & 255, ...t, 0]); } // connected: subscribe
      else if (type === 9) { this.up = true; this.on.up(this); } else if (type === 3) this.on.data(this, body.subarray(2 + ((body[0] << 8) | body[1]) + (b[0] & 6 ? 2 : 0)));
    }
  }
  publish(data) { this.put(0x30, [this.out.length >> 8, this.out.length & 255, ...this.out], data); }
  end() { if (this.dead) return; this.dead = true; this.up = false; clearTimeout(this.late); clearInterval(this.ping); this.on.down(this); }
  close() { try { if (this.up) this.put(0xe0, []); this.ws.close(); } catch (e) { /* already closed */ } this.end(); }
}

// Host and guest meet on a topic derived from the party code. All servers are tried at once, so one that is down or blocked does not matter;
// the host settles on the first one where the guest shows up, the guest follows.
export class RelayLink {
  constructor({ code, host, urls = RELAYS, pingEvery = 12000 }) {
    this.pingEvery = pingEvery;
    this.kind = 'internet'; this.host = host; this.onmessage = this.onstate = () => {}; this.active = null; this.heard = 0; this.since = 0; this.open = false;
    let h = utf8('pulling-gs/1/' + code); for (let i = 0; i < 3000; i++) h = nacl.hash(h); this.key = h.slice(32); const t = 'pgs1/' + hex(h.slice(0, 10)); this.topics = host ? [t + '/g', t + '/h'] : [t + '/h', t + '/g'];
    this.slots = urls.map((url) => ({ url, m: null, next: 0, fails: 0 })); this.timer = setInterval(() => this.care(), 500); this.care();
  }
  care() { // keeps the connections that are needed
    const t = now(); if (this.active && t - this.heard > 5000) this.active = null; const settled = this.active && t - this.since > 8000;
    for (const s of this.slots) {
      if (settled && s.m !== this.active) { if (s.m) { const m = s.m; s.m = null; m.close(); } continue; }
      if (!s.m && t >= s.next) { s.m = new Mqtt(s.url, ...this.topics, { up: () => { s.fails = 0; this.tell(); }, down: (m) => { if (s.m === m) s.m = null; if (this.active === m) this.active = null; s.next = now() + Math.min(8000, 700 * 2 ** s.fails++); this.tell(); }, data: (m, d) => this.receive(m, d) }, this.pingEvery); }
    }
  }
  tell() { const open = this.slots.some((s) => s.m && s.m.up); if (open !== this.open) { this.open = open; this.onstate(open ? 'open' : 'closed'); } }
  receive(m, d) {
    if (d.length < 41 || d.length > 16384) return; const plain = nacl.secretbox.open(d.slice(24), d.slice(0, 24), this.key); if (!plain) return; // not from our party
    this.heard = now(); if (!this.active || (!this.host && this.active !== m)) { this.active = m; this.since = now(); }
    this.onmessage(plain);
  }
  send(b) {
    const n = nacl.randomBytes(24), box = nacl.secretbox(b, n, this.key), d = new Uint8Array(24 + box.length); d.set(n); d.set(box, 24);
    if (this.active && this.active.up) this.active.publish(d); else for (const s of this.slots) if (s.m && s.m.up) s.m.publish(d);
  }
  close() { clearInterval(this.timer); this.onstate = this.onmessage = () => {}; for (const s of this.slots) if (s.m) { const m = s.m; s.m = null; m.close(); } }
}

// ---------- direct connection between the two devices, arranged through one of the links above. Faster, but not every network allows it.
export class DirectLink {
  constructor({ host, signal }) { // signal(msg): passes a message to the other side's take()
    this.kind = 'direct'; this.onmessage = this.onstate = () => {}; this.state = 'new'; if (typeof RTCPeerConnection === 'undefined') { setTimeout(() => this.set('closed'), 0); return; }
    const pc = (this.pc = new RTCPeerConnection({ iceServers: [{ urls: ['stun:stun.l.google.com:19302', 'stun:stun.cloudflare.com:3478'] }] })); this.queue = [];
    pc.onicecandidate = (e) => { if (e.candidate) signal({ ice: e.candidate.toJSON() }); }; pc.onconnectionstatechange = () => { if (['failed', 'closed'].includes(pc.connectionState)) this.set('closed'); };
    const use = (dc) => { this.dc = dc; dc.binaryType = 'arraybuffer'; dc.onopen = () => this.set('open'); dc.onclose = () => this.set('closed'); dc.onmessage = (e) => { if (e.data instanceof ArrayBuffer) this.onmessage(new Uint8Array(e.data)); }; };
    if (host) { use(pc.createDataChannel('g', { ordered: false, maxRetransmits: 0 })); pc.createOffer().then((o) => pc.setLocalDescription(o)).then(() => signal({ sdp: pc.localDescription.toJSON() })).catch(() => this.set('closed')); } else pc.ondatachannel = (e) => use(e.channel);
    this.signal = signal; setTimeout(() => { if (this.state === 'new') this.set('closed'); }, 25000);
  }
  set(s) { if (this.state === 'closed' || this.state === s) return; this.state = s; this.onstate(s); if (s === 'closed') this.close(); }
  async take(msg) {
    const pc = this.pc; if (!pc || this.state === 'closed') return;
    try {
      if (msg.sdp) { await pc.setRemoteDescription(msg.sdp); if (msg.sdp.type === 'offer') { await pc.setLocalDescription(await pc.createAnswer()); this.signal({ sdp: pc.localDescription.toJSON() }); } for (const c of this.queue.splice(0)) await pc.addIceCandidate(c); }
      else if (msg.ice) { if (pc.remoteDescription) await pc.addIceCandidate(msg.ice); else this.queue.push(msg.ice); }
    } catch (e) { /* a candidate the browser does not like: the others may still work */ }
  }
  send(b) { if (this.dc && this.dc.readyState === 'open' && this.dc.bufferedAmount < 60000) this.dc.send(b); }
  close() { const s = this.onstate; this.onmessage = this.onstate = () => {}; this.state = 'closed'; try { if (this.pc) this.pc.close(); } catch (e) { /* already closed */ } void s; }
}
