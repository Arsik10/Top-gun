// Persistent player profile (localStorage, fully offline).
import { JETS, JET_BY_ID, WEAPONS, PAINTS, TRAILS, EMBLEMS, HANGAR_FOR_TIER, levelFromXp, PROMO_CODES, MAX_UPGRADE, upgradeCost } from './data.js';

const KEY = 'skytalon_save_v1';

function fresh() {
  return {
    credits: 6000,
    xp: 0,
    current: 'sparrow',
    jets: { sparrow: newJetState() },
    weapons: { ir1: true, rk: true },
    paints: { grey: true },
    trails: { white: true },
    emblems: { none: true },
    campaign: {}, // missionId -> stars
    special: {}, // id -> completions
    cheats: {},
    usedCodes: {},
    stats: { kills: 0, ground: 0, sorties: 0, wins: 0, bestWave: 0 },
    settings: { view: 'chase', speed: 'boost', invertY: false, mouse: false, sound: true, fps: ('ontouchstart' in globalThis || (globalThis.navigator && navigator.maxTouchPoints > 0)) ? 30 : 60, quality: ('ontouchstart' in globalThis || (globalThis.navigator && navigator.maxTouchPoints > 0)) ? 1 : 2, touch: 'auto', sens: 1, difficulty: 'normal' },
  };
}
export function newJetState() {
  return { up: {}, paint: 'grey', trail: 'white', emblem: 'none', a: 'ir1', b: 'rk' };
}

export const save = {
  s: fresh(),
  load() {
    let kept = null; try { kept = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) { /* damaged or unavailable */ }
    const file = globalThis.__appSave; if (file && typeof file === 'object' && (!kept || (file.n || 0) > (kept.n || 0))) kept = file; // the Mac app keeps a copy in a file of its own
    try {
      if (kept) {
        const d = kept;
        const f = fresh();
        this.s = Object.assign(f, d);
        this.s.settings = Object.assign(fresh().settings, d.settings || {});
        this.s.stats = Object.assign(fresh().stats, d.stats || {});
        this.s.cheats = d.cheats || {};
      }
    } catch (e) { this.s = fresh(); }
    if (!this.s.jets[this.s.current]) this.s.current = Object.keys(this.s.jets)[0] || 'sparrow';
    if (!this.s.jets.sparrow) this.s.jets.sparrow = newJetState();
  },
  store() {
    this.s.n = (this.s.n || 0) + 1; const text = JSON.stringify(this.s);
    try { localStorage.setItem(KEY, text); } catch (e) { /* storage unavailable */ }
    const app = globalThis.webkit && globalThis.webkit.messageHandlers && globalThis.webkit.messageHandlers.save; if (app) try { app.postMessage(text); } catch (e) { /* not in the Mac app */ }
  },
  reset() { this.s = fresh(); this.store(); },

  get level() { return levelFromXp(this.s.xp); },
  get credits() { return this.s.cheats.infinite ? Infinity : this.s.credits; },
  creditsText() { return this.s.cheats.infinite ? '∞' : Math.floor(this.s.credits).toLocaleString('en-US'); },
  canAfford(n) { return this.s.cheats.infinite || this.s.credits >= n; },
  spend(n) {
    if (!this.canAfford(n)) return false;
    if (!this.s.cheats.infinite) this.s.credits -= n;
    this.store();
    return true;
  },
  earn(credits, xp) {
    const before = this.level;
    this.s.credits += credits;
    this.s.xp += xp;
    const after = this.level;
    let bonus = 0;
    for (let l = before + 1; l <= after; l++) bonus += 2000 * l;
    this.s.credits += bonus;
    this.store();
    return { leveled: after > before, level: after, bonus };
  },

  // ---- jets
  ownsJet(id) { return !!this.s.cheats.allJets || !!this.s.jets[id]; },
  jetState(id) {
    if (!this.s.jets[id]) {
      if (this.s.cheats.allJets) this.s.jets[id] = newJetState(); else return newJetState();
    }
    return this.s.jets[id];
  },
  jetLocked(id) { return !this.s.cheats.allJets && this.level < HANGAR_FOR_TIER[JET_BY_ID[id].tier]; },
  buyJet(id) {
    const j = JET_BY_ID[id];
    if (this.ownsJet(id) || this.jetLocked(id) || !this.spend(j.price)) return false;
    this.s.jets[id] = newJetState();
    this.store();
    return true;
  },
  selectJet(id) { if (this.ownsJet(id)) { this.jetState(id); this.s.current = id; this.store(); } },
  currentJet() { return JET_BY_ID[this.s.current] || JETS[0]; },
  upgrade(id, upId) {
    const st = this.jetState(id); const lv = st.up[upId] || 0;
    if (lv >= MAX_UPGRADE) return false;
    if (!this.spend(upgradeCost(JET_BY_ID[id], lv))) return false;
    st.up[upId] = lv + 1; this.store(); return true;
  },

  // ---- gear
  _owns(kind, id) { return !!this.s.cheats.allGear || !!this.s[kind][id]; },
  ownsWeapon(id) { return this._owns('weapons', id); },
  ownsPaint(id) { return this._owns('paints', id); },
  ownsTrail(id) { return this._owns('trails', id); },
  ownsEmblem(id) { return this._owns('emblems', id); },
  weaponLocked(id) { return !this.s.cheats.allGear && this.level < WEAPONS[id].level; },
  buy(kind, id, price) {
    if (this._owns(kind, id)) return true;
    if (!this.spend(price)) return false;
    this.s[kind][id] = true; this.store(); return true;
  },

  // ---- campaign
  stars(id) { return this.s.campaign[id] || 0; },
  setStars(id, n) { if (n > (this.s.campaign[id] || 0)) this.s.campaign[id] = n; this.store(); },

  redeem(codeRaw) {
    const code = String(codeRaw || '').trim().toUpperCase().replace(/[\s-]/g, '');
    const def = PROMO_CODES[code];
    if (!def) return { ok: false, msg: 'Unknown code' };
    if (def.once && this.s.usedCodes[code]) return { ok: false, msg: 'Already used' };
    def.apply(this.s);
    this.s.usedCodes[code] = true;
    this.store();
    return { ok: true, msg: def.desc, on: def.toggle ? !!this.s.cheats[def.toggle] : !def.off };
  },
};

export { PAINTS, TRAILS, EMBLEMS };
