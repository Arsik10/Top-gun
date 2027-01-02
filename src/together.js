// Playing with a friend, seen from the app: hosting, finding and joining a party, starting missions for both, pausing, parting.
import { save } from './save.js';
import { Session, cleanMission, cleanName, missionFrom } from './party.js';
import { Coop } from './coop.js';
import { HubLink, RelayLink, newCode, cleanCode, HUB_PORT, RELAYS } from './link.js';

const NAMES = ['Comet', 'Blaze', 'Nomad', 'Raven', 'Cobalt', 'Drifter', 'Onyx', 'Zephyr'];
const NO_ANSWER = 'No answer. This Wi-Fi may keep devices apart: try the hotspot of one phone, or the party code.';
const phone = () => (typeof window !== 'undefined' && window.Nearby) || null; // the Android app's helper for nearby play
const list = (s) => { try { const l = JSON.parse(s); return Array.isArray(l) ? l : []; } catch (e) { return []; } };
const now = () => performance.now();

export class Together {
  constructor(app) {
    this.app = app; this.state = 'off'; this.session = this.coop = null; this.error = ''; this.near = []; this.request = null; this.net = {}; this.epoch = 0; this.relays = RELAYS;
    this.limits = { play: 15000, idle: 120000, join: 90000, connect: 10000 }; // ms of silence before a party ends: in the air, and in menus or while paused (somebody answers a message); how long to knock
    setInterval(() => this.tick(), 40); window.addEventListener('pagehide', () => { if (this.session) this.session.close(); });
  }
  get on() { return this.state === 'on'; }
  get host() { return !!this.session && this.session.host; }
  get mate() { return this.session && this.session.mate; }
  get quiet() { return this.on && this.session.shaky; } // the friend has not been heard for some seconds
  get canNearby() { return !!phone(); }
  get callsign() { const s = save.s.settings; if (!s.callsign) { s.callsign = NAMES[Math.floor(Math.random() * NAMES.length)]; save.store(); } return cleanName(s.callsign); }
  set callsign(v) { save.s.settings.callsign = String(v).slice(0, 12); save.store(); }
  get mark() { const s = save.s.settings; if (!s.mark) { s.mark = [...crypto.getRandomValues(new Uint8Array(10))].map((v) => v.toString(16).padStart(2, '0')).join(''); save.store(); } return s.mark; } // random; only lets a friend back in
  profile() { const j = save.currentJet(), s = save.jetState(j.id); return { name: this.callsign, jet: j.id, up: s.up, paint: s.paint, emblem: s.emblem, trail: s.trail }; }
  show() { const u = this.app.ui; this.lookAround(this.app.state === 'menu' && u.screen === 'party'); u.party(); }

  // ---------- opening and finding a party
  start(host, links) {
    this.session = new Session({ host, links, profile: this.profile(), who: this.mark, on: (k, v) => this.news(k, v), ask: (name, answer, kind) => { if (kind !== 'nearby') return answer(true); this.request = { name, answer }; this.show(); this.app.ui.asked(name); } }); // with the code you are invited, nearby the host decides
    this.coop = new Coop(this.session); this.told = JSON.stringify(this.profile()); this.since = now(); this.error = this.hinted = ''; this.request = null; this.net = {};
  }
  hostParty() { this.leave(); this.code = newCode(); this.addresses = []; this.start(true, []); this.openDoors(); this.state = 'hosting'; this.show(); }
  openDoors() { // both ways in at once: the code over the internet, and this phone for everyone nearby
    const s = this.session, P = phone(), has = (k) => s.links.some((l) => l.kind === k);
    if (!has('internet')) s.add(new RelayLink({ code: this.code, host: true, urls: this.relays }));
    if (P && !has('nearby')) { const port = P.host(this.callsign); if (port) { s.add(new HubLink(`ws://127.0.0.1:${port}`, { keep: true })); this.addresses = list(P.addresses()).map((a) => (port === HUB_PORT ? a : `${a}:${port}`)); } }
  }
  join(text) { // a party code, or the address shown on the friend's phone
    const a = String(text).trim().match(/^(\d{1,3}(?:\.\d{1,3}){3})(?::(\d{2,5}))?$/); if (a) return this.joinAt(a[1], +(a[2] || HUB_PORT), a[1]);
    const code = cleanCode(text); if (!code) { this.error = 'A party code has six letters and digits, for example K7QX2M.'; return this.show(); }
    this.enter({ code, what: `party ${code}` });
  }
  joinAt(address, port, what) { this.enter({ address, port, what }); }
  enter(way, back = false) { // back: the line was lost, try to return
    this.leave(true); this.way = way; this.back = back; this.code = way.code || ''; const P = phone();
    const door = () => { const d = P ? P.bridge(way.address, way.port) : 0; return d ? `ws://127.0.0.1:${d}` : `ws://${way.address}:${way.port}`; };
    this.start(false, [way.code ? new RelayLink({ code: way.code, host: false, urls: this.relays }) : new HubLink(door, { keep: back })]); this.state = 'joining'; this.show();
  }
  get hint() { // what somebody who waits should know
    const s = now() - this.since; if (!this.code) return this.net.nearby === 'open' && !this.back ? 'Your friend has to accept you.' : 'Connecting …';
    if (this.net.internet !== 'open') return s < this.limits.connect ? 'Connecting to the internet …' : 'No connection yet. Is this device online? Some Wi-Fi networks block the game: mobile data works then.';
    return s < 8000 ? 'Looking for the party …' : 'No answer yet. Check the code, and ask your friend to keep the game open on the screen.';
  }
  lookAround(on) { const P = phone(); if (!P) return; on = on && this.state === 'off'; if (on === !!this.looking) return; this.looking = on; on ? P.find() : P.stopFinding(); this.near = []; }
  answer(yes) { const r = this.request; this.request = null; if (r) r.answer(yes); this.show(); }
  leave(quiet) {
    this.lookAround(false); const s = this.session, P = phone(), g = this.app.game; if (g && g.net) { if (s && s.host) this.flyAlone(); else this.app.leaveBattle(); }
    this.session = this.coop = null; this.request = null; this.state = 'off'; if (s) s.close(); if (P && s && s.host) setTimeout(() => { if (!this.host) P.stop(); }, 250);
    if (!quiet) { this.error = ''; this.show(); }
  }

