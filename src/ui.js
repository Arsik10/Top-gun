// DOM menus: main menu, campaign, modes, special ops, hangar, promo codes, settings, results.
import { save } from './save.js';
import { JETS, JET_BY_ID, UPGRADES, MAX_UPGRADE, upgradeCost, upgradeText, statBars, computeStats, WEAPONS, SLOT_A_WEAPONS, SLOT_B_WEAPONS, PAINTS, TRAILS, EMBLEMS, HANGAR_FOR_TIER, DIFFICULTIES, xpForLevel, MAX_LEVEL, GAME_TITLE } from './data.js';
import { CAMPAIGN, CHAPTERS, SPECIAL, MODES, buildMode, buildSpecial } from './missions.js';
import { MAPS } from './world.js';
import { EFFECTS, resolveFx } from './gfx.js';
import { sfx } from './audio.js';
import { topMach, circleTime } from './flight.js';

const $ = (s) => document.querySelector(s);
const fmt = (n) => Math.round(n).toLocaleString('en-US');
const hex = (n) => '#' + n.toString(16).padStart(6, '0');
const ROMAN = ['', 'I', 'II', 'III', 'IV', 'V'];
const stars = (n) => `<span class="stars">${'★'.repeat(n)}<i>${'★'.repeat(3 - n)}</i></span>`;

export class UI {
  constructor(app) {
    this.app = app;
    this.root = $('#ui'); this.toastEl = $('#toast');
    this.screen = 'main'; this.jet = save.s.current; this.tab = 'overview';
    this.diff = 'veteran'; this.pending = null; this.promoMsg = null;
    this.root.addEventListener('click', (e) => {
      const el = e.target.closest('[data-act]');
      if (!el || el.classList.contains('disabled')) return;
      sfx.unlock();
      const [act, ...args] = el.dataset.act.split(':');
      if (this[`on_${act}`]) this[`on_${act}`](...args);
    });
    this.root.addEventListener('keydown', (e) => { if (e.key === 'Enter' && e.target.id === 'promoIn') this.on_redeem(); });
  }
  toast(msg, bad) {
    const t = this.toastEl;
    t.textContent = msg; t.className = 'show' + (bad ? ' bad' : '');
    clearTimeout(this._tt); this._tt = setTimeout(() => (t.className = ''), 2600);
  }
  hide() { this.root.innerHTML = ''; this.root.className = ''; }
  go(screen) { this.screen = screen; this.render(); }
  back() {
    if (this.screen === 'main') return false;
    this.go(this.screen === 'brief' ? this.briefFrom || 'main' : 'main');
    return true;
  }

  // ------------------------------------------------------------ shared
  topbar(title) {
    const lv = save.level, cur = xpForLevel(lv), nxt = lv >= MAX_LEVEL ? cur : xpForLevel(lv + 1);
    const f = lv >= MAX_LEVEL ? 1 : (save.s.xp - cur) / (nxt - cur);
    return `<div class="topbar">
      ${title ? `<button class="btn ghost" data-act="back">‹ BACK</button><div class="ttl">${title}</div>` : '<div></div>'}
      <div class="sp"></div>
      <div class="lvl"><b>HANGAR LV ${lv}</b><div class="xp"><i style="width:${Math.round(f * 100)}%"></i></div></div>
      <div class="cr">◈ ${save.creditsText()}</div>
    </div>`;
  }
  loadout() {
    const j = save.currentJet(), s = save.jetState(j.id);
    const a = WEAPONS[s.a], b = WEAPONS[s.b];
    return `<div class="load"><b>${j.name}</b> <span class="tier t${j.tier}">TIER ${ROMAN[j.tier]}</span><br>
      <span>${a ? `${a.name} ×${j.hard[0] * a.per}` : ''}${b ? ` · ${b.name} ×${j.hard[1] * b.per * (b.kind === 'bomb' && j.attacker ? 2 : 1)}` : ''}</span></div>`;
  }
  diffChips() {
    return `<div class="chips">${DIFFICULTIES.map((d) => `<button class="chip ${d.id === this.diff ? 'sel' : ''}" data-act="diff:${d.id}">${d.name}</button>`).join('')}</div>`;
  }

