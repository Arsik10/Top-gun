// Mission recipes, campaign, special operations and battle modes.
import { canyonCenter, CRATER, rimRadius, volcano, ROOF, roofAt } from './volcano.js';
import { craterBase } from './base.js';
import { DIFFICULTIES, WEAPONS } from './data.js';

const ALT = { islands: 1800, desert: 1900, mountains: 3600, canyon: 2600 };
// ---- weather. tod: the light (TIMES in gfx.js); sky: cover 0..1, height of the flat undersides, thickness; alt: start height where it differs from the map's.
// Air battles may fly above a closed sea of clouds. Where the targets stand on the ground, the clouds are few or hang above the start height.
const SEA = { islands: { cover: 0.87, base: 1500, thick: 900, alt: 3600 }, desert: { cover: 0.88, base: 1600, thick: 900, alt: 3700 }, mountains: { cover: 0.9, base: 1100, thick: 800, alt: 3600 } }; // in the mountains it fills the valleys and the peaks stand out
const LOFT = { islands: 2500, desert: 2700, mountains: 4250, canyon: 3200 }; // undersides of clouds that hang above the start
const sea = (map, tod, cover) => { const { alt, ...sky } = SEA[map]; return { tod, alt, sky: { ...sky, cover: cover || sky.cover } }; }, over = (map, tod, cover, thick = 900) => ({ tod, sky: { cover, base: LOFT[map], thick } });
const AIR = {
  c1: sea('islands', 'dawn'), c2: over('islands', 'day', 0.42, 1000), c3: over('islands', 'day', 0.3), c4: over('islands', 'dusk', 0.46),
  c5: over('desert', 'day', 0.24), c6: over('desert', 'day', 0.34), c7: over('desert', 'dawn', 0.44), c8: over('desert', 'ember', 0.34),
  c9: over('mountains', 'overcast', 1), c10: sea('mountains', 'day'), c11: over('mountains', 'day', 0.4), c12: sea('mountains', 'dusk'),
  c13: sea('islands', 'dawn', 0.92), c14: over('islands', 'day', 0.46, 1100), c15: over('canyon', 'dawn', 0.36), c16: sea('islands', 'ember', 0.92),
  c17: over('desert', 'dawn', 0.26), c18: over('mountains', 'overcast', 1), c19: over('desert', 'night', 0.24), c20: over('islands', 'night', 0.34),
  c21: over('islands', 'day', 0.5, 1100), c22: sea('mountains', 'dawn', 0.86), c23: over('canyon', 'dusk', 0.3), c24: sea('mountains', 'dusk', 0.94),
  s_guard: sea('mountains', 'day', 0.86), s_anvil: over('desert', 'dawn', 0.4), s_needle: over('canyon', 'dusk', 0.36), s_bul: over('desert', 'dusk', 0.34), s_tri: over('islands', 'night', 0.34), s_gho: over('mountains', 'day', 0.36),
};
const air = (o) => ({ ...o, ...(AIR[o.id] || AIR[String(o.id).slice(0, -2)] || {}) });
const hdg = (x0, z0, x1, z1) => Math.atan2(x1 - x0, -(z1 - z0));
const km = (m) => (m / 1000).toFixed(1);
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));

// spawn a hostile flight a few km from the player, on the map-centre side
function waveAt(g, n, tier, skill, o = {}) {
  const p = g.lead.pos, m = g.world.map;
  let h = Math.hypot(p.x, p.z) > 3000 ? Math.atan2(-p.x, p.z) : Math.random() * 6.28;
  h += (Math.random() - 0.5) * 1.2;
  const d = o.dist || 7000;
  const x = clamp(p.x + Math.sin(h) * d, -m.sizeX / 2 + 4000, m.sizeX / 2 - 4000);
  const z = clamp(p.z - Math.cos(h) * d, -m.sizeZ / 2 + 4000, m.sizeZ / 2 - 4000);
  const y = Math.max(p.y + (Math.random() - 0.3) * 700, m.base + 900);
  return g.addWing(1, n, tier, x, y, z, hdg(x, z, p.x, p.z), skill, o);
}

function waves(list, o = {}) {
  return list.map((w, i) => ({
    obj: (g) => `${w.label || (list.length > 1 ? `Wave ${i + 1}/${list.length}: ` : '') + 'Destroy all hostile fighters'}  ·  ${g.count(1, 'fighter')} left`,
    start(g) {
      g.wave = i + 1;
      if (w.ace) {
        const a = waveAt(g, 1, w.tier, w.skill, { ace: true, name: w.ace, hpMul: w.hpMul || 2, jets: w.jets });
        g.radio(`Enemy ace "${w.ace}" has entered the airspace. Watch yourself.`);
        if (w.n) waveAt(g, w.n, Math.max(1, w.tier - 1), w.skill * 0.7, { role: 'escort', protect: a[0] });
      } else {
        waveAt(g, w.n, w.tier, w.skill);
        g.radio(i === 0 ? (o.intro || 'Bandits on radar. You are cleared hot.') : 'New contacts inbound. Stay sharp.');
      }
    },
    check: (g) => g.count(1, 'fighter') === 0,
  }));
}

function dogfight(o) {
  o = air(o);
  const alt = (o.alt || ALT[o.map]);
  return {
    ...o, type: 'Air Superiority', start: { x: 0, y: alt, z: 7000, heading: 0 },
    setup(g) { if (o.allies) g.addWing(0, o.allies, o.allyTier || o.waves[0].tier, 350, alt + 60, 7400, 0, o.allySkill || 0.45); },
    phases: waves(o.waves, o),
  };
}

function strike(o) {
  o = air(o);
  const alt = (o.alt || ALT[o.map]);
  const T = o.target || { x: 1500, z: -6000 };
  return {
    ...o, type: 'Ground Strike', start: { x: T.x - 1500, y: alt, z: T.z + 12500, heading: hdg(T.x - 1500, T.z + 12500, T.x, T.z) },
    setup(g) {
      const naval = o.naval;
      const c = g.world.findSite(T.x, T.z, !!naval);
      g.vars.site = c;
      for (const [kind, dx, dz, objective] of o.targets) {
        const u = g.addGround(kind, 1, c.x + dx, c.z + dz, { skill: o.skill });
        u.objective = objective !== false;
      }
      if (o.allies) g.addWing(0, o.allies, o.tier, T.x - 1200, alt + 60, T.z + 12900, 0, 0.45);
      g.focus.set(c.x, alt, c.z);
    },
    phases: [
      {
        obj: (g) => `Destroy the marked ground targets  ·  ${g.countGround(1, true)} left`,
        start(g) {
          g.radio(o.intro || 'Targets are marked on your HUD. Switch to ground ordnance and take them out.');
          if (o.cap) g.addWing(1, o.cap, o.tier, g.vars.site.x, alt + 300, g.vars.site.z - 2000, Math.PI, o.skill);
        },
        check: (g) => g.countGround(1, true) === 0,
      },
      ...(o.after ? waves([{ n: o.after, tier: o.tier, skill: o.skill, label: 'Enemy fighters scrambled — clear the skies' }]) : []),
    ],
  };
}