  // ---------- what happens on the line
  news(k, v) {
    const app = this.app, g = app.game;
    if (k === 'link') {
      this.net[v.kind] = v.state; if (this.state === 'joining' && v.kind === 'nearby' && !this.back) { if (v.state === 'open') this.stood = this.session; else if (v.state === 'full') return this.fail('That party is already full.'); else if (this.stood !== this.session) return this.fail(NO_ANSWER); }
      if (this.state === 'hosting' || this.state === 'joining') this.show(); return;
    }
    if (k === 'joined') {
      const was = this.state; this.state = 'on'; this.request = null; this.error = ''; for (const l of [...this.session.links]) if (l !== this.session.via) this.session.drop(l); if (was === 'on') return;
      if (this.dropIn()) return app.ui.toast(`${v.name} joins the battle`); if (app.state === 'menu') { app.ui.toast(`${v.name} is in your party`); return app.ui.go('party'); } app.ui.toast(`${v.name} is in your party. You fly together from the next mission.`); return;
    }
    if (k === 'mate' || k === 'shaky') return this.show();
    if (k === 'failed') return this.fail(v);
    if (k === 'left') {
      const t = `${v.name} ${v.why}.`, way = this.way;
      if (this.session.host) { const alone = g && g.net; this.flyAlone(); app.ui.toast(alone ? `${t} You fly on alone.` : t, true); this.state = 'hosting'; this.error = t; this.openDoors(); if (alone && app.state === 'pause') app.ui.showPause(); }
      else if (v.lost && way) { app.ui.screen = 'party'; this.enter({ ...way, what: `${v.name}'s party` }, true); } else { this.leave(true); this.error = t; app.ui.go('party'); }
      return this.show();
    }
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

  tick() {
    const s = this.session, t = now(), app = this.app; if (this.looking) { const l = phone() ? list(phone().parties()) : [], x = JSON.stringify(l); if (x !== this.nearText) { this.nearText = x; this.near = l; app.ui.nearby(); } }
    if (!s) return; s.patience = app.state === 'play' && !(this.coop.g && this.coop.waiting) ? this.limits.play : this.limits.idle; s.tick(); if (this.session !== s) return; // waiting: a slow phone may need a while to build the world
    if (this.state === 'joining') {
      if (t - this.since > this.limits.join) return this.fail(this.code ? `No party with the code ${this.code} answers. Check the code, and that both of you are online.` : this.back ? 'The connection did not come back.' : NO_ANSWER);
      if (!this.code && !this.back && this.net.nearby !== 'open' && t - this.since > this.limits.connect) return this.fail(NO_ANSWER); const h = this.hint; if (h !== this.hinted) { this.hinted = h; this.show(); }
    }
    if (!this.on) return; if (document.hidden && app.state === 'play' && app.game.net) app.pause(); // the other one resumed while nobody is looking at this screen
    if (t - (this.checked || 0) > 500) { this.checked = t; const p = JSON.stringify(this.profile()); if (p !== this.told) { this.told = p; s.setProfile(this.profile()); } }
  }

  // ---------- missions
  nextEpoch() { return (this.epoch = (this.epoch % 60000) + 1); }
  launch(m) { const ep = this.nextEpoch(); this.session.push({ k: 'go', m, ep }); this.fly(m, ep); } // host
  fly(m, ep) { const def = { ...missionFrom(m), desc: m }; this.coop.begin(ep); this.app.startMission(def, this.coop); }
  tell(k) { if (this.on && this.app.game && this.app.game.net) { this.session.push({ k }); this.session.flush(); } } // at once: this app may be about to fall asleep
  dropIn() { // host: the friend arrives in the middle of a mission
    const app = this.app, g = app.game, m = this.host && g && !g.ended && !g.net && g.mission.desc; if (!m || app.state === 'result') return false;
    const ep = this.nextEpoch(); this.session.push({ k: 'go', m, ep }); this.coop.begin(ep); this.coop.enter(g); if (app.state === 'pause') this.tell('pause'); return true;
  }
  flyAlone() { // the host goes on without the friend
    const g = this.app.game, m = g && g.mate; if (!g || !g.net) return; if (m && m.alive && !g.player.alive && !g.ended) { g.player.downT = 0; g.bringBack(); }
    for (const q of g.missiles) if (q.ghost) q.dead = true; if (m) { m.alive = false; m.remove(); g.aircraft = g.aircraft.filter((a) => a !== m); } g.net.detach(g); g.net = g.mate = null;
  }
}