  render() {
    const a = this.app;
    this.root.className = 'menu s-' + this.screen;
    let h = '';
    switch (this.screen) {
      case 'main': h = this.vMain(); a.showJet(save.s.current, 0.2); break;
      case 'campaign': h = this.vCampaign(); a.showJet(save.s.current, 0.36); break;
      case 'modes': h = this.vModes(); a.showJet(save.s.current, 0.36); break;
      case 'special': h = this.vSpecial(); a.showJet(save.s.current, 0.36); break;
      case 'brief': h = this.vBrief(); a.showJet(save.s.current, 0.24); break;
      case 'hangar': h = this.vHangar(); a.showJet(this.jet, -0.06); break;
      case 'promo': h = this.vPromo(); a.showJet(save.s.current, 0.26); break;
      case 'settings': h = this.vSettings(); a.showJet(save.s.current, 0.3); break;
    }
    const sc = this.root.querySelector('.scroll');
    const keep = sc && this._lastScreen === this.screen ? sc.scrollTop : 0;
    const jl = this.root.querySelector('.jets');
    const keepJ = jl ? jl.scrollTop : 0;
    this.root.innerHTML = h;
    this._lastScreen = this.screen;
    const sc2 = this.root.querySelector('.scroll'); if (sc2) sc2.scrollTop = keep;
    const jl2 = this.root.querySelector('.jets'); if (jl2) jl2.scrollTop = keepJ;
  }

  // ------------------------------------------------------------ screens
  vMain() {
    const done = CAMPAIGN.filter((m) => save.stars(m.id)).length;
    return `${this.topbar('')}
    <div class="main">
      <div class="logo"><img src="logo.webp" alt="${GAME_TITLE}"><em>OFFLINE JET COMBAT</em></div>
      <div class="grid2">
        <button class="btn big pri" data-act="go:campaign">CAMPAIGN<small>${done}/${CAMPAIGN.length} missions complete</small></button>
        <button class="btn big" data-act="go:special">SPECIAL OPS<small>Six operations, both sides</small></button>
        <button class="btn big" data-act="go:modes">BATTLE MODES<small>Dogfight · duel · survival</small></button>
        <button class="btn big" data-act="go:hangar">HANGAR<small>Aircraft · upgrades · armory</small></button>
        <button class="btn big" data-act="go:promo">PROMO CODE<small>Redeem a code</small></button>
        <button class="btn big" data-act="go:settings">SETTINGS<small>Controls · graphics · sound</small></button>
      </div>
      ${this.loadout()}
    </div>`;
  }

  vCampaign() {
    const all = save.s.cheats.allMissions;
    let h = `${this.topbar('CAMPAIGN')}<div class="panel wide scroll">`;
    CHAPTERS.forEach((ch, ci) => {
      h += `<h3>CHAPTER ${ch}</h3><div class="cards">`;
      CAMPAIGN.filter((m) => m.chapter === ci).forEach((m) => {
        const open = all || m.index === 0 || save.stars(CAMPAIGN[m.index - 1].id) > 0;
        const st = save.stars(m.id);
        h += `<button class="card ${open ? '' : 'locked disabled'} ${st ? 'done' : ''}" data-act="mission:${m.id}">
          <div class="n">${String(m.index + 1).padStart(2, '0')}</div><b>${m.name}</b><span>${m.type}</span>
          <div class="ft">${open ? stars(st) : '🔒 LOCKED'}</div></button>`;
      });
      h += '</div>';
    });
    return h + '</div>';
  }

  vModes() {
    return `${this.topbar('BATTLE MODES')}<div class="panel wide scroll">
      <div class="row"><span class="lbl">DIFFICULTY</span>${this.diffChips()}</div>
      <div class="cards">${MODES.map((m) => `<button class="card tall" data-act="mode:${m.id}"><b>${m.name}</b><span>${m.desc}</span></button>`).join('')}</div>
      <p class="hint">Opponents match the tier of your selected aircraft. Best survival wave: ${save.s.stats.bestWave}</p>
    </div>`;
  }