// Friendly heavy aircraft fly A -> B; keep them alive.
function escort(o) {
  o = air(o);
  const alt = (o.alt || ALT[o.map]) - 300;
  const A = { x: -2500, z: 15500 }, B = { x: 1500, z: -14800 };
  const h = hdg(A.x, A.z, B.x, B.z);
  const vip = o.kind === 'transport';
  return {
    ...o, type: vip ? 'VIP Escort' : 'Bomber Escort', start: { x: A.x + 350, y: alt + 150, z: A.z + 500, heading: h },
    setup(g) {
      const v = g.vars;
      v.bigs = [];
      for (let i = 0; i < o.n; i++) {
        const k = i - (o.n - 1) / 2;
        v.bigs.push(g.addBig(o.kind, 0, A.x + k * 340, alt, A.z + Math.abs(k) * 280, h, {
          waypoints: [{ x: B.x, y: alt, z: B.z }], essential: vip, hp: o.hp || (vip ? 3000 : 1300), speed: 215,
          name: vip ? (o.vipName || 'Sovereign One') : 'Anvil ' + (i + 1),
        }));
      }
      if (o.allies) g.addWing(0, o.allies, o.tier, A.x - 400, alt + 100, A.z + 700, h, 0.5, { role: 'escort', protect: v.bigs[0] });
      if (!vip) {
        const c = g.world.findSite(B.x + Math.sin(h) * 2600, B.z - Math.cos(h) * 2600);
        v.tg = [['bunker', 0, 0], ['fuel', 90, 60], ['hangar', -90, 40], ['hangar', -40, -110], ['aaa', 160, -120]].map(([kd, dx, dz]) => g.addGround(kd, 1, c.x + dx, c.z + dz, { skill: 0.2 }));
      }
      v.next = 0;
    },
    phases: [
      {
        obj: (g) => {
          const v = g.vars, al = v.bigs.filter((b) => b.alive);
          const d = al.length ? Math.hypot(al[0].pos.x - B.x, al[0].pos.z - B.z) : 0;
          return vip ? `Escort ${v.bigs[0].name} to safe airspace  ·  ${km(d)} km  ·  hull ${Math.round((v.bigs[0].hp / v.bigs[0].maxHp) * 100)}%`
            : `Escort the bombers to the target  ·  ${al.length}/${o.n} flying (need ${o.need})  ·  ${km(d)} km`;
        },
        start(g) { g.radio(vip ? `${g.vars.bigs[0].name} is airborne. Nothing gets through, understood?` : 'Bomber stream is on course. Keep the fighters off them.'); },
        check(g) {
          const v = g.vars, lead = v.bigs.find((b) => b.alive);
          if (!lead) return vip ? `${v.bigs[0].name} was destroyed.` : 'All bombers were lost.';
          g.focus.copy(lead.pos);
          const al = v.bigs.filter((b) => b.alive);
          if (!vip && al.length < o.need) return 'Too many bombers were lost.';
          const w = o.waves[v.next];
          if (w && g.phaseTime > w.t) {
            v.next++;
            const side = v.next % 2 ? 1 : -1;
            const x = lead.pos.x + lead.fwd.x * 6500 + lead.right.x * side * 2600, z = lead.pos.z + lead.fwd.z * 6500 + lead.right.z * side * 2600;
            g.addWing(1, w.n, w.tier, x, lead.pos.y + 300, z, hdg(x, z, lead.pos.x, lead.pos.z), w.skill, { prefer: ['bomber', 'transport'] });
            g.radio(['Interceptors inbound! Protect the heavies!', 'More bandits — they are going for the formation!', 'Hostiles closing fast. Get on them!'][(v.next - 1) % 3]);
          }
          return al.every((b) => b.arrived);
        },
      },
      {
        obj: vip ? 'Sovereign is clear. Hold formation.' : 'Bombs away! Cover the withdrawal.',
        start(g) {
          const v = g.vars;
          if (!vip) {
            g.radio('Bombs away! Target is burning.', 'ANVIL LEAD');
            for (const b of v.bigs) if (b.alive) for (let i = 0; i < 4; i++) g.spawnBomb(b, WEAPONS.bomb);
          } else g.radio('We are in safe airspace. Thank you for the escort.', 'SOVEREIGN');
        },
        check(g) {
          const v = g.vars;
          if (!vip && g.phaseTime > 4 && v.tg && Math.random() < 0.06) { const u = v.tg.find((t) => t.alive); if (u) u.kill(null); }
          return g.phaseTime > (vip ? 5 : 10);
        },
      },
    ],
  };
}

// Hostile heavy aircraft fly toward your base; destroy them all.
function intercept(o) {
  o = air(o);
  const alt = (o.alt || ALT[o.map]) - 200;
  const A = { x: 1800, z: -13000 }, B = { x: -1200, z: 11500 };
  const h = hdg(A.x, A.z, B.x, B.z);
  const vip = o.kind === 'transport';
  return {
    ...o, type: vip ? 'VIP Intercept' : 'Bomber Intercept', start: { x: B.x, y: alt + 200, z: B.z - 1500, heading: hdg(B.x, B.z, A.x, A.z) },
    setup(g) {
      const v = g.vars;
      v.bigs = [];
      for (let i = 0; i < o.n; i++) {
        const k = i - (o.n - 1) / 2;
        const b = g.addBig(o.kind, 1, A.x + k * 380, alt, A.z - Math.abs(k) * 300, h, { waypoints: [{ x: B.x, y: alt, z: B.z }], hp: o.hp || (vip ? 1500 : 520), speed: o.speed || 175, name: vip ? (o.vipName || 'Command Transport') : 'Bomber ' + (i + 1) });
        v.bigs.push(b);
      }
      if (o.escorts) g.addWing(1, o.escorts, o.tier, A.x + 300, alt + 250, A.z + 600, h, o.skill, { role: 'escort', protect: v.bigs[0] });
      if (o.allies) g.addWing(0, o.allies, o.tier, B.x + 400, alt + 250, B.z - 1200, hdg(B.x, B.z, A.x, A.z), 0.45);
      const c = g.world.findSite(B.x, B.z);
      for (const [kd, dx, dz] of [['hangar', 0, 0], ['hangar', 70, 10], ['fuel', -90, 60], ['radar', 30, -120]]) g.addGround(kd, 0, c.x + dx, c.z + dz);
    },
    phases: [{
      obj: (g) => {
        const al = g.vars.bigs.filter((b) => b.alive);
        const d = al.length ? Math.min(...al.map((b) => Math.hypot(b.pos.x - B.x, b.pos.z - B.z))) : 0;
        return vip ? `Destroy the ${g.vars.bigs[0].name} before it escapes  ·  ${km(d)} km to safety`
          : `Destroy the bombers before they reach the base  ·  ${al.length} left  ·  ${km(d)} km out`;
      },
      start(g) { g.radio(vip ? 'Target aircraft is heavily escorted. Punch through and bring it down.' : 'Raid inbound! Kill the bombers — ignore the escorts if you have to.'); },
      check(g) {
        const al = g.vars.bigs.filter((b) => b.alive);
        if (al[0]) g.focus.copy(al[0].pos);
        if (al.some((b) => b.arrived)) return vip ? 'The target aircraft escaped.' : 'The bombers reached the base.';
        return al.length === 0;
      },
    }],
  };
}

