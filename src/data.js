// Static game data: aircraft, weapons, upgrades, paints, progression.
// Aircraft follow the layouts of real types under altered names.

import { frameShape } from './airframes.js';
import { topMach } from './flight.js';

export const GAME_TITLE = 'Pulling Gs';

export const HANGAR_FOR_TIER = { 1: 1, 2: 3, 3: 6, 4: 10, 5: 14 };
export const MAX_LEVEL = 20;

export function xpForLevel(level) {
  // total xp required to reach `level`
  let t = 0;
  for (let l = 1; l < level; l++) t += Math.round(500 * Math.pow(l, 1.45));
  return t;
}
export function levelFromXp(xp) {
  let l = 1;
  while (l < MAX_LEVEL && xp >= xpForLevel(l + 1)) l++;
  return l;
}

const G = (name, rof, dmg, spread, heat, ammo) => ({ name, rof, dmg, spread, heat, ammo });

// stats describe the fully upgraded aircraft. mach: top speed [at sea level, high up] with afterburner; sc: supercruise Mach high up (0 = cannot);
// cruise: Mach it settles at; g: load limit; turn, roll: best rates in deg/s; accel: m/s^2; hp before upgrades.
// Speeds are published figures where there are any. Guesses, because nothing is published: supercruise of the J-20, everything about the F-47,
// the sea-level speed of the newer types. Turn rates are tuned to play well in the right order.
export const JETS = [
  {
    id: 'sparrow', name: 'F-5 Tigercat', tier: 1, role: 'Light Fighter', price: 0,
    desc: 'A forgiving trainer turned frontline fighter. Light, cheap and honest.',
    stats: { mach: [1.02, 1.64], sc: 0, cruise: 0.72, g: 7.3, turn: 27.5, roll: 280, accel: 17.5, hp: 100 },
    gun: G('20mm Single', 22, 7, 0.006, 0.022, 420), hard: [2, 2], flares: 8,
  },
  {
    id: 'kite', name: 'M-III Mirador', tier: 1, role: 'Light Interceptor', price: 9000,
    desc: 'Classic tailless delta dart. Fast in a straight line, bleeds speed in turns.',
    stats: { mach: [1.13, 2.2], sc: 0, cruise: 0.76, g: 7.3, turn: 22.5, roll: 240, accel: 20, hp: 90 },
    gun: G('23mm Twin', 28, 6, 0.008, 0.02, 380), hard: [2, 2], flares: 6,
  },
  {
    id: 'kestrel', name: 'F-16 Falconet', tier: 2, role: 'Multirole', price: 28000,
    desc: 'Nimble single-engine multirole. A dogfighter that also hauls ordnance.',
    stats: { mach: [1.2, 2.05], sc: 0, cruise: 0.78, g: 9, turn: 28.5, roll: 270, accel: 28, hp: 120 },
    gun: G('20mm Rotary', 50, 5, 0.007, 0.014, 510), hard: [4, 2], flares: 10,
  },
  {
    id: 'javelin', name: 'MiG-21 Fishhook', tier: 2, role: 'Interceptor', price: 32000,
    desc: 'Needle-nosed speed machine built to run down bombers.',
    stats: { mach: [1.06, 2.05], sc: 0, cruise: 0.78, g: 8.5, turn: 22.5, roll: 200, accel: 23, hp: 115 },
    gun: G('30mm Single', 16, 13, 0.006, 0.035, 220), hard: [4, 2], flares: 8,
  },
  {
    id: 'bulldog', name: 'A-10 Razorback', tier: 2, role: 'Attacker', price: 30000,
    desc: 'Slow, armored and angry. Carries a huge gun and twice the ordnance.',
    stats: { mach: [0.6, 0.67], sc: 0, cruise: 0.5, g: 6, turn: 24, roll: 130, accel: 13, hp: 220 },
    gun: G('30mm Heavy Rotary', 40, 11, 0.012, 0.016, 900), hard: [2, 6], flares: 14, attacker: true,
  },
  {
    id: 'tempest', name: 'F-14 Tomkat', tier: 3, role: 'Heavy Fighter', price: 85000,
    desc: 'Big twin-engine fleet defender. Long legs, long-range missiles.',
    stats: { mach: [1.2, 2.34], sc: 0, cruise: 0.8, g: 7.5, turn: 23.5, roll: 160, accel: 24, hp: 160 },
    gun: G('20mm Rotary', 55, 5.5, 0.007, 0.013, 640), hard: [6, 2], flares: 12,
  },
  {
    id: 'fulmar', name: 'MiG-29 Pivot', tier: 3, role: 'Air Superiority', price: 90000,
    desc: 'Agile twin-engine frontline fighter with a vicious 30mm cannon.',
    stats: { mach: [1.22, 2.25], sc: 0, cruise: 0.8, g: 9, turn: 31, roll: 240, accel: 28, hp: 140 },
    gun: G('30mm Single', 25, 12, 0.006, 0.026, 300), hard: [4, 2], flares: 12,
  },
  {
    id: 'rapier', name: 'JAS-39 Gryphon', tier: 3, role: 'Delta Dogfighter', price: 95000,
    desc: 'Canard delta with a razor-sharp instantaneous turn.',
    stats: { mach: [1.15, 2], sc: 1.2, cruise: 0.8, g: 9, turn: 33, roll: 280, accel: 25, hp: 125 },
    gun: G('27mm Revolver', 28, 10, 0.005, 0.024, 320), hard: [4, 2], flares: 10,
  },
  {
    id: 'stormbird', name: 'F/A-18 Wasp', tier: 4, role: 'Strike Fighter', price: 210000,
    desc: 'Carrier-bred all-rounder. Excellent at slow speed, carries everything.',
    stats: { mach: [1.06, 1.8], sc: 0, cruise: 0.8, g: 7.5, turn: 28.5, roll: 220, accel: 25.5, hp: 165 },
    gun: G('20mm Rotary', 60, 5.5, 0.006, 0.012, 720), hard: [6, 4], flares: 16,
  },
  {
    id: 'cobra', name: 'Su-35 Outflanker', tier: 4, role: 'Supermaneuverable', price: 240000,
    desc: 'Thrust-vectoring brawler. Nothing its size turns tighter.',
    stats: { mach: [1.13, 2.25], sc: 1.1, cruise: 0.82, g: 9, turn: 34, roll: 240, accel: 29.5, hp: 170 },
    gun: G('30mm Single', 27, 12.5, 0.005, 0.024, 340), hard: [6, 2], flares: 14,
  },
  {
    id: 'cyclone', name: 'EF-2000 Cyclone', tier: 4, role: 'Canard Delta', price: 250000,
    desc: 'Twin-engine canard delta. Blistering climb and supersonic agility.',
    stats: { mach: [1.25, 2.35], sc: 1.5, cruise: 0.83, g: 9, turn: 33, roll: 250, accel: 30, hp: 150 },
    gun: G('27mm Revolver', 30, 10.5, 0.005, 0.022, 380), hard: [6, 2], flares: 14,
  },
  {
    id: 'wraith', name: 'F-22 Talon', tier: 5, role: 'Stealth Fighter', price: 520000,
    desc: 'Low-observable hunter that cruises faster than sound. Enemies need far longer to lock it.',
    stats: { mach: [1.21, 2.25], sc: 1.82, cruise: 0.86, g: 9, turn: 33, roll: 240, accel: 32, hp: 180 }, stealth: 1.8,
    gun: G('20mm Rotary', 62, 6, 0.005, 0.012, 480), hard: [6, 2], flares: 16,
  },
  {
    id: 'spectre', name: 'Su-57 Outlaw', tier: 5, role: 'Stealth Brawler', price: 560000,
    desc: 'Huge, fast and absurdly agile. A knife-fighter in stealth clothing.',
    stats: { mach: [1.13, 2], sc: 1.3, cruise: 0.84, g: 9, turn: 35, roll: 240, accel: 31, hp: 185 }, stealth: 1.4,
    gun: G('30mm Single', 30, 13, 0.005, 0.022, 300), hard: [6, 4], flares: 16,
  },
  {
    id: 'seraph', name: 'J-20 Wyvern', tier: 5, role: 'Stealth Interceptor', price: 750000,
    desc: 'Long-range stealth canard delta. The best there is.',
    stats: { mach: [1.15, 2], sc: 1.3, cruise: 0.84, g: 9, turn: 31.5, roll: 220, accel: 29.5, hp: 200 }, stealth: 1.6,
    gun: G('25mm Gatling', 65, 7, 0.004, 0.011, 600), hard: [6, 4], flares: 18,
  },
  {
    id: 'spook', name: 'F-4 Spook', tier: 2, role: 'Heavy Fighter', price: 34000,
    desc: 'Big, loud twin-engine brute. Not agile, but fast, tough and heavily armed.',
    stats: { mach: [1.19, 2.23], sc: 0, cruise: 0.78, g: 8, turn: 22, roll: 170, accel: 22.5, hp: 150 },
    gun: G('20mm Rotary', 50, 5, 0.008, 0.014, 640), hard: [4, 4], flares: 10,
  },
  {
    id: 'aquila', name: 'F-15 Aquila', tier: 3, role: 'Air Superiority', price: 98000,
    desc: 'Huge wing, huge thrust, and the fastest jet in the hangar. Carries a full missile load.',
    stats: { mach: [1.2, 2.5], sc: 0, cruise: 0.8, g: 9, turn: 25.5, roll: 200, accel: 28, hp: 155 },
    gun: G('20mm Rotary', 55, 5.5, 0.006, 0.013, 940), hard: [6, 2], flares: 12,
  },
  {
    id: 'oasis', name: 'M-2000 Oasis', tier: 3, role: 'Delta Interceptor', price: 88000,
    desc: 'Refined tailless delta. Superb instantaneous turn, quick off the mark.',
    stats: { mach: [1.2, 2.2], sc: 0, cruise: 0.8, g: 9, turn: 32, roll: 280, accel: 24, hp: 120 },
    gun: G('30mm Twin', 30, 10, 0.006, 0.024, 250), hard: [4, 2], flares: 10,
  },
  {
    id: 'squall', name: 'Raf-M Squall', tier: 4, role: 'Omnirole', price: 230000,
    desc: 'Twin-engine canard delta that does everything well and carries a lot.',
    stats: { mach: [1.13, 1.8], sc: 1.4, cruise: 0.82, g: 9, turn: 34, roll: 280, accel: 28.5, hp: 155 },
    gun: G('30mm Revolver', 40, 9, 0.005, 0.02, 125), hard: [6, 4], flares: 14,
  },
  {
    id: 'bolt', name: 'F-35 Thunderclap', tier: 4, role: 'Stealth Multirole', price: 260000,
    desc: 'Single-engine stealth strike fighter. Hard to lock, superb sensors.',
    stats: { mach: [1.06, 1.6], sc: 0, cruise: 0.81, g: 9, turn: 28.5, roll: 220, accel: 26, hp: 175 }, stealth: 1.5,
    gun: G('25mm Gatling', 55, 6.5, 0.005, 0.014, 180), hard: [4, 4], flares: 16,
  },
  {
    id: 'gambit', name: 'Su-75 Gambit', tier: 4, role: 'Light Stealth', price: 245000,
    desc: 'Single-engine stealth fighter with a V-tail. Light, quick and sneaky.',
    stats: { mach: [1.1, 1.8], sc: 0, cruise: 0.82, g: 8, turn: 29.5, roll: 240, accel: 27, hp: 150 }, stealth: 1.4,
    gun: G('30mm Single', 27, 12.5, 0.005, 0.024, 150), hard: [6, 2], flares: 14,
  },
  {
    id: 'widow', name: 'YF-23 Grey Widow', tier: 5, role: 'Stealth Prototype', price: 640000,
    desc: 'The prototype that lost the contest but not the argument. Harder to lock than its rival.',
    stats: { mach: [1.2, 2.2], sc: 1.6, cruise: 0.86, g: 9, turn: 30.5, roll: 220, accel: 32, hp: 180 }, stealth: 1.9,
    gun: G('20mm Rotary', 62, 6, 0.005, 0.012, 500), hard: [6, 2], flares: 16,
  },
  {
    id: 'phantasm', name: 'F-47 Phantasm', tier: 5, role: 'Sixth Generation', price: 900000,
    desc: 'Tailless sixth-generation air-dominance fighter. Nearly invisible and unmatched.',
    stats: { mach: [1.2, 2.3], sc: 1.7, cruise: 0.88, g: 9.5, turn: 33, roll: 230, accel: 34, hp: 210 }, stealth: 2.1,
    gun: G('25mm Gatling', 66, 7, 0.004, 0.011, 600), hard: [6, 4], flares: 18,
  },
];
for (const j of JETS) j.shape = frameShape(j.id); // sizes come from the airframe definitions
JETS.sort((a, b) => a.tier - b.tier);
export const JET_BY_ID = Object.fromEntries(JETS.map((j) => [j.id, j]));