  vSpecial() {
    const all = save.s.cheats.allMissions;
    let h = `${this.topbar('SPECIAL OPERATIONS')}<div class="panel wide scroll">
      <div class="row"><span class="lbl">DIFFICULTY</span>${this.diffChips()}</div>`;
    for (const op of SPECIAL) {
      const need = CAMPAIGN.find((m) => m.id === op.unlock);
      const open = all || save.stars(op.unlock) > 0;
      h += `<div class="op ${open ? '' : 'locked'}"><div class="oph"><b>${op.name}</b><span>${op.sub}</span>${save.s.special[op.id] ? `<em>completed ×${save.s.special[op.id]}</em>` : ''}</div>
        ${open ? `<div class="sides">${op.sides.map((s, i) => `<button class="btn ${i ? 'red' : 'pri'}" data-act="special:${op.id}:${i}">${i ? 'SIDE B' : 'SIDE A'}<small>${s.label}</small></button>`).join('')}</div>`
          : `<div class="lockmsg">🔒 Complete campaign mission ${need.index + 1} “${need.name}” to unlock</div>`}</div>`;
    }
    return h + '<p class="hint">Every operation can be flown from either side.</p></div>';
  }

  vBrief() {
    const m = this.pending;
    const rw = m.reward || { credits: 0, xp: 0 };
    const first = m.campaign && !save.stars(m.id);
    const k = m.campaign && !first ? 0.5 : 1;
    return `${this.topbar('BRIEFING')}<div class="panel brief">
      <div class="tag">${m.type.toUpperCase()}</div><h2>${m.name}</h2>
      <div class="meta">${MAPS[m.map].name} · ${{ day: 'Midday', dawn: 'Dawn', dusk: 'Dusk', overcast: 'Overcast' }[m.tod || 'day']}${m.campaign ? '' : ` · ${DIFFICULTIES.find((d) => d.id === this.diff).name}`}</div>
      ${m.story ? `<p class="story">${m.story}</p>` : ''}<p>${m.brief || MODES.find((x) => 'mode_' + x.id === m.id)?.desc || ''}</p>
      ${rw.credits ? `<div class="rw">REWARD <b>◈ ${fmt(rw.credits * k)}</b> · <b>${fmt(rw.xp * k)} XP</b>${m.campaign && !first ? ' <i>(replay)</i>' : ''} + kill bonuses</div>` : m.survival ? '<div class="rw">REWARD scales with waves survived</div>' : ''}
      ${this.loadout()}
      <div class="btns"><button class="btn pri big" data-act="launch">LAUNCH</button><button class="btn" data-act="go:hangar">HANGAR</button></div>
    </div>`;
  }