// The base in the dead volcano: bunker in the middle, stores around it, batteries on the rim. team: whose base it is
const craterAt = (r, deg) => { const a = (deg * Math.PI) / 180; return [CRATER.x + Math.sin(a) * r, CRATER.z + Math.cos(a) * r]; }; // 0 degrees = the side the gorge comes from
const fromCrater = (p) => Math.hypot(p.x - CRATER.x, p.z - CRATER.z);
function buildCrater(g, team, o) {
  const v = g.vars, put = (kind, r, deg, skill) => { const [x, z] = craterAt(r, deg); return g.addGround(kind, team, x, z, { exact: true, skill, rot: ((deg + 180) * Math.PI) / 180 }); };
  v.core = g.addGround('core', team, CRATER.x, CRATER.z, { exact: true, rot: 0, hpMul: o.hpMul, essential: o.essential }); v.core.mesh.scale.setScalar(1.35); v.core.radius = 38; Object.assign(v.core.born, { c: 1.35, v: 38 });
  v.stores = [put('fuel', 290, 24), put('fuel', 290, 336), put('radar', 280, 180)];
  for (const [deg, kind] of o.rim) put(kind, rimRadius((deg * Math.PI) / 180), deg, o.skill);
  g.strikeTop = CRATER.rim + 800; // attackers come in above the rim and dive
  g.focus.set(CRATER.x, 2400, CRATER.z);
}
// towers, halls and lights
function craterDecor(g) { const base = (g.vars.base = craterBase()); g.vars.stores = []; g.scene.add(base.group); g.world.baseGlow.value = 1; for (const pos of base.steam) g.smokers.push({ pos, t: Infinity, size: 15, steam: true }); }
// the bunker goes up: lights out, one explosion after another
function blowCrater(g) {
  const v = g.vars; v.base.off(); g.world.baseGlow.value = 0; g.smokers = g.smokers.filter((q) => !q.steam);
  v.stores.forEach((u, i) => g.after(0.5 + i * 0.45, () => u.kill(null)));
  v.base.steam.forEach((p, i) => g.after(0.9 + i * 0.5, () => { g.boom(p, 2.6); g.smokers.push({ pos: p.clone(), t: 40, size: 24 }); }));
  for (let i = 0; i < 6; i++) g.after(0.25 + i * 0.4, () => { const [x, z] = craterAt(40 + Math.random() * 140, Math.random() * 360); g.boom({ x, y: CRATER.floor + 15, z }, 2 + Math.random()); });
}

// Low-level run through the gorge under the radar, over the rim of the volcano, down to the bunker and out again.
function gorgeStrike(o) {
  o = air(o);
  const z0 = 15500, dc = (z) => (canyonCenter(z - 50) - canyonCenter(z + 50)) / 100;
  const [rx, rz] = craterAt(rimRadius(0), 0), rim = { x: rx, y: volcano(rx, rz, 950) + 130, z: rz };
  return {
    ...o, map: 'canyon', type: 'Low-Level Strike', start: { x: canyonCenter(z0), y: 420, z: z0, heading: Math.atan2(dc(z0), 1), speed: 210 }, roof: roofAt, decor: craterDecor,
    setup(g) {
      for (let z = 11000; z > CRATER.z + 5500; z -= 3600) for (const side of [1, -1]) g.addGround('sam', 1, canyonCenter(z) + side * 1500, z, { exact: true, skill: o.skill });
      buildCrater(g, 1, { hpMul: o.coreHp || 1, skill: o.skill, rim: [[40, 'sam'], [320, 'sam'], [120, 'sam'], [240, 'sam'], [75, 'aaa'], [285, 'aaa'], [180, 'aaa']] });
      g.vars.core.objective = true; g.roof = roofAt;
    },
    onKill(g, victim) { if (victim === g.vars.core) blowCrater(g); },
    phases: [
      {
        obj: (g) => `Fly the gorge below ${ROOF} m, under the radar  ·  ${km(Math.max(0, g.nearest((q) => fromCrater(q.pos)) - CRATER.outR))} km to the volcano`,
        start(g) { g.radio('Their radar sees everything above the rim. Stay in the gorge, stay low, stay fast.'); g.navLabel = 'GORGE'; },
        nav: (g, q) => { const z = q.pos.z - 1600; return { x: canyonCenter(z), y: 380, z }; }, // each pilot has his own marker ahead
        check: (g) => g.nearest((q) => fromCrater(q.pos)) < 5700 || !g.vars.core.alive,
      },
      {
        obj: 'Climb the side of the volcano and roll over the rim',
        start(g) { g.radio('There is the volcano. Up its side, roll over the rim, and keep it low.'); g.navLabel = 'RIM'; g.navPoint = rim; },
        check: (g) => g.nearest((q) => fromCrater(q.pos)) < CRATER.rimR - 100 || !g.vars.core.alive,
      },
      {
        obj: (g) => `Dive into the crater and destroy the Command Core  ·  ${Math.round((g.vars.core.hp / g.vars.core.maxHp) * 100)}%`,
        start(g) { g.alarm = true; g.radio('You are over it. Dive! One pass, make it count.'); g.navPoint = null; g.aimAt(g.vars.core); },
        check: (g) => !g.vars.core.alive,
      },
      {
        obj: 'Pull out of the crater!',
        start(g) { g.navPoint = null; g.roof = null; g.radio('Direct hit! Pull up, get out of there!'); },
        check: (g) => g.pilots.some((q) => q.alive && (q.pos.y > CRATER.rim + 120 || fromCrater(q.pos) > CRATER.rimR + 250)),
      },
      {
        obj: (g) => `The base is gone. Fight your way home  ·  ${g.count(1, 'fighter')} left`,
        start(g) { g.radio('Bandits scrambling from the south, they want you bad. Fight your way out.'); g.addWing(1, o.fighters, o.tier, CRATER.x + 1500, 2900, clamp(g.lead.pos.z + 6500, -15000, 15000), 0, o.skill); },
        check: (g) => g.count(1, 'fighter') === 0,
      },
    ],
  };
}