export const UPGRADES = [
  { id: 'engine', name: 'Engine', desc: 'More speed, thrust and afterburner time.' },
  { id: 'airframe', name: 'Airframe', desc: 'Tighter turns and faster rolls, +4% per level.' },
  { id: 'armor', name: 'Armor', desc: '+8% hit points per level' },
  { id: 'avionics', name: 'Avionics', desc: 'Faster locks, longer lock range' },
  { id: 'gun', name: 'Gun', desc: '+6% gun damage, slower overheat' },
];
export const MAX_UPGRADE = 5;
// what an upgrade does for this particular jet
export function upgradeText(u, jet) {
  if (u.id !== 'engine') return u.desc;
  const { mach, sc } = jet.stats; return `${u.desc} Level ${MAX_UPGRADE}: Mach ${mach[1]}${sc ? ` and supercruise at Mach ${sc}` : ''}.`;
}
export function upgradeCost(jet, level) {
  return Math.round(1200 * jet.tier * jet.tier * (level + 1) * 0.9);
}

// flight limits at engine level e and airframe level a: level 5 is the real aircraft, a stock jet has five sixths of it
function limits(s, e, a) {
  const ke = (1 + 0.04 * e) / 1.2, ka = (1 + 0.04 * a) / 1.2, turn = (s.turn * Math.PI) / 180, mach = [s.mach[0] * ke, s.mach[1] * ke], corner = (s.g * 10.8) / turn; // a little over the g limit: full-strength turns feel right on a phone
  return {
    mach, sc: e >= 5 ? s.sc : 0, cruise: Math.min(s.cruise, mach[0] * 0.92), accel: s.accel * ke, turn: turn * ka, roll: (s.roll * ka * Math.PI) / 180, gmax: s.g * ka,
    corner, // the speed it turns best at, m/s
    stall: corner * 0.4, fuel: 9 + 2.2 * e, // seconds of afterburner
    maxSpeed: mach[0] * 340.3,
  };
}