  vHangar() {
    const sel = JET_BY_ID[this.jet] || JETS[0];
    const owned = save.ownsJet(sel.id), locked = save.jetLocked(sel.id), st = save.jetState(sel.id);
    let list = '';
    for (const j of JETS) {
      const o = save.ownsJet(j.id), l = save.jetLocked(j.id);
      list += `<button class="jet ${j.id === sel.id ? 'sel' : ''} ${o ? 'own' : ''}" data-act="jet:${j.id}">
        <span class="tier t${j.tier}">${ROMAN[j.tier]}</span><b>${j.name}</b>
        <i>${j.id === save.s.current ? 'IN USE' : o ? j.role : l ? `🔒 Lv ${HANGAR_FOR_TIER[j.tier]}` : '◈ ' + fmt(j.price)}</i></button>`;
    }
    const tabs = [['overview', 'OVERVIEW'], ['upgrades', 'UPGRADES'], ['armory', 'ARMORY'], ['paint', 'CUSTOMIZE']];
    let body = '';
    if (this.tab === 'overview') {
      const bars = statBars(sel, st.up), now = computeStats(sel, st.up), R = sel.stats, eng = st.up.engine || 0, mx = eng >= MAX_UPGRADE, m = (x) => 'Mach ' + x.toFixed(2).replace(/0$/, '');
      const kv = (k, v, sub) => `<div class="kv"><span>${k}</span><b>${v}${sub ? `<i>${sub}</i>` : ''}</b></div>`;
      body = `<p class="desc">${sel.desc}</p>${Object.entries(bars).map(([k, v]) => `<div class="stat"><span>${k}</span><div class="bar"><i style="width:${Math.round(v * 100)}%"></i></div></div>`).join('')}
        ${kv('Top speed', m(topMach(now, 11000)), mx ? '' : `${m(R.mach[1])} at Engine ${MAX_UPGRADE}`)}${R.sc ? kv('Supercruise', m(R.sc), mx ? '' : `unlocks at Engine ${MAX_UPGRADE}`) : ''}
        ${kv('Full circle', circleTime(now).toFixed(0) + ' s')}${kv('G limit', now.gmax.toFixed(1))}
        <div class="kv"><span>Gun</span><b>${sel.gun.name}</b></div><div class="kv"><span>Pylons</span><b>${sel.hard[0]} primary · ${sel.hard[1]} secondary</b></div>
        <div class="kv"><span>Countermeasures</span><b>${sel.flares} flares</b></div>${sel.stealth ? '<div class="kv"><span>Special</span><b>Stealth — slow to lock</b></div>' : ''}`;
    } else if (!owned) {
      body = '<p class="desc">Purchase this aircraft to upgrade, arm and customize it.</p>';
    } else if (this.tab === 'upgrades') {
      body = UPGRADES.map((u) => {
        const lv = st.up[u.id] || 0, cost = upgradeCost(sel, lv);
        return `<div class="up"><div><b>${u.name}</b><span>${upgradeText(u, sel)}</span><div class="pips">${Array.from({ length: MAX_UPGRADE }, (_, i) => `<i class="${i < lv ? 'on' : ''}"></i>`).join('')}</div></div>
          ${lv >= MAX_UPGRADE ? '<em>MAX</em>' : `<button class="btn sm ${save.canAfford(cost) ? 'pri' : 'disabled'}" data-act="upgrade:${u.id}">◈ ${fmt(cost)}</button>`}</div>`;
      }).join('');
    } else if (this.tab === 'armory') {
      const slot = (key, ids, title, n) => `<h4>${title} <span>${n} pylons</span></h4>` + ids.map((id) => {
        const w = WEAPONS[id], eq = st[key] === id, own = save.ownsWeapon(id), lk = save.weaponLocked(id);
        const btn = eq ? '<em>EQUIPPED</em>' : own ? `<button class="btn sm" data-act="equip:${key}:${id}">EQUIP</button>` : lk ? `<em class="lk">🔒 Lv ${w.level}</em>` : `<button class="btn sm ${save.canAfford(w.price) ? 'pri' : 'disabled'}" data-act="buyw:${key}:${id}">◈ ${fmt(w.price)}</button>`;
        return `<div class="wp ${eq ? 'eq' : ''}"><div><b>${w.name}</b><span>${w.desc}</span></div>${btn}</div>`;
      }).join('');
      body = slot('a', SLOT_A_WEAPONS, 'PRIMARY — AIR-TO-AIR', sel.hard[0]) + slot('b', SLOT_B_WEAPONS, 'SECONDARY — ORDNANCE', sel.hard[1]);
    } else {
      const GL = { none: '—', star: '★', bolt: '⚡', chevron: '»', talon: '///', skull: '☠' };
      const sw = (kind, items, cur, ownFn, style) => `<div class="swatches">${items.map((p) => {
        const o = ownFn(p.id);
        return `<button class="sw ${cur === p.id ? 'sel' : ''}" data-act="look:${kind}:${p.id}" title="${p.name}"><i style="${style(p)}">${kind === 'emblem' ? GL[p.id] : ''}</i><span>${o ? p.name : '◈ ' + fmt(p.price)}</span></button>`;
      }).join('')}</div>`;
      body = `<h4>PAINT SCHEME</h4>${sw('paint', PAINTS, st.paint, (id) => save.ownsPaint(id), (p) => `background:linear-gradient(135deg,${hex(p.c[0])} 0 55%,${hex(p.c[1])} 55% 80%,${hex(p.c[2])} 80%)`)}
        <h4>WINGTIP TRAILS</h4>${sw('trail', TRAILS, st.trail, (id) => save.ownsTrail(id), (p) => `background:${hex(p.c)}`)}
        <h4>TAIL EMBLEM</h4>${sw('emblem', EMBLEMS, st.emblem, (id) => save.ownsEmblem(id), (p) => `background:#1b2530;`)}`;
    }
    let action;
    if (owned) action = sel.id === save.s.current ? '<button class="btn big disabled">SELECTED</button>' : `<button class="btn big pri" data-act="select:${sel.id}">SELECT AIRCRAFT</button>`;
    else if (locked) action = `<button class="btn big disabled">🔒 REQUIRES HANGAR LEVEL ${HANGAR_FOR_TIER[sel.tier]}</button>`;
    else action = `<button class="btn big ${save.canAfford(sel.price) ? 'pri' : 'disabled'}" data-act="buyjet:${sel.id}">BUY · ◈ ${fmt(sel.price)}</button>`;
    return `${this.topbar('HANGAR')}
      <div class="jets">${list}</div>
      <div class="panel side">
        <div class="jh"><b>${sel.name}</b><span class="tier t${sel.tier}">TIER ${ROMAN[sel.tier]}</span><i>${sel.role}</i></div>
        <div class="tabs">${tabs.map(([id, n]) => `<button class="${this.tab === id ? 'sel' : ''}" data-act="tab:${id}">${n}</button>`).join('')}</div>
        <div class="scroll body">${body}</div>
        ${action}
      </div>`;
  }