// Reverse of the gorge strike: you defend the base.
function gorgeDefence(o) {
  o = air(o);
  return {
    ...o, map: 'canyon', type: 'Point Defence', start: { x: CRATER.x + 600, y: 2400, z: CRATER.z + 2500, heading: Math.PI }, decor: craterDecor,
    setup(g) {
      buildCrater(g, 0, { hpMul: 3, essential: true, skill: 0.3, rim: [[60, 'sam'], [300, 'sam'], [180, 'aaa']] });
      if (o.allies) g.addWing(0, o.allies, o.tier, CRATER.x - 400, 2500, CRATER.z + 2800, Math.PI, 0.45);
      g.vars.w = 0;
    },
    onKill(g, victim) { if (victim === g.vars.core) blowCrater(g); },
    phases: o.waves.map((w, i) => ({
      obj: (g) => `Defend the Command Core  ·  wave ${i + 1}/${o.waves.length}  ·  ${g.count(1)} hostile  ·  core ${Math.round((g.vars.core.hp / g.vars.core.maxHp) * 100)}%`,
      start(g) {
        const z = 2000 + Math.random() * 3000, x = canyonCenter(z) + (Math.random() - 0.5) * 3000, h = hdg(x, z, CRATER.x, CRATER.z);
        g.addWing(1, w.strikers, w.tier, x, 2100, z, h, w.skill, { role: 'striker', name: 'Strike Jet' });
        if (w.escorts) g.addWing(1, w.escorts, w.tier, x + 500, 2600, z + 600, h, w.skill);
        g.radio(i === 0 ? 'Strike package inbound from the south. Stop them before they dive into the crater!' : 'Another strike wave on radar!');
      },
      check: (g) => g.count(1) === 0,
    })),
  };
}

function survival(o) {
  o = air(o);
  return {
    ...o, type: 'Survival', survival: true, start: { x: 0, y: (o.alt || ALT[o.map]), z: 5000, heading: 0 },
    phases: [{
      obj: (g) => `Survive  ·  wave ${g.wave}  ·  ${g.count(1)} hostile`,
      check(g) {
        if (g.count(1) === 0) {
          g.wave++;
          const k = g.wave, p = g.player;
          if (k > 1) {
            p.hp = Math.min(p.maxHp, p.hp + p.maxHp * 0.35);
            for (const s of p.slots) s.count = s.max;
            p.flares = p.maxFlares; p.gun.ammo = p.gun.def.ammo;
            g.radio(`Wave ${k - 1} cleared. Rearmed and patched up.`);
          }
          const tier = clamp(o.tier + Math.floor((k - 1) / 3), 1, 5);
          waveAt(g, Math.min(8, 1 + Math.ceil(k / 2)), tier, clamp(o.skill + k * 0.04, 0, 0.95));
          if (k % 5 === 0) waveAt(g, 1, tier, 0.95, { ace: 'Reaper ' + k / 5, hpMul: 2.2 });
        }
        return null;
      },
    }],
  };
}

function freeFlight(o) {
  o = air(o);
  return {
    ...o, type: 'Free Flight', free: true, start: { x: 0, y: (o.alt || ALT[o.map]), z: 6000, heading: 0 },
    setup(g) {
      const c = g.world.findSite(1500, -3000);
      for (const [kd, dx, dz] of [['truck', 0, 0], ['truck', 40, 30], ['tank', -50, 20], ['bunker', 100, -80], ['fuel', -120, -60], ['hangar', 30, 140]]) g.addGround(kd, 1, c.x + dx, c.z + dz);
    },
    phases: [{ obj: 'Free flight — practice range marked on HUD. Pause to return to base.', check: () => null }],
  };
}

// Generic base defence: strike jets attack your installation.
function defend(o) {
  o = air(o);
  const alt = (o.alt || ALT[o.map]);
  const T = { x: -1000, z: 2000 };
  return {
    ...o, type: 'Base Defence', start: { x: T.x + 600, y: alt, z: T.z + 2500, heading: 0 },
    setup(g) {
      const v = g.vars, c = g.world.findSite(T.x, T.z, !!o.naval);
      v.site = c;
      v.core = g.addGround(o.naval ? 'ship' : 'bunker', 0, c.x, c.z, { hpMul: o.naval ? 4.5 : 9, essential: true, name: o.hqName || 'Headquarters' });
      for (const [kd, dx, dz] of o.naval ? [['cargo', 380, 220], ['cargo', -360, -260]] : [['hangar', 110, 60], ['fuel', -120, 40], ['radar', 60, -130], ['sam', 300, 200], ['sam', -300, -180]]) g.addGround(kd, 0, c.x + dx, c.z + dz, { skill: 0.3, hpMul: 3 });
      if (o.allies) g.addWing(0, o.allies, o.tier, T.x + 300, alt + 80, T.z + 2800, 0, 0.5);
      g.focus.set(c.x, alt, c.z);
    },
    phases: o.waves.map((w, i) => ({
      obj: (g) => `Defend ${g.vars.core.name}  ·  wave ${i + 1}/${o.waves.length}  ·  ${g.count(1)} hostile  ·  ${Math.round((g.vars.core.hp / g.vars.core.maxHp) * 100)}%`,
      start(g) {
        const a = Math.random() * 6.28, c = g.vars.site, x = clamp(c.x + Math.sin(a) * 9000, -13000, 13000), z = clamp(c.z - Math.cos(a) * 9000, -13000, 13000);
        const h = hdg(x, z, c.x, c.z);
        g.addWing(1, w.strikers, w.tier, x, alt - 300, z, h, w.skill, { role: 'striker', name: 'Strike Jet' });
        if (w.escorts) g.addWing(1, w.escorts, w.tier, x + 600, alt + 300, z + 600, h, w.skill);
        g.radio(i === 0 ? 'Strike aircraft inbound! Kill the attackers before they release.' : 'Another wave on radar. Stay on the strikers!');
      },
      check: (g) => g.count(1) === 0,
    })),
  };
}

