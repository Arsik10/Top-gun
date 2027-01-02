// Playing with a friend, seen from the app: hosting, finding and joining a party, starting missions for both, pausing, parting.
import { save } from './save.js';
import { Session, cleanMission, cleanName, missionFrom } from './party.js';
import { Coop } from './coop.js';
import { HubLink, RelayLink, newCode, cleanCode, HUB_PORT, RELAYS } from './link.js';

const NAMES = ['Comet', 'Blaze', 'Nomad', 'Raven', 'Cobalt', 'Drifter', 'Onyx', 'Zephyr'];
const phone = () => (typeof window !== 'undefined' && window.Nearby) || null; // the Android app's helper for nearby play
const list = (s) => { try { const l = JSON.parse(s); return Array.isArray(l) ? l : []; } catch (e) { return []; } };

export class Together {
  constructor(app) { this.app = app; this.state = 'off'; this.session = this.coop = null; this.error = ''; this.near = []; this.request = null; this.net = {}; this.epoch = 0; this.relays = RELAYS; setInterval(() => this.tick(), 40); window.addEventListener('pagehide', () => { if (this.session) this.session.close(); }); }
  get on() { return this.state === 'on'; }
  get host() { return !!this.session && this.session.host; }
  get mate() { return this.session && this.session.mate; }
  get canNearby() { return !!phone(); }
  get callsign() { const s = save.s.settings; if (!s.callsign) { s.callsign = NAMES[Math.floor(Math.random() * NAMES.length)]; save.store(); } return cleanName(s.callsign); }
  set callsign(v) { save.s.settings.callsign = String(v).slice(0, 12); save.store(); }
  profile() { const j = save.currentJet(), s = save.jetState(j.id); return { name: this.callsign, jet: j.id, up: s.up, paint: s.paint, emblem: s.emblem, trail: s.trail }; }
  show() { this.app.ui.party(); }

  // ---------- opening and finding a party
  start(host, links) {
    this.session = new Session({ host, links, profile: this.profile(), on: (k, v) => this.news(k, v), ask: (name, answer, kind) => { if (kind !== 'nearby') return answer(true); this.request = { name, answer }; this.show(); } }); // with the code you are invited, nearby the host decides
    this.coop = new Coop(this.session); this.told = JSON.stringify(this.profile()); this.since = performance.now(); this.error = ''; this.request = null; this.net = {};
  }
  hostParty() {
    this.leave(); this.code = newCode(); this.addresses = []; this.start(true, []); this.openDoors(); this.state = 'hosting'; this.show();
  }
  openDoors() { // both ways in at once: the code over the internet, and this phone for everyone nearby
    const s = this.session, P = phone(), has = (k) => s.links.some((l) => l.kind === k);
    if (!has('internet')) s.add(new RelayLink({ code: this.code, host: true, urls: this.relays }));
    if (P && !has('nearby')) { const port = P.host(this.callsign); if (port) { s.add(new HubLink(`ws://127.0.0.1:${port}`)); this.addresses = list(P.addresses()).map((a) => (port === HUB_PORT ? a : `${a}:${port}`)); } }
  }
  join(text) { // a party code, or the address shown on the friend's phone
    const a = String(text).trim().match(/^(\d{1,3}(?:\.\d{1,3}){3})(?::(\d{2,5}))?$/); if (a) return this.joinAt(a[1], +(a[2] || HUB_PORT), a[1]);
    const code = cleanCode(text); if (!code) { this.error = 'A party code has six letters and digits, for example K7QX2M.'; return this.show(); }
    this.leave(); this.code = code; this.start(false, [new RelayLink({ code, host: false, urls: this.relays })]); this.state = 'joining'; this.what = `party ${code}`; this.show();
  }
  joinAt(address, port, what) {
    const P = phone(); this.leave(true); const door = P ? P.bridge(address, port) : 0;
    this.start(false, [new HubLink(door ? `ws://127.0.0.1:${door}` : `ws://${address}:${port}`)]); this.code = ''; this.state = 'joining'; this.what = what; this.show();
  }
  lookAround(on) { const P = phone(); if (!P) return; on = on && this.state === 'off'; if (on === !!this.looking) return; this.looking = on; on ? P.find() : P.stopFinding(); this.near = []; }
  answer(yes) { const r = this.request; this.request = null; if (r) r.answer(yes); this.show(); }
  leave(quiet) {
    this.lookAround(false); const s = this.session, P = phone(); this.session = this.coop = null; this.request = null; this.state = 'off'; if (s) s.close(); if (P && s) setTimeout(() => { if (!this.session || !this.session.host) P.stop(); }, 250);
    const g = this.app.game; if (g && g.net) { if (s && s.host) this.flyAlone(); else { this.app.leaveBattle(); } } if (!quiet) { this.error = ''; this.show(); }
  }