export function computeStats(jet, up = {}) {
  const e = up.engine || 0, a = up.airframe || 0, ar = up.armor || 0, av = up.avionics || 0, g = up.gun || 0;
  const s = jet.stats;
  return {
    ...limits(s, e, a),
    hp: Math.round(s.hp * 1.6 * (1 + 0.08 * ar)),
    lockTime: 1 - 0.07 * av,
    lockRange: 1 + 0.05 * av,
    gunDmg: 1 + 0.06 * g,
    gunHeat: 1 - 0.07 * g,
    stealth: jet.stealth || 1,
  };
}

// display bars 0..1
export function statBars(jet, up) {
  const s = computeStats(jet, up);
  return {
    Speed: Math.max(0.04, Math.min(1, (topMach(s, 11000) - 0.4) / 2.1)),
    Agility: Math.max(0.04, Math.min(1, ((s.turn * 180) / Math.PI - 12) / 20)),
    Firepower: Math.min(1, (jet.gun.rof * jet.gun.dmg * s.gunDmg) / 520 * 0.6 + (jet.hard[0] + jet.hard[1]) / 10 * 0.4),
    Armor: Math.min(1, s.hp / 480),
  };
}

const D = Math.PI / 180;
export const WEAPONS = {
  ir1: { id: 'ir1', name: 'AAM-9 Viper', kind: 'ir', short: 'IR', desc: 'Short-range heat-seeker. Easily fooled by flares.', range: 3200, lockTime: 1.3, cone: 22 * D, turn: 1.5, speed: 780, burn: 4, dmg: 75, flareRes: 0.35, price: 0, level: 1, per: 1 },
  ir2: { id: 'ir2', name: 'AAM-12 Adder', kind: 'ir', short: 'IR+', desc: 'Improved seeker and motor. Harder to shake.', range: 4200, lockTime: 1.1, cone: 28 * D, turn: 1.9, speed: 860, burn: 5, dmg: 85, flareRes: 0.55, price: 18000, level: 4, per: 1 },
  ir3: { id: 'ir3', name: 'AAM-X Talon', kind: 'ir', short: 'IR-X', desc: 'High off-boresight dogfight missile. Lock almost anything in view.', range: 4800, lockTime: 0.8, cone: 48 * D, turn: 2.6, speed: 900, burn: 5, dmg: 90, flareRes: 0.7, price: 70000, level: 9, per: 1 },
  rd1: { id: 'rd1', name: 'RAM-7 Lance', kind: 'radar', short: 'RDR', desc: 'Medium-range radar missile. Long reach, wide turns.', range: 7000, lockTime: 2.4, cone: 16 * D, turn: 1.2, speed: 950, burn: 7, dmg: 95, flareRes: 0.7, price: 12000, level: 3, per: 1 },
  rd2: { id: 'rd2', name: 'RAM-120 Halberd', kind: 'radar', short: 'RDR+', desc: 'Active radar missile. Longest reach in the armory.', range: 10000, lockTime: 1.8, cone: 20 * D, turn: 1.5, speed: 1050, burn: 9, dmg: 105, flareRes: 0.82, price: 55000, level: 8, per: 1 },
  rk: { id: 'rk', name: 'RP-70 Rocket Pod', kind: 'rocket', short: 'RKT', desc: 'Unguided rockets. Six per pylon, ripple-fired.', speed: 700, dmg: 60, blast: 22, price: 0, level: 1, per: 6 },
  bomb: { id: 'bomb', name: 'GB-82 Bomb', kind: 'bomb', short: 'BOMB', desc: 'Free-fall bomb with a wide blast. Watch the impact marker.', dmg: 380, blast: 70, price: 8000, level: 2, per: 1 },
  agm: { id: 'agm', name: 'AGM-65 Mauler', kind: 'agm', short: 'AGM', desc: 'Guided air-to-ground missile. Lock a ground target and fire.', range: 6000, lockTime: 1.2, cone: 25 * D, turn: 1.6, speed: 620, burn: 8, dmg: 420, blast: 30, flareRes: 1, price: 26000, level: 5, per: 1 },
};
export const SLOT_A_WEAPONS = ['ir1', 'ir2', 'ir3', 'rd1', 'rd2'];
export const SLOT_B_WEAPONS = ['rk', 'bomb', 'agm', 'ir1', 'ir2', 'rd1', 'rd2'];
export const SAM_MISSILE = { id: 'sam', name: 'SAM', kind: 'radar', range: 6000, turn: 0.9, speed: 820, burn: 7, dmg: 38, flareRes: 0.25 };