// Reconnaissance: fly a route of waypoints through defended airspace, then fight your way home.
function recon(o) {
  o = air(o);
  const alt = (o.alt || ALT[o.map]);
  const pts = [[-4000, 2500], [-5500, -3500], [500, -7000], [5500, -2500]];
  return {
    ...o, type: 'Reconnaissance', start: { x: 0, y: alt, z: 8000, heading: -0.5 },
    setup(g) {
      g.vars.wp = pts.map(([x, z]) => { const s = g.world.findSite(x, z); return { x: s.x, y: Math.max(s.y + 500, g.world.map.base + 500), z: s.z, s }; });
      for (const w of g.vars.wp) { g.addGround('radar', 1, w.s.x, w.s.z, { skill: o.skill }); g.addGround('aaa', 1, w.s.x + 180, w.s.z + 120, { skill: o.skill }); }
      if (o.allies) g.addWing(0, o.allies, o.tier, 300, alt + 60, 8400, 0, 0.5);
    },
    phases: [
      ...pts.map((_, i) => ({
        obj: (g) => `Photograph site ${i + 1}/${pts.length} — fly within 700 m of the marker  ·  ${km(g.nearest((q) => Math.hypot(q.pos.x - g.vars.wp[i].x, q.pos.z - g.vars.wp[i].z)))} km`,
        start(g) {
          g.navPoint = g.vars.wp[i]; g.navLabel = 'SITE ' + (i + 1);
          if (i === 0) g.radio('Camera pod is live. Get low over each site, then get out.');
          if (i === 2) { waveAt(g, o.ambush, o.tier, o.skill); g.radio('They have scrambled fighters. Finish the run!'); }
        },
        check: (g) => g.nearest((q) => q.pos.distanceTo(g.navPoint)) < 700,
      })),
      { obj: (g) => `Film is in the can. Shoot your way home  ·  ${g.count(1, 'fighter')} left`, start(g) { g.navPoint = null; waveAt(g, o.chase, o.tier, o.skill + 0.05); g.radio('Photos received. Bandits are cutting you off — clear a path.'); }, check: (g) => g.count(1, 'fighter') === 0 },
    ],
  };
}