  vPromo() {
    const c = save.s.cheats;
    const active = [c.allJets && 'All aircraft', c.allMissions && 'All missions', c.infinite && 'Infinite credits', c.allGear && 'Full arsenal', c.god && 'Invulnerable', c.ammo && 'Unlimited ammo'].filter(Boolean);
    return `${this.topbar('PROMO CODE')}<div class="panel brief">
      <h2>Redeem a code</h2><p>Enter a promo code to unlock rewards.</p>
      <div class="promo"><input id="promoIn" type="text" maxlength="24" placeholder="ENTER CODE" autocomplete="off" autocapitalize="characters" spellcheck="false"><button class="btn pri" data-act="redeem">REDEEM</button></div>
      ${this.promoMsg ? `<div class="pmsg ${this.promoMsg.ok ? 'ok' : 'bad'}">${this.promoMsg.ok ? '✔' : '✖'} ${this.promoMsg.msg}</div>` : ''}
      <div class="active"><span class="lbl">ACTIVE</span> ${active.length ? active.map((a) => `<em>${a}</em>`).join('') : '<i>none</i>'}</div>
    </div>`;
  }

  vSettings() {
    const s = save.s.settings;
    const tg = (k, label, sub) => `<div class="set"><div><b>${label}</b><span>${sub}</span></div><button class="tog ${s[k] ? 'on' : ''}" data-act="toggle:${k}">${s[k] ? 'ON' : 'OFF'}</button></div>`;
    const ch = (k, label, sub, opts) => `<div class="set"><div><b>${label}</b><span>${sub}</span></div><div class="chips">${opts.map(([v, n]) => `<button class="chip ${String(s[k]) === String(v) ? 'sel' : ''}" data-act="setv:${k}:${v}">${n}</button>`).join('')}</div></div>`;
    return `${this.topbar('SETTINGS')}<div class="panel brief scroll">
      ${ch('difficulty', 'Campaign difficulty', 'Enemy pilot skill and damage you take in campaign missions.', [['easy', 'Easy'], ['normal', 'Normal'], ['hard', 'Hard']])}
      ${ch('speed', 'Speed control', 'Afterburner & brake: the jet cruises by itself, AFTERBURNER burns a recharging fuel bar, BRAKE slows down. Manual throttle: you set engine power yourself with the slider (Shift/Ctrl on PC).', [['boost', 'Afterburner & brake'], ['throttle', 'Manual throttle']])}
      <div class="set"><div><b>Flying</b><span>Move the stick and the jet banks fully into the turn; push it hard down and it flips inverted and pulls. Hold it back for a loop, let go and it rolls upright. Swipe the right side of the screen to look around.</span></div></div>
      ${tg('invertY', 'Invert pitch', 'Default: stick/S key back = nose up.')}
      ${tg('mouse', 'Mouse steering', 'PC: steer with the mouse position instead of keys.')}
      ${ch('sens', 'Stick sensitivity', 'Touch stick and mouse response.', [[0.7, 'Low'], [1, 'Normal'], [1.3, 'High']])}
      ${ch('touch', 'Touch controls', 'On-screen stick and buttons.', [['auto', 'Auto'], ['on', 'On'], ['off', 'Off']])}
      ${ch('fps', 'Frame rate', '30 keeps the device cool and saves battery. 60 is smoother but runs hotter.', [[30, '30 fps'], [45, '45 fps'], [60, '60 fps']])}
      ${ch('quality', 'Graphics', 'High adds volumetric clouds, god rays, reflections and motion blur. Low is the coolest-running option on phones.', [[2, 'High'], [1, 'Medium'], [0, 'Low']])}
      <div class="set fx"><div><b>Effects</b><span>The Graphics level picks a set. Switch any of them yourself; ground and paint effects apply from the next mission. Fewer effects run cooler.</span></div>
        <div class="fxs">${EFFECTS.map((e) => `<button class="chip ${resolveFx(s)[e.id] ? 'sel' : ''}" data-act="fx:${e.id}" title="${e.desc}">${e.name}</button>`).join('')}${s.fx && Object.keys(s.fx).length ? '<button class="chip" data-act="fx:reset">↺ Reset</button>' : ''}</div></div>
      ${tg('sound', 'Sound', 'Engine, weapons and warnings.')}
      <div class="set"><div><b>Controls (PC)</b><span>S climb, W dive · A/D bank and turn · Q/E barrel roll · Shift afterburner, Ctrl throttle down (manual throttle) · Space gun · F fire weapon · R switch weapon · T target · G flares · B brake · hold V or middle mouse and move the mouse to look around · C camera · Esc pause</span></div></div>
      <div class="set"><div><b>Reset progress</b><span>Erase all progress and purchases.</span></div><button class="btn sm red" data-act="reset">RESET</button></div>
    </div>`;
  }