export const PAINTS = [
  { id: 'grey', name: 'Service Grey', c: [0x8d97a3, 0x737d8a, 0x2d3540], price: 0 },
  { id: 'navy', name: 'Deep Navy', c: [0x2f4263, 0x243450, 0xd8dde6], price: 2500 },
  { id: 'desert', name: 'Desert Tan', c: [0xc2a878, 0x9a8258, 0x4a3a22], price: 2500 },
  { id: 'forest', name: 'Forest Green', c: [0x4d6b45, 0x39523a, 0xc9b26b], price: 2500 },
  { id: 'arctic', name: 'Arctic White', c: [0xe6ebf0, 0xb7c3d0, 0x3a78c9], price: 4000 },
  { id: 'aggressor', name: 'Aggressor Blue', c: [0x3d79c4, 0x8fb6e6, 0x1b2a44], price: 6000 },
  { id: 'crimson', name: 'Crimson Ace', c: [0xa32a2a, 0x3a3d44, 0xf0c040], price: 9000 },
  { id: 'night', name: 'Night Stalker', c: [0x24282e, 0x16191d, 0x7a8591], price: 9000 },
  { id: 'tiger', name: 'Tiger Meet', c: [0xe2952a, 0x23201c, 0x23201c], price: 14000 },
  { id: 'violet', name: 'Violet Storm', c: [0x5a3f8f, 0x33245a, 0x49e0d0], price: 14000 },
  { id: 'gold', name: 'Golden Eagle', c: [0xd4af37, 0x8a6d1a, 0x1c1c1c], price: 40000 },
  { id: 'chrome', name: 'Bare Metal', c: [0xcfd6dc, 0xaab4bd, 0xc23b3b], price: 25000 },
  // schemes based on real-world liveries
  { id: 'ghost', name: 'Ghost Grey (USAF air superiority)', c: [0x9aa3ad, 0x7f8a96, 0x5d6772], price: 5000 },
  { id: 'haveglass', name: 'Have Glass (radar-absorbent grey)', c: [0x4e5357, 0x45494d, 0x2e3134], price: 12000 },
  { id: 'navyhv', name: 'Navy High-Vis (gull grey, black tail)', c: [0xb9bfc2, 0x15171a, 0xe3e5e3], price: 8000 },
  { id: 'sea', name: 'Southeast Asia (green & tan)', c: [0x5b6b3e, 0x8f7a4e, 0x2f3d2a], price: 6000 },
  { id: 'flanker', name: 'Flanker Blue (sky-blue splinter)', c: [0x7fa9c9, 0x4f7da6, 0xdfe9f0], price: 8000 },
  { id: 'aggdesert', name: 'Desert Aggressor (sand & brown)', c: [0xc9ac7c, 0x8a6240, 0x5e4630], price: 8000 },
  { id: 'eurogrey', name: 'Euro Grey (NATO low-vis)', c: [0x7d858c, 0x6c747b, 0x9aa2a8], price: 5000 },
  { id: 'splinter', name: 'Arctic Splinter (aggressor)', c: [0xe8ecef, 0x5d7fa3, 0x1e2a38], price: 10000 },
  { id: 'jolly', name: 'Black Tail Squadron (grey, black fins, gold)', c: [0x9ea5ab, 0x1a1b1e, 0xe0b23a], price: 15000 },
  { id: 'blueang', name: 'Display Team Blue & Gold', c: [0x1d3f8a, 0x1d3f8a, 0xf2c230], price: 30000 },
  { id: 'redarrow', name: 'Display Team Red', c: [0xc41e24, 0xc41e24, 0xf4f4f4], price: 30000 },
];
export const TRAILS = [
  { id: 'white', name: 'White', c: 0xffffff, price: 0 },
  { id: 'red', name: 'Red', c: 0xff5040, price: 3000 },
  { id: 'blue', name: 'Blue', c: 0x50a0ff, price: 3000 },
  { id: 'green', name: 'Green', c: 0x60e070, price: 3000 },
  { id: 'gold', name: 'Gold', c: 0xffc840, price: 6000 },
  { id: 'purple', name: 'Purple', c: 0xc070ff, price: 6000 },
];
export const EMBLEMS = [
  { id: 'none', name: 'None', price: 0 },
  { id: 'star', name: 'Star', price: 1500 },
  { id: 'bolt', name: 'Lightning', price: 1500 },
  { id: 'chevron', name: 'Chevrons', price: 1500 },
  { id: 'talon', name: 'Talon', price: 5000 },
  { id: 'skull', name: 'Jolly Roger', price: 8000 },
];