// ------------------------------------------------------------------ campaign
const R = (i) => ({ credits: 4000 + 2500 * i, xp: 400 + 160 * i });
export const CHAPTERS = ['I · First Sorties', 'II · Scorched Sands', 'III · Frozen Front', 'IV · Final Thunder', 'V · Embers', 'VI · The Long Shadow'];
export const CAMPAIGN = [
  dogfight({ id: 'c1', name: 'Wings of Dawn', map: 'islands', seed: 7, tier: 1, brief: 'Your first combat sortie. Two inexperienced raiders are sneaking in above the morning clouds. Get on their tails and bring them down.', waves: [{ n: 2, tier: 1, skill: 0.08 }], intro: 'Two bandits ahead. Get a lock with your missiles, or close in for guns.' }),
  dogfight({ id: 'c2', name: 'Coastal Patrol', map: 'islands', seed: 11, tier: 1, brief: 'A full enemy flight is hunting our patrol boats. You and your wingman will sweep them from the sky.', allies: 1, waves: [{ n: 4, tier: 1, skill: 0.18 }] }),
  strike({ id: 'c3', name: 'Hammer Down', map: 'islands', seed: 7, tier: 1, skill: 0.15, brief: 'An island supply depot feeds the enemy advance. Destroy the trucks and fuel. Expect light flak.', targets: [['truck', 0, 0], ['truck', 45, 35], ['truck', -50, 30], ['fuel', 90, -70], ['aaa', -130, -90, false], ['aaa', 150, 110, false]] }),
  escort({ id: 'c4', name: 'Heavy Company', map: 'islands', seed: 21, tier: 1, kind: 'bomber', n: 2, need: 1, brief: 'Two Anvil bombers will level the enemy airstrip. They cannot defend themselves against fighters — you can.', waves: [{ t: 10, n: 2, tier: 1, skill: 0.2 }, { t: 60, n: 3, tier: 1, skill: 0.25 }] }),

  dogfight({ id: 'c5', name: 'Sand Vipers', map: 'desert', seed: 5, tier: 2, brief: 'The desert front has opened. Enemy squadrons are flying faster jets here — fight smart and manage your energy.', allies: 1, waves: [{ n: 3, tier: 2, skill: 0.3 }, { n: 4, tier: 2, skill: 0.35 }] }),
  strike({ id: 'c6', name: 'Blind the Eye', map: 'desert', seed: 9, tier: 2, skill: 0.4, brief: 'A radar station directs every enemy missile in the sector. Knock out the radar and its SAM batteries. Fly low to break their line of sight.', targets: [['radar', 0, 0], ['sam', 220, 160], ['sam', -240, 120], ['bunker', 60, -170], ['aaa', -80, -260, false]], after: 3 }),
  intercept({ id: 'c7', name: 'Stop the Raid', map: 'desert', seed: 14, tier: 2, skill: 0.4, kind: 'bomber', n: 3, escorts: 3, allies: 1, brief: 'Enemy bombers are inbound to our forward base. Their escort is strong. Every bomber that gets through is a disaster.' }),
  dogfight({ id: 'c8', name: 'Duel: Scorpion', map: 'desert', seed: 30, tier: 2, brief: 'The enemy desert ace known as "Scorpion" has challenged our squadron. Command wants that aircraft out of the sky.', waves: [{ n: 2, tier: 2, skill: 0.4, label: 'Clear the escort' }, { ace: 'Scorpion', tier: 2, skill: 0.8, hpMul: 2.2, jets: ['javelin'], label: 'Shoot down the ace "Scorpion"' }] }),

  dogfight({ id: 'c9', name: 'Whiteout', map: 'mountains', seed: 3, tier: 3, brief: 'A large fighter sweep is crossing the mountain front. You lead a four-ship into the furball.', allies: 3, waves: [{ n: 5, tier: 3, skill: 0.45 }, { n: 5, tier: 3, skill: 0.5 }] }),
  escort({ id: 'c10', name: 'Guardian Angel', map: 'mountains', seed: 17, tier: 3, kind: 'transport', n: 1, allies: 1, brief: 'The President is flying to the peace summit aboard Sovereign One. Enemy hardliners will try anything to stop that aircraft arriving. Do not let them.', waves: [{ t: 12, n: 3, tier: 3, skill: 0.45 }, { t: 55, n: 3, tier: 3, skill: 0.5 }, { t: 95, n: 2, tier: 3, skill: 0.6 }] }),
  strike({ id: 'c11', name: 'Iron Rain', map: 'mountains', seed: 8, tier: 3, skill: 0.55, brief: 'A fortified mountain base shelters the enemy armor reserve. Bunkers are tough — bring bombs or guided missiles.', targets: [['bunker', 0, 0], ['bunker', 120, 90], ['tank', -80, 60], ['tank', -110, 20], ['tank', -60, -40], ['sam', 260, -150], ['sam', -280, -120], ['aaa', 40, 220, false]], cap: 2, after: 3, allies: 1 }),
  dogfight({ id: 'c12', name: 'Duel: Frostbite', map: 'mountains', seed: 40, tier: 3, brief: '"Frostbite" flies an agile delta and has never been beaten above these peaks. Until today.', waves: [{ ace: 'Frostbite', n: 2, tier: 3, skill: 0.88, hpMul: 2.4, jets: ['rapier'], label: 'Shoot down the ace "Frostbite" and escorts' }] }),

  intercept({ id: 'c13', name: 'Decapitation', map: 'islands', seed: 26, tier: 4, skill: 0.65, kind: 'transport', n: 1, escorts: 5, allies: 2, vipName: 'Warlord Transport', brief: 'Intelligence has the enemy field marshal aboard a transport heading for the fleet. Bring it down before it reaches safety.' }),
  strike({ id: 'c14', name: 'Fleet Killer', map: 'islands', seed: 33, tier: 4, skill: 0.65, naval: true, target: { x: 2500, z: -5000 }, brief: 'The enemy invasion fleet is at anchor. Warships carry SAMs and flak; the cargo ships carry the invasion. Sink them all.', targets: [['ship', 0, 0], ['ship', 420, 260], ['cargo', -380, 200], ['cargo', -150, -420], ['cargo', 300, -380]], cap: 3, allies: 2 }),
  gorgeStrike({ id: 'c15', name: 'Operation Needle', seed: 12, tier: 4, skill: 0.7, fighters: 4, brief: 'The enemy Command Core sits inside a dead volcano at the end of Serpent Gorge, ringed by missiles that own the sky above the radar roof. Run the gorge below it, climb the volcano, roll over the rim and dive into the crater. Hit the core, pull out before the far wall, and fight your way home.' }),
  dogfight({ id: 'c16', name: 'Last Light', map: 'islands', seed: 50, tier: 5, brief: 'Everything they have left is in the air. Break their last squadrons and their top ace, "Eclipse", and the war is over.', allies: 3, waves: [{ n: 6, tier: 4, skill: 0.65 }, { n: 5, tier: 5, skill: 0.7 }, { ace: 'Eclipse', n: 3, tier: 5, skill: 0.95, hpMul: 2.6, jets: ['spectre'], label: 'Shoot down the ace "Eclipse"' }] }),

  recon({ id: 'c17', name: 'Ghost Trail', map: 'desert', seed: 44, tier: 4, skill: 0.6, ambush: 3, chase: 4, allies: 1, brief: 'The war is over on paper, but someone is rebuilding in the desert. Photograph four hidden sites and bring the film home.' }),
  defend({ id: 'c18', name: 'Hold the Line', map: 'mountains', seed: 23, tier: 4, allies: 2, hqName: 'Northwatch Base', brief: 'The photos made them angry. A strike package is heading for Northwatch — your home field. If the headquarters falls, the squadron dies with it.', waves: [{ strikers: 2, escorts: 2, tier: 4, skill: 0.6 }, { strikers: 3, escorts: 2, tier: 4, skill: 0.65 }, { strikers: 4, escorts: 3, tier: 4, skill: 0.7 }] }),
  strike({ id: 'c19', name: 'Supply and Demand', map: 'desert', seed: 52, tier: 4, skill: 0.7, brief: 'Varga\'s new army runs on one fuel convoy, and it only moves at night. Catch it in the open before it reaches the mesas.', targets: [['truck', 0, 0], ['truck', 50, 70], ['truck', 100, 140], ['truck', 150, 210], ['tank', -40, 40], ['tank', 190, 250], ['fuel', 60, -90], ['aaa', -120, 120, false], ['sam', 300, -100, false]], cap: 3, after: 4, allies: 1 }),
  intercept({ id: 'c20', name: 'Night of Knives', map: 'islands', seed: 71, tier: 5, skill: 0.7, kind: 'bomber', n: 5, escorts: 5, allies: 3, brief: 'Five bombers, low over a moonlit sea, headed for the peace conference. Every one of them must fall.' }),

  defend({ id: 'c21', name: 'Iron Tide', map: 'islands', seed: 80, tier: 5, naval: true, allies: 2, hqName: 'Carrier Resolute', brief: 'The fleet carrying the peacekeepers is under air attack. Protect the carrier Resolute at all costs.', waves: [{ strikers: 3, escorts: 2, tier: 5, skill: 0.65 }, { strikers: 4, escorts: 3, tier: 5, skill: 0.7 }, { strikers: 4, escorts: 4, tier: 5, skill: 0.75 }] }),
  escort({ id: 'c22', name: 'Turncoat', map: 'mountains', seed: 91, tier: 5, kind: 'transport', n: 1, allies: 2, vipName: 'Defector Flight', brief: 'Scorpion — the ace you shot down over the desert — is defecting with Varga\'s war plans. Get that transport across the mountains alive.', waves: [{ t: 10, n: 4, tier: 5, skill: 0.65 }, { t: 50, n: 4, tier: 5, skill: 0.7 }, { t: 92, n: 4, tier: 5, skill: 0.75 }] }),
  gorgeStrike({ id: 'c23', name: 'Operation Lantern', seed: 12, tier: 5, skill: 0.8, fighters: 6, coreHp: 1.8, brief: 'The war plans point to one place: the volcano again. The Command Core has been rebuilt on the crater floor, harder than the first. You know the way.' }),
  dogfight({ id: 'c24', name: 'The Long Shadow', map: 'mountains', seed: 99, tier: 5, brief: 'General Varga is flying the last prototype himself, with his personal guard. End it.', allies: 3, waves: [{ n: 6, tier: 5, skill: 0.75 }, { ace: 'General Varga', n: 4, tier: 5, skill: 0.97, hpMul: 3, jets: ['phantasm'], label: 'Shoot down General Varga' }] }),
];
const STORY = {
  c1: '“Welcome to Talon Squadron, rookie. I am Commander Hawthorne. Lieutenant Santos — call sign Echo — will be watching your six. Do not make her regret it.”',
  c2: 'Echo: “First kills and you did not even scratch the paint. Stay on my wing today — there are four of them.”',
  c3: 'Hawthorne: “Intelligence says the raiders answer to a General Varga. Burn his fuel and we learn how badly he wants this war.”',
  c4: 'Echo: “Bombers. Slow, fat and counting on us. No pressure, rookie.”',
  c5: 'Hawthorne: “Varga has moved his best squadrons to the desert. One of them is led by an ace they call Scorpion.”',
  c6: 'Echo: “That radar is why Scorpion always finds us first. Let us poke its eye out.”',
  c7: 'Hawthorne: “He is answering our strike with one of his own. Talon Squadron is all that stands between those bombers and the base.”',
  c8: 'Scorpion, on an open channel: “I have watched you fly, Talon. Come up and let us settle who owns this sky.”',
  c9: 'Echo: “Scorpion bailed out, you know. Somebody will pay for that. Looks like it is today, in the snow.”',
  c10: 'Hawthorne: “The President will fly to the summit in person. If Sovereign One lands, the war ends. Varga knows it.”',
  c11: 'Echo: “He is hiding armour under a mountain. I brought bombs. Did you bring bombs?”',
  c12: 'Hawthorne: “Varga\'s northern ace, Frostbite, has never lost. Change that.”',
  c13: 'Hawthorne: “Varga himself is aboard that transport. Bring it down and this is over.”',
  c14: 'Echo: “He was not aboard. He never is. But his invasion fleet is real enough — sink it.”',
  c15: 'Hawthorne: “Everything he has left is run from one bunker inside a dead volcano. Nobody has flown in there and come out again. Volunteers?”',
  c16: 'Echo: “Last squadrons, last ace. Eclipse flies Varga\'s personal guard. After today we go home.”',
  c17: 'Six months later. Hawthorne: “Peace was signed. Varga was never found. And now the desert is glowing on infrared again.”',
  c18: 'Echo: “They followed your contrail home. Scramble, scramble, scramble!”',
  c19: 'Hawthorne: “An army needs fuel. So we do to him what we did on day three.”',
  c20: 'Echo: “He is going for the peace conference. Five bombers. I count five. We get all five.”',
  c21: 'Hawthorne: “The peacekeepers sail on the Resolute. If she sinks, so does the treaty.”',
  c22: 'Scorpion: “You beat me fairly. Varga will burn the world out of spite. I am bringing you his plans — if you can keep me alive.”',
  c23: 'Echo: “Same volcano. Bigger bunker. I hate sequels.”',
  c24: 'Varga, on an open channel: “You have taken everything, Talon. Come and take the last of it.”',
};
CAMPAIGN.forEach((m, i) => { m.reward = R(i + 1); m.chapter = Math.floor(i / 4); m.index = i; m.campaign = true; m.story = STORY[m.id]; });