  // ------------------------------------------------------------ overlays
  showPause() {
    this.root.className = 'overlay';
    this.root.innerHTML = `<div class="panel modal"><h2>PAUSED</h2>
      <button class="btn big pri" data-act="resume">RESUME</button>
      <button class="btn big" data-act="restart">RESTART MISSION</button>
      <button class="btn big" data-act="quit">RETURN TO BASE</button>
      <p class="hint">${this.app.touchOn ? 'Stick: bank, climb, dive, flip and loop · swipe the right side to look around · hold GUN to aim close-up' : 'S climb · W dive · A/D bank · Q/E barrel roll · Shift afterburner · B brake · Space gun · F weapon · R switch · T target · G flares · V look around · C camera'}</p></div>`;
  }
  showResult(r) {
    const m = r.mission;
    const next = m.campaign && r.win ? CAMPAIGN[m.index + 1] : null;
    const title = m.survival ? `SURVIVED ${Math.max(0, r.wave - 1)} WAVE${r.wave - 1 === 1 ? '' : 'S'}` : m.free ? 'FLIGHT COMPLETE' : r.win ? 'MISSION ACCOMPLISHED' : 'MISSION FAILED';
    const mm = Math.floor(r.time / 60), ss = String(Math.floor(r.time % 60)).padStart(2, '0');
    this.root.className = 'overlay';
    this.root.innerHTML = `<div class="panel modal result ${r.win ? 'win' : 'lose'}">
      <div class="tag">${m.name}</div><h2>${title}</h2>
      ${m.campaign && r.win ? `<div class="bigstars">${stars(r.stars)}</div>` : ''}${!r.win && r.reason && !m.survival ? `<p>${r.reason}</p>` : ''}
      <div class="rs"><div><span>Time</span><b>${mm}:${ss}</b></div><div><span>Air kills</span><b>${r.kills}</b></div><div><span>Ground kills</span><b>${r.ground}</b></div><div><span>Hull</span><b>${Math.round(r.hp * 100)}%</b></div></div>
      <div class="rw">EARNED <b>◈ ${fmt(r.credits)}</b> · <b>${fmt(r.xp)} XP</b></div>
      ${r.leveled ? `<div class="lvup">HANGAR LEVEL ${r.level}! Bonus ◈ ${fmt(r.bonus)} — new gear may be available.</div>` : ''}
      <div class="btns">${next ? `<button class="btn pri big" data-act="mission:${next.id}">NEXT MISSION</button>` : ''}
        <button class="btn ${next ? '' : 'pri'} big" data-act="restart">${r.win ? 'FLY AGAIN' : 'RETRY'}</button>
        <button class="btn big" data-act="quit">HANGAR</button></div></div>`;
  }