  // ---------- what happens on the line
  news(k, v) {
    const app = this.app, g = app.game;
    if (k === 'link') { this.net[v.kind] = v.state; if (this.state === 'hosting' || this.state === 'joining') this.show(); return; }
    if (k === 'joined') { const was = this.state; this.state = 'on'; this.request = null; this.error = ''; for (const l of [...this.session.links]) if (l !== this.session.via) this.session.drop(l); if (was === 'on') return; if (app.state === 'menu') { app.ui.toast(`${v.name} is in your party`); app.ui.go('party'); } else app.ui.toast(`${v.name} is back. You fly together from the next mission.`); return; }
    if (k === 'mate') return this.show();
    if (k === 'failed') { this.fail(v); return; }
    if (k === 'left') { const t = `${v.name} ${v.why}.`, inBattle = g && g.net; if (this.session.host) { if (inBattle) { this.flyAlone(); if (app.state === 'pause') app.resume(true); } app.ui.toast(inBattle ? `${t} You fly on alone.` : t, true); this.state = 'hosting'; this.error = t; this.openDoors(); } else { this.leave(true); this.error = t; app.ui.go('party'); } this.show(); return; }
    if (k === 'state') { if (this.coop) this.coop.state(v); return; }
    if (k !== 'event') return;
    switch (v.k) {
      case 'go': { const m = cleanMission(v.m); if (!this.session.host && m && Number.isInteger(v.ep)) this.fly(m, v.ep & 0xffff); break; }
      case 'pause': app.pause(true); break;
      case 'resume': app.resume(true); break;
      case 'abort': if (!this.session.host) { app.leaveBattle(); app.ui.go('party'); } break;
      default: this.coop.event(v);
    }
  }
  fail(text) { this.leave(true); this.error = text; this.show(); }
  flyAlone() { const g = this.app.game; if (!g || !g.net) return; const m = g.mate; if (m) { m.alive = false; m.remove(); g.aircraft = g.aircraft.filter((a) => a !== m); } g.net.detach(g); g.net = g.mate = null; } // the host goes on without the friend

  tick() {
    const s = this.session; if (this.looking) { const l = phone() ? list(phone().parties()) : []; const t = JSON.stringify(l); if (t !== this.nearText) { this.nearText = t; this.near = l; this.app.ui.nearby(); } }
    if (!s) return; s.patience = this.app.state === 'pause' ? 60000 : 15000; s.tick();
    if (this.state === 'joining' && performance.now() - this.since > 14000) return this.fail(this.code ? `No party with the code ${this.code} answers. Check the code, and that both of you are online.` : 'No answer. This Wi-Fi may keep devices apart: try the hotspot of one phone, or the party code.');
    if (this.on && performance.now() - (this.checked || 0) > 500) { this.checked = performance.now(); const p = JSON.stringify(this.profile()); if (p !== this.told) { this.told = p; s.setProfile(this.profile()); } }
  }

  // ---------- missions
  launch(m) { const ep = (this.epoch = (this.epoch % 60000) + 1); this.session.push({ k: 'go', m, ep }); this.fly(m, ep); } // host
  fly(m, ep) { const def = missionFrom(m); def.desc = m; this.coop.begin(ep); this.app.startMission(def, this.coop); }
  tell(k) { if (this.on && this.app.game && this.app.game.net) this.session.push({ k }); }
}