// ------------------------------------------------------------------ special operations (both sides)
export const SPECIAL = [
  {
    id: 'guardian', name: 'Operation Guardian', sub: 'Presidential Escort', unlock: 'c4',
    sides: [
      { label: 'Escort the President', make: (d) => escort({ id: 's_guard_a', name: 'Operation Guardian — Escort', map: 'mountains', seed: 61, tier: d.tier, kind: 'transport', n: 1, allies: 2, brief: 'Sovereign One must cross contested mountains to reach the summit. You command the escort.', waves: [{ t: 10, n: 3, tier: d.tier, skill: d.skill }, { t: 50, n: 4, tier: d.tier, skill: d.skill }, { t: 92, n: 3, tier: d.tier, skill: d.skill + 0.1 }] }) },
      { label: 'Intercept the President', make: (d) => intercept({ id: 's_guard_b', name: 'Operation Guardian — Intercept', map: 'mountains', seed: 61, tier: d.tier, skill: d.skill, kind: 'transport', n: 1, escorts: 5, allies: 2, vipName: 'Presidential Transport', hp: 1700, brief: 'You fly for the other side. The presidential transport is crossing the mountains under heavy escort. Stop it reaching the summit.' }) },
    ],
  },
  {
    id: 'anvil', name: 'Operation Anvil', sub: 'Bomber Raid', unlock: 'c4',
    sides: [
      { label: 'Escort the bombers', make: (d) => escort({ id: 's_anvil_a', name: 'Operation Anvil — Escort', map: 'desert', seed: 62, tier: d.tier, kind: 'bomber', n: 4, need: 2, allies: 2, brief: 'Four heavy bombers, one refinery. Get at least two of them to the target.', waves: [{ t: 8, n: 3, tier: d.tier, skill: d.skill }, { t: 45, n: 4, tier: d.tier, skill: d.skill }, { t: 85, n: 4, tier: d.tier, skill: d.skill + 0.1 }] }) },
      { label: 'Intercept the bombers', make: (d) => intercept({ id: 's_anvil_b', name: 'Operation Anvil — Intercept', map: 'desert', seed: 62, tier: d.tier, skill: d.skill, kind: 'bomber', n: 4, escorts: 4, allies: 2, brief: 'You fly for the defenders. Four bombers and their escort are coming for the refinery. None may arrive.' }) },
    ],
  },
  {
    id: 'needle', name: 'Operation Needle', sub: 'Gorge Run', unlock: 'c8',
    sides: [
      { label: 'Fly the strike', make: (d) => gorgeStrike({ id: 's_needle_a', name: 'Operation Needle — Strike', seed: 12, tier: d.tier, skill: d.skill, fighters: 4, coreHp: 1.4, brief: 'Thread Serpent Gorge beneath the radar, roll over the rim of the volcano, destroy the Command Core on the crater floor and pull out.' }) },
      { label: 'Defend the core', make: (d) => gorgeDefence({ id: 's_needle_b', name: 'Operation Needle — Defence', seed: 12, tier: d.tier, allies: 1, brief: 'You fly for the defenders. Strike jets are coming for the Command Core in the volcano. Shoot them down before they dive over the rim.', waves: [{ strikers: 2, escorts: 1, tier: d.tier, skill: d.skill }, { strikers: 3, escorts: 2, tier: d.tier, skill: d.skill }, { strikers: 4, escorts: 2, tier: d.tier, skill: d.skill + 0.1 }] }) },
    ],
  },
  {
    id: 'bulwark', name: 'Operation Bulwark', sub: 'Airbase Raid', unlock: 'c7',
    sides: [
      { label: 'Defend the airbase', make: (d) => defend({ id: 's_bul_a', name: 'Operation Bulwark — Defence', map: 'desert', seed: 63, tier: d.tier, allies: 2, hqName: 'Airbase HQ', brief: 'Three waves of strike aircraft are coming for the airbase. Keep the headquarters standing.', waves: [{ strikers: 2, escorts: 2, tier: d.tier, skill: d.skill }, { strikers: 3, escorts: 2, tier: d.tier, skill: d.skill }, { strikers: 4, escorts: 3, tier: d.tier, skill: d.skill + 0.1 }] }) },
      { label: 'Raid the airbase', make: (d) => strike({ id: 's_bul_b', name: 'Operation Bulwark — Raid', map: 'desert', seed: 63, tier: d.tier, skill: d.skill, allies: 2, brief: 'You fly for the attackers. Flatten the airbase: hangars, fuel, radar and the headquarters bunker.', targets: [['bunker', 0, 0], ['hangar', 110, 60], ['hangar', 180, 70], ['fuel', -120, 40], ['radar', 60, -130], ['sam', 300, 200, false], ['sam', -300, -180, false], ['aaa', 40, 230, false]], cap: 3, after: 3 }) },
    ],
  },
  {
    id: 'trident', name: 'Operation Trident', sub: 'Fleet Action', unlock: 'c14',
    sides: [
      { label: 'Sink the fleet', make: (d) => strike({ id: 's_tri_a', name: 'Operation Trident — Strike', map: 'islands', seed: 64, tier: d.tier, skill: d.skill, naval: true, allies: 2, target: { x: 2000, z: -5000 }, brief: 'An enemy task force lies at anchor in the dark. Warships shoot back; the cargo ships are the prize.', targets: [['ship', 0, 0], ['ship', 420, 260], ['ship', -400, -300], ['cargo', -380, 200], ['cargo', 300, -380]], cap: 4 }) },
      { label: 'Defend the fleet', make: (d) => defend({ id: 's_tri_b', name: 'Operation Trident — Fleet Defence', map: 'islands', seed: 64, tier: d.tier, naval: true, allies: 2, hqName: 'Flagship', brief: 'You fly for the fleet. Strike jets are coming in low over the water for the flagship.', waves: [{ strikers: 3, escorts: 2, tier: d.tier, skill: d.skill }, { strikers: 4, escorts: 2, tier: d.tier, skill: d.skill }, { strikers: 4, escorts: 3, tier: d.tier, skill: d.skill + 0.1 }] }) },
    ],
  },
  {
    id: 'ghost', name: 'Operation Ghost Trail', sub: 'Reconnaissance', unlock: 'c11',
    sides: [
      { label: 'Fly the recon run', make: (d) => recon({ id: 's_gho_a', name: 'Operation Ghost Trail — Recon', map: 'mountains', seed: 65, tier: d.tier, skill: d.skill, ambush: 3, chase: 4, brief: 'Four sites, one camera pod, a lot of angry radar operators.' }) },
      { label: 'Hunt the recon flight', make: (d) => intercept({ id: 's_gho_b', name: 'Operation Ghost Trail — Hunt', map: 'mountains', seed: 65, tier: d.tier, skill: d.skill, kind: 'transport', n: 1, escorts: 4, allies: 1, vipName: 'Recon Aircraft', hp: 1200, speed: 190, brief: 'You fly for the defenders. A reconnaissance aircraft has your secrets on film. It must not get home.' }) },
    ],
  },
];