  // ------------------------------------------------------------ actions
  on_go(s) { sfx.click(); if (s === 'hangar') { this.jet = save.s.current; this.tab = 'overview'; } this.go(s); }
  on_back() { sfx.click(); this.back(); }
  on_diff(id) { sfx.click(); this.diff = id; this.render(); }
  on_mission(id) { sfx.click(); this.pending = CAMPAIGN.find((m) => m.id === id); this.briefFrom = 'campaign'; this.app.leaveBattle(); this.go('brief'); }
  on_mode(id) { sfx.click(); this.pending = buildMode(id, this.diff, save.currentJet().tier); this.briefFrom = 'modes'; this.go('brief'); }
  on_special(id, side) { sfx.click(); this.pending = buildSpecial(id, +side, this.diff, save.currentJet().tier); this.briefFrom = 'special'; this.go('brief'); }
  on_launch() { sfx.click(); this.app.startMission(this.pending); }
  on_resume() { sfx.click(); this.app.resume(); }
  on_restart() { sfx.click(); this.app.startMission(this.app.lastMission); }
  on_quit() { sfx.click(); this.app.leaveBattle(); this.go('main'); }
  on_jet(id) { sfx.click(); this.jet = id; this.render(); }
  on_tab(t) { sfx.click(); this.tab = t; this.render(); }
  on_select(id) { sfx.buy(); save.selectJet(id); this.render(); }
  on_buyjet(id) {
    if (save.buyJet(id)) { sfx.buy(); save.selectJet(id); this.toast(`${JET_BY_ID[id].name} added to your hangar`); } else { sfx.deny(); this.toast('Not enough credits', true); }
    this.render();
  }
  on_upgrade(up) { if (save.upgrade(this.jet, up)) sfx.buy(); else { sfx.deny(); this.toast('Not enough credits', true); } this.render(); }
  on_equip(key, id) { sfx.click(); save.jetState(this.jet)[key] = id; save.store(); this.render(); }
  on_buyw(key, id) {
    if (save.buy('weapons', id, WEAPONS[id].price)) { sfx.buy(); save.jetState(this.jet)[key] = id; save.store(); } else { sfx.deny(); this.toast('Not enough credits', true); }
    this.render();
  }
  on_look(kind, id) {
    const list = { paint: PAINTS, trail: TRAILS, emblem: EMBLEMS }[kind];
    const item = list.find((p) => p.id === id);
    if (save.buy(kind + 's', id, item.price)) { sfx.click(); save.jetState(this.jet)[kind] = id; save.store(); } else { sfx.deny(); this.toast('Not enough credits', true); }
    this.render();
  }
  on_redeem() {
    const inp = $('#promoIn');
    this.promoMsg = save.redeem(inp ? inp.value : '');
    this.promoMsg.ok ? sfx.buy() : sfx.deny();
    this.render();
  }
  on_toggle(k) { sfx.click(); save.s.settings[k] = !save.s.settings[k]; save.store(); this.app.applySettings(); this.render(); }
  on_setv(k, v) { sfx.click(); save.s.settings[k] = isNaN(+v) ? v : +v; save.store(); this.app.applySettings(); this.render(); }
  on_fx(id) {
    sfx.click(); const s = save.s.settings;
    if (id === 'reset') s.fx = {};
    else { const on = resolveFx(s)[id]; s.fx = { ...(s.fx || {}), [id]: !on }; const e = EFFECTS.find((x) => x.id === id); if (s.fx[id] === (s.quality >= e.min)) delete s.fx[id]; this.toast(`${e.name}: ${on ? 'off' : 'on'} — ${e.desc}`); }
    save.store(); this.app.applySettings(); this.render();
  }
  on_reset() {
    if (this._confirm) { save.reset(); this._confirm = false; this.jet = save.s.current; this.app.applySettings(); this.toast('Progress reset'); this.go('main'); }
    else { this._confirm = true; this.toast('Tap RESET again to confirm', true); setTimeout(() => (this._confirm = false), 3000); }
  }
}