// what each secret code does; the combinations that trigger them are in cheats.js
export const PROMO_CODES = {
  ALLJETS: { desc: 'All aircraft unlocked', apply: (s) => { s.cheats.allJets = true; } },
  ALLMISSIONS: { desc: 'All campaign missions and special operations unlocked', apply: (s) => { s.cheats.allMissions = true; } },
  INFINITECASH: { desc: 'Infinite credits', apply: (s) => { s.cheats.infinite = true; } },
  ARSENAL: { desc: 'All weapons, paints, trails and emblems unlocked', apply: (s) => { s.cheats.allGear = true; } },
  MAXHANGAR: { desc: `Hangar level raised to ${MAX_LEVEL}`, apply: (s) => { s.xp = Math.max(s.xp, xpForLevel(MAX_LEVEL)); } },
  IRONHIDE: { desc: 'Invulnerability', apply: (s) => { s.cheats.god = !s.cheats.god; }, toggle: 'god' },
  WINCHESTER: { desc: 'Unlimited ammunition and afterburner', apply: (s) => { s.cheats.ammo = !s.cheats.ammo; }, toggle: 'ammo' },
  TALONMASTER: { desc: 'Everything unlocked', apply: (s) => { Object.assign(s.cheats, { allJets: true, allMissions: true, infinite: true, allGear: true }); s.xp = Math.max(s.xp, xpForLevel(MAX_LEVEL)); } },
  BONUS50K: { desc: '+50,000 credits (one time)', once: true, apply: (s) => { s.credits += 50000; } },
  REPAIR: { desc: 'Repaired, rearmed and refuelled', mission: true, apply: () => {} },
  NOCHEATS: { desc: 'All cheats switched off', off: true, apply: (s) => { for (const k of Object.keys(s.cheats)) delete s.cheats[k]; } },
};

export const DIFFICULTIES = [
  { id: 'rookie', name: 'Rookie', skill: 0.25, mult: 0.8 },
  { id: 'veteran', name: 'Veteran', skill: 0.55, mult: 1.2 },
  { id: 'ace', name: 'Ace', skill: 0.85, mult: 1.8 },
];

export function jetsOfTier(t) {
  t = Math.max(1, Math.min(5, t));
  return JETS.filter((j) => j.tier === t && !j.attacker).map((j) => j.id);
}