// ------------------------------------------------------------------ battle modes
export const MODES = [
  { id: 'team', name: 'Team Dogfight', desc: 'Squadron versus squadron. Last team flying wins.' },
  { id: 'duel', name: 'Ace Duel', desc: 'One on one against an enemy ace.' },
  { id: 'survival', name: 'Survival', desc: 'Endless waves. You are rearmed between waves. How long can you last?' },
  { id: 'assault', name: 'Ground Assault', desc: 'Destroy a defended enemy base.' },
  { id: 'free', name: 'Free Flight', desc: 'No enemies. Learn the controls and try your weapons on a practice range.' },
];
export const PLACES = [['islands', 'Islands'], ['desert', 'Desert'], ['mountains', 'Mountains']], HOURS = [['dawn', 'Dawn'], ['day', 'Midday'], ['dusk', 'Dusk'], ['ember', 'Last light'], ['night', 'Night'], ['overcast', 'Overcast']], SKIES = [['few', 'Few clouds'], ['some', 'Scattered'], ['sea', 'Sea of clouds']];
const MAPS = PLACES.map((p) => p[0]), TODS = ['day', 'day', 'dawn', 'dusk', 'ember', 'night', 'overcast'];
const pick = (a) => a[(Math.random() * a.length) | 0];

export function buildMode(id, diffId, tier, want = {}) { // want: { map, tod, clouds } chosen by the player; whatever is missing is drawn
  const d = DIFFICULTIES.find((x) => x.id === diffId) || DIFFICULTIES[1], ground = id === 'assault', free = id === 'free';
  const map = want.map || pick(MAPS), tod = want.tod || pick(free ? ['day', 'dawn', 'dusk'] : TODS), clouds = want.clouds || (tod === 'overcast' ? 'lid' : pick(ground || free ? ['few', 'some'] : ['few', 'some', 'sea', 'sea'])), seed = 1 + ((Math.random() * 90) | 0);
  const wx = clouds === 'lid' ? over(map, tod, 1) : clouds === 'sea' && !ground ? sea(map, tod) : over(map, tod, clouds === 'few' ? 0.22 : clouds === 'some' ? 0.42 : 0.55);
  const base = { id: 'mode_' + id, map, seed, tier, quick: true, mult: d.mult, ...wx };
  const rw = (c) => ({ credits: Math.round(c * d.mult * (0.7 + tier * 0.3)), xp: Math.round(c * 0.12 * d.mult) });
  switch (id) {
    case 'team': return dogfight({ ...base, name: 'Team Dogfight', brief: '', allies: 3, allySkill: 0.5, waves: [{ n: 4 + (d.skill > 0.5 ? 1 : 0), tier, skill: d.skill }], reward: rw(5000) });
    case 'duel': return dogfight({ ...base, name: 'Ace Duel', brief: '', waves: [{ ace: pick(['Viper King', 'Banshee', 'Hawkeye', 'Nightshade', 'Razor']), tier, skill: Math.min(0.97, d.skill + 0.25), hpMul: 1.8, label: 'Shoot down the enemy ace' }], reward: rw(4500) });
    case 'survival': return survival({ ...base, name: 'Survival', brief: '', skill: d.skill * 0.6, reward: rw(0) });
    case 'assault': return strike({ ...base, name: 'Ground Assault', brief: '', skill: d.skill, targets: [['bunker', 0, 0], ['hangar', 110, 40], ['fuel', -120, 50], ['tank', 40, -90], ['truck', -30, -120], ['radar', 170, -130], ['sam', 280, 160], ['sam', -290, -140], ['aaa', 20, 240, false], ['aaa', -200, 200, false]], cap: d.skill > 0.5 ? 3 : 2, reward: rw(6000) });
    default: return freeFlight({ ...base, name: 'Free Flight', brief: '', reward: { credits: 0, xp: 0 } });
  }
}
export function buildSpecial(opId, side, diffId, tier) {
  const d = DIFFICULTIES.find((x) => x.id === diffId) || DIFFICULTIES[1];
  const op = SPECIAL.find((s) => s.id === opId);
  const m = op.sides[side].make({ tier, skill: d.skill });
  m.special = opId; m.mult = d.mult;
  m.reward = { credits: Math.round(9000 * d.mult * (0.7 + tier * 0.3)), xp: Math.round(1100 * d.mult) };
  return m;
}
