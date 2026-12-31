// Static game data: aircraft, weapons, upgrades, paints, progression.
// All aircraft are original fictional designs.

export const GAME_TITLE = 'SKY TALON';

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

// stats: maxSpeed m/s (afterburner), accel m/s^2, turn deg/s, roll deg/s, hp
export const JETS = [
  {
    id: 'sparrow', name: 'F-5 Tigercat', tier: 1, role: 'Light Fighter', price: 0,
    desc: 'A forgiving trainer turned frontline fighter. Light, cheap and honest.',
    stats: { maxSpeed: 250, accel: 16, turn: 46, roll: 150, hp: 100 },
    gun: G('20mm Single', 22, 7, 0.006, 0.022, 420), hard: [2, 2], flares: 8,
    shape: { L: 14.4, R: 0.78, wide: 1.25, wing: { type: 'swept', span: 3.5, root: 3.6, tip: 1.0, sweep: 2.0, z: 0.5 }, tails: 1, tailH: 2.7, stab: { span: 2.1, root: 2.0, tip: 0.8, sweep: 1.2 }, engines: 2, intakes: 'side', lerx: true },
  },
  {
    id: 'kite', name: 'M-III Mirador', tier: 1, role: 'Light Interceptor', price: 9000,
    desc: 'Classic tailless delta dart. Fast in a straight line, bleeds speed in turns.',
    stats: { maxSpeed: 285, accel: 18, turn: 39, roll: 135, hp: 90 },
    gun: G('23mm Twin', 28, 6, 0.008, 0.02, 380), hard: [2, 2], flares: 6,
    shape: { L: 15, R: 0.85, wing: { type: 'delta', span: 3.7, root: 7.4, tip: 0.35, sweep: 6.9, z: 0.38 }, tails: 1, tailH: 3.1, stab: null, engines: 1, intakes: 'side' },
  },
  {
    id: 'kestrel', name: 'F-16 Falconet', tier: 2, role: 'Multirole', price: 28000,
    desc: 'Nimble single-engine multirole. A dogfighter that also hauls ordnance.',
    stats: { maxSpeed: 300, accel: 20, turn: 52, roll: 170, hp: 120 },
    gun: G('20mm Rotary', 50, 5, 0.007, 0.014, 510), hard: [4, 2], flares: 10,
    shape: { L: 15, R: 0.92, wide: 1.25, wing: { type: 'swept', span: 4.2, root: 4.9, tip: 1.0, sweep: 3.7, z: 0.43 }, tails: 1, tailH: 3.2, stab: { span: 2.6, root: 2.5, tip: 0.9, sweep: 1.7 }, engines: 1, intakes: 'chin', lerx: true },
  },
  {
    id: 'javelin', name: 'MiG-21 Fishhook', tier: 2, role: 'Interceptor', price: 32000,
    desc: 'Needle-nosed speed machine built to run down bombers.',
    stats: { maxSpeed: 350, accel: 24, turn: 40, roll: 140, hp: 115 },
    gun: G('30mm Single', 16, 13, 0.006, 0.035, 220), hard: [4, 2], flares: 8,
    shape: { L: 15.5, R: 0.82, wing: { type: 'delta', span: 3.2, root: 5.6, tip: 0.4, sweep: 5.0, z: 0.42 }, tails: 1, tailH: 3.0, stab: { span: 1.9, root: 2.3, tip: 0.5, sweep: 2.0 }, engines: 1, intakes: 'none' },
  },
  {
    id: 'bulldog', name: 'A-10 Razorback', tier: 2, role: 'Attacker', price: 30000,
    desc: 'Slow, armored and angry. Carries a huge gun and twice the ordnance.',
    stats: { maxSpeed: 215, accel: 13, turn: 44, roll: 110, hp: 220 },
    gun: G('30mm Heavy Rotary', 40, 11, 0.012, 0.016, 900), hard: [2, 6], flares: 14, attacker: true,
    shape: { L: 16.3, R: 1.0, wing: { type: 'straight', span: 8.2, root: 3.3, tip: 2.0, sweep: 0.4, z: 0.36, dihedral: 0.5 }, tails: 2, tailH: 2.6, tailCant: 0, tailX: 2.7, stab: { span: 2.9, root: 2.2, tip: 2.0, sweep: 0.1 }, engines: 2, intakes: 'pods' },
  },
  {
    id: 'tempest', name: 'F-14 Tomkat', tier: 3, role: 'Heavy Fighter', price: 85000,
    desc: 'Big twin-engine fleet defender. Long legs, long-range missiles.',
    stats: { maxSpeed: 345, accel: 23, turn: 50, roll: 150, hp: 160 },
    gun: G('20mm Rotary', 55, 5.5, 0.007, 0.013, 640), hard: [6, 2], flares: 12,
    shape: { L: 19.1, R: 1.0, wide: 2.2, flat: 0.8, wing: { type: 'swept', span: 7.4, root: 4.6, tip: 1.5, sweep: 3.4, z: 0.46 }, tails: 2, tailH: 3.3, tailCant: 5, tailX: 1.9, stab: { span: 3.3, root: 3.2, tip: 1.1, sweep: 2.4 }, engines: 2, intakes: 'side' },
  },
  {
    id: 'fulmar', name: 'MiG-29 Pivot', tier: 3, role: 'Air Superiority', price: 90000,
    desc: 'Agile twin-engine frontline fighter with a vicious 30mm cannon.',
    stats: { maxSpeed: 330, accel: 24, turn: 58, roll: 180, hp: 140 },
    gun: G('30mm Single', 25, 12, 0.006, 0.026, 300), hard: [4, 2], flares: 12,
    shape: { L: 17.3, R: 0.95, wide: 1.9, flat: 0.75, wing: { type: 'swept', span: 4.7, root: 5.4, tip: 1.3, sweep: 3.9, z: 0.42 }, tails: 2, tailH: 3.4, tailCant: 6, tailX: 1.6, stab: { span: 2.8, root: 2.9, tip: 1.0, sweep: 2.1 }, engines: 2, intakes: 'under', lerx: true },
  },
  {
    id: 'rapier', name: 'JAS-39 Gryphon', tier: 3, role: 'Delta Dogfighter', price: 95000,
    desc: 'Canard delta with a razor-sharp instantaneous turn.',
    stats: { maxSpeed: 320, accel: 22, turn: 62, roll: 200, hp: 125 },
    gun: G('27mm Revolver', 28, 10, 0.005, 0.024, 320), hard: [4, 2], flares: 10,
    shape: { L: 14.1, R: 0.88, wing: { type: 'delta', span: 3.6, root: 5.6, tip: 0.6, sweep: 4.6, z: 0.46 }, tails: 1, tailH: 3.2, stab: null, canard: { span: 1.7, root: 1.9, tip: 0.5, sweep: 1.4, z: 0.33 }, engines: 1, intakes: 'side' },
  },
  {
    id: 'stormbird', name: 'F/A-18 Wasp', tier: 4, role: 'Strike Fighter', price: 210000,
    desc: 'Carrier-bred all-rounder. Excellent at slow speed, carries everything.',
    stats: { maxSpeed: 340, accel: 25, turn: 60, roll: 190, hp: 165 },
    gun: G('20mm Rotary', 60, 5.5, 0.006, 0.012, 720), hard: [6, 4], flares: 16,
    shape: { L: 17.1, R: 0.95, wide: 1.6, wing: { type: 'swept', span: 5.2, root: 4.4, tip: 1.7, sweep: 2.2, z: 0.47 }, tails: 2, tailH: 3.3, tailCant: 20, tailX: 1.15, stab: { span: 3.0, root: 2.7, tip: 1.1, sweep: 2.0 }, engines: 2, intakes: 'side', lerx: true },
  },
  {
    id: 'cobra', name: 'Su-35 Outflanker', tier: 4, role: 'Supermaneuverable', price: 240000,
    desc: 'Thrust-vectoring brawler. Nothing its size turns tighter.',
    stats: { maxSpeed: 350, accel: 26, turn: 68, roll: 185, hp: 170 },
    gun: G('30mm Single', 27, 12.5, 0.005, 0.024, 340), hard: [6, 2], flares: 14,
    shape: { L: 21.9, R: 1.0, wide: 2.1, flat: 0.75, wing: { type: 'swept', span: 6.3, root: 6.2, tip: 1.6, sweep: 4.8, z: 0.42 }, tails: 2, tailH: 3.8, tailCant: 0, tailX: 2.0, stab: { span: 3.3, root: 3.3, tip: 1.2, sweep: 2.5 }, engines: 2, intakes: 'under', lerx: true },
  },
  {
    id: 'cyclone', name: 'EF-2000 Cyclone', tier: 4, role: 'Canard Delta', price: 250000,
    desc: 'Twin-engine canard delta. Blistering climb and supersonic agility.',
    stats: { maxSpeed: 365, accel: 28, turn: 64, roll: 210, hp: 150 },
    gun: G('27mm Revolver', 30, 10.5, 0.005, 0.022, 380), hard: [6, 2], flares: 14,
    shape: { L: 16, R: 0.95, wide: 1.5, wing: { type: 'delta', span: 4.6, root: 7.0, tip: 0.8, sweep: 5.8, z: 0.4 }, tails: 1, tailH: 3.7, stab: null, canard: { span: 2.0, root: 1.9, tip: 0.6, sweep: 1.5, z: 0.22 }, engines: 2, intakes: 'chin' },
  },
  {
    id: 'wraith', name: 'F-22 Talon', tier: 5, role: 'Stealth Fighter', price: 520000,
    desc: 'Low-observable hunter. Enemies need far longer to lock it.',
    stats: { maxSpeed: 380, accel: 30, turn: 66, roll: 200, hp: 180 }, stealth: 1.8,
    gun: G('20mm Rotary', 62, 6, 0.005, 0.012, 480), hard: [6, 2], flares: 16,
    shape: { L: 18.9, R: 1.0, wide: 2.1, flat: 0.68, wing: { type: 'diamond', span: 5.6, root: 8.2, tip: 1.5, sweep: 5.4, z: 0.36 }, tails: 2, tailH: 3.0, tailCant: 28, tailX: 1.7, stab: { span: 3.3, root: 3.6, tip: 1.2, sweep: 2.6 }, engines: 2, intakes: 'side' },
  },
  {
    id: 'spectre', name: 'Su-57 Outlaw', tier: 5, role: 'Stealth Brawler', price: 560000,
    desc: 'Huge, fast and absurdly agile. A knife-fighter in stealth clothing.',
    stats: { maxSpeed: 375, accel: 31, turn: 72, roll: 210, hp: 185 }, stealth: 1.4,
    gun: G('30mm Single', 30, 13, 0.005, 0.022, 300), hard: [6, 4], flares: 16,
    shape: { L: 20.1, R: 1.0, wide: 2.3, flat: 0.62, wing: { type: 'diamond', span: 5.9, root: 8.6, tip: 1.4, sweep: 6.0, z: 0.36 }, tails: 2, tailH: 2.6, tailCant: 26, tailX: 2.0, stab: { span: 2.9, root: 3.0, tip: 1.0, sweep: 2.4 }, engines: 2, intakes: 'under', lerx: true },
  },
  {
    id: 'seraph', name: 'J-20 Wyvern', tier: 5, role: 'Stealth Interceptor', price: 750000,
    desc: 'Long-range stealth canard delta. The best there is.',
    stats: { maxSpeed: 400, accel: 33, turn: 70, roll: 220, hp: 200 }, stealth: 1.6,
    gun: G('25mm Gatling', 65, 7, 0.004, 0.011, 600), hard: [6, 4], flares: 18,
    shape: { L: 20.4, R: 1.0, wide: 2.0, flat: 0.68, wing: { type: 'diamond', span: 5.4, root: 8.0, tip: 1.0, sweep: 6.2, z: 0.42 }, tails: 2, tailH: 2.6, tailCant: 30, tailX: 1.7, stab: null, canard: { span: 2.4, root: 2.6, tip: 0.6, sweep: 2.0, z: 0.27 }, engines: 2, intakes: 'side' },
  },
  {
    id: 'spook', name: 'F-4 Spook', tier: 2, role: 'Heavy Fighter', price: 34000,
    desc: 'Big, loud twin-engine brute. Not agile, but fast, tough and heavily armed.',
    stats: { maxSpeed: 330, accel: 22, turn: 42, roll: 130, hp: 150 },
    gun: G('20mm Rotary', 50, 5, 0.008, 0.014, 640), hard: [4, 4], flares: 10,
    shape: { L: 19.2, R: 1.0, wide: 1.5, wing: { type: 'swept', span: 5.2, root: 6.0, tip: 1.4, sweep: 4.6, z: 0.42, dihedral: 0.5 }, tails: 1, tailH: 3.3, stab: { span: 2.7, root: 2.6, tip: 0.9, sweep: 2.0 }, engines: 2, intakes: 'side' },
  },
  {
    id: 'aquila', name: 'F-15 Aquila', tier: 3, role: 'Air Superiority', price: 98000,
    desc: 'Huge wing, huge thrust. Climbs like a rocket and carries a full missile load.',
    stats: { maxSpeed: 355, accel: 26, turn: 55, roll: 165, hp: 155 },
    gun: G('20mm Rotary', 55, 5.5, 0.006, 0.013, 940), hard: [6, 2], flares: 12,
    shape: { L: 19.4, R: 1.0, wide: 2.0, flat: 0.8, wing: { type: 'swept', span: 5.5, root: 6.6, tip: 1.6, sweep: 4.4, z: 0.4 }, tails: 2, tailH: 3.7, tailCant: 0, tailX: 1.7, stab: { span: 3.2, root: 3.2, tip: 1.1, sweep: 2.4 }, engines: 2, intakes: 'side' },
  },
  {
    id: 'oasis', name: 'M-2000 Oasis', tier: 3, role: 'Delta Interceptor', price: 88000,
    desc: 'Refined tailless delta. Superb instantaneous turn, quick off the mark.',
    stats: { maxSpeed: 340, accel: 24, turn: 60, roll: 195, hp: 120 },
    gun: G('30mm Twin', 30, 10, 0.006, 0.024, 250), hard: [4, 2], flares: 10,
    shape: { L: 14.4, R: 0.88, wing: { type: 'delta', span: 4.1, root: 7.2, tip: 0.4, sweep: 6.6, z: 0.36 }, tails: 1, tailH: 3.3, stab: null, engines: 1, intakes: 'side' },
  },
  {
    id: 'squall', name: 'Raf-M Squall', tier: 4, role: 'Omnirole', price: 230000,
    desc: 'Twin-engine canard delta that does everything well and carries a lot.',
    stats: { maxSpeed: 350, accel: 26, turn: 65, roll: 205, hp: 155 },
    gun: G('30mm Revolver', 40, 9, 0.005, 0.02, 125), hard: [6, 4], flares: 14,
    shape: { L: 15.3, R: 0.92, wide: 1.5, wing: { type: 'delta', span: 4.6, root: 6.6, tip: 0.8, sweep: 5.2, z: 0.42 }, tails: 1, tailH: 3.5, stab: null, canard: { span: 1.8, root: 1.9, tip: 0.6, sweep: 1.4, z: 0.3 }, engines: 2, intakes: 'side' },
  },
  {
    id: 'bolt', name: 'F-35 Thunderclap', tier: 4, role: 'Stealth Multirole', price: 260000,
    desc: 'Single-engine stealth strike fighter. Hard to lock, superb sensors.',
    stats: { maxSpeed: 335, accel: 25, turn: 58, roll: 180, hp: 175 }, stealth: 1.5,
    gun: G('25mm Gatling', 55, 6.5, 0.005, 0.014, 180), hard: [4, 4], flares: 16,
    shape: { L: 15.7, R: 1.05, wide: 1.9, flat: 0.8, wing: { type: 'diamond', span: 4.4, root: 6.0, tip: 1.2, sweep: 3.8, z: 0.42 }, tails: 2, tailH: 2.7, tailCant: 22, tailX: 1.4, stab: { span: 2.7, root: 3.0, tip: 1.0, sweep: 2.0 }, engines: 1, intakes: 'side' },
  },
  {
    id: 'gambit', name: 'Su-75 Gambit', tier: 4, role: 'Light Stealth', price: 245000,
    desc: 'Single-engine stealth fighter with a V-tail. Light, quick and sneaky.',
    stats: { maxSpeed: 355, accel: 27, turn: 63, roll: 200, hp: 150 }, stealth: 1.4,
    gun: G('30mm Single', 27, 12.5, 0.005, 0.024, 150), hard: [6, 2], flares: 14,
    shape: { L: 17.5, R: 1.0, wide: 1.8, flat: 0.72, wing: { type: 'diamond', span: 5.0, root: 7.4, tip: 1.2, sweep: 5.4, z: 0.38 }, tails: 2, tailH: 3.0, tailCant: 34, tailX: 1.3, stab: null, engines: 1, intakes: 'chin' },
  },
  {
    id: 'widow', name: 'YF-23 Grey Widow', tier: 5, role: 'Stealth Prototype', price: 640000,
    desc: 'The prototype that lost the contest but not the argument. Fastest stealth jet in the hangar.',
    stats: { maxSpeed: 405, accel: 32, turn: 64, roll: 195, hp: 180 }, stealth: 1.9,
    gun: G('20mm Rotary', 62, 6, 0.005, 0.012, 500), hard: [6, 2], flares: 16,
    shape: { L: 20.6, R: 1.0, wide: 2.2, flat: 0.6, wing: { type: 'diamond', span: 5.8, root: 9.6, tip: 0.9, sweep: 5.6, z: 0.34 }, tails: 2, tailH: 3.4, tailCant: 48, tailX: 1.9, stab: null, engines: 2, intakes: 'under' },
  },
  {
    id: 'phantasm', name: 'F-47 Phantasm', tier: 5, role: 'Sixth Generation', price: 900000,
    desc: 'Tailless sixth-generation air-dominance fighter. Nearly invisible and unmatched.',
    stats: { maxSpeed: 410, accel: 34, turn: 71, roll: 225, hp: 210 }, stealth: 2.1,
    gun: G('25mm Gatling', 66, 7, 0.004, 0.011, 600), hard: [6, 4], flares: 18,
    shape: { L: 20, R: 1.0, wide: 2.4, flat: 0.58, wing: { type: 'diamond', span: 6.6, root: 10.0, tip: 0.8, sweep: 7.4, z: 0.32, dihedral: 0.3 }, tails: 0, tailH: 2, stab: null, canard: { span: 2.0, root: 2.2, tip: 0.5, sweep: 1.8, z: 0.24 }, engines: 2, intakes: 'side' },
  },
];
JETS.sort((a, b) => a.tier - b.tier);
export const JET_BY_ID = Object.fromEntries(JETS.map((j) => [j.id, j]));

export const UPGRADES = [
  { id: 'engine', name: 'Engine', desc: '+4% top speed & acceleration per level' },
  { id: 'airframe', name: 'Airframe', desc: '+4% turn & roll rate per level' },
  { id: 'armor', name: 'Armor', desc: '+8% hit points per level' },
  { id: 'avionics', name: 'Avionics', desc: 'Faster locks, longer lock range' },
  { id: 'gun', name: 'Gun', desc: '+6% gun damage, slower overheat' },
];
export const MAX_UPGRADE = 5;
export function upgradeCost(jet, level) {
  return Math.round(1200 * jet.tier * jet.tier * (level + 1) * 0.9);
}

export function computeStats(jet, up = {}) {
  const e = up.engine || 0, a = up.airframe || 0, ar = up.armor || 0, av = up.avionics || 0, g = up.gun || 0;
  const s = jet.stats;
  return {
    maxSpeed: s.maxSpeed * (1 + 0.04 * e),
    accel: s.accel * (1 + 0.04 * e),
    turn: (s.turn * (1 + 0.04 * a) * Math.PI) / 180,
    roll: (s.roll * (1 + 0.04 * a) * Math.PI) / 180,
    hp: Math.round(s.hp * 1.6 * (1 + 0.08 * ar)),
    corner: s.maxSpeed * 0.5,
    stall: Math.max(45, s.maxSpeed * 0.2),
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
    Speed: Math.min(1, (s.maxSpeed - 180) / 260),
    Agility: Math.min(1, ((s.turn * 180) / Math.PI - 30) / 58),
    Firepower: Math.min(1, (jet.gun.rof * jet.gun.dmg * s.gunDmg) / 520 * 0.6 + (jet.hard[0] + jet.hard[1]) / 10 * 0.4),
    Armor: Math.min(1, s.hp / 480),
  };
}

const D = Math.PI / 180;
export const WEAPONS = {
  ir1: { id: 'ir1', name: 'AAM-9 Viper', kind: 'ir', short: 'IR', desc: 'Short-range heat-seeker. Easily fooled by flares.', range: 3200, lockTime: 1.3, cone: 22 * D, turn: 1.5, speed: 780, burn: 4, dmg: 75, flareRes: 0.35, price: 0, level: 1, per: 1 },
  ir2: { id: 'ir2', name: 'AAM-12 Adder', kind: 'ir', short: 'IR+', desc: 'Improved seeker and motor. Harder to shake.', range: 4200, lockTime: 1.1, cone: 28 * D, turn: 1.9, speed: 860, burn: 5, dmg: 85, flareRes: 0.55, price: 18000, level: 4, per: 1 },
  ir3: { id: 'ir3', name: 'AAM-X Talon', kind: 'ir', short: 'IR-X', desc: 'High off-boresight dogfight missile. Lock almost anything in view.', range: 4800, lockTime: 0.8, cone: 48 * D, turn: 2.6, speed: 900, burn: 5, dmg: 90, flareRes: 0.7, price: 70000, level: 9, per: 1 },
  rd1: { id: 'rd1', name: 'RAM-7 Lance', kind: 'radar', short: 'RDR', desc: 'Medium-range radar missile. Long reach, wide turns.', range: 7000, lockTime: 2.4, cone: 16 * D, turn: 1.1, speed: 950, burn: 7, dmg: 95, flareRes: 0.7, price: 12000, level: 3, per: 1 },
  rd2: { id: 'rd2', name: 'RAM-120 Halberd', kind: 'radar', short: 'RDR+', desc: 'Active radar missile. Longest reach in the armory.', range: 10000, lockTime: 1.8, cone: 20 * D, turn: 1.5, speed: 1050, burn: 9, dmg: 105, flareRes: 0.82, price: 55000, level: 8, per: 1 },
  rk: { id: 'rk', name: 'RP-70 Rocket Pod', kind: 'rocket', short: 'RKT', desc: 'Unguided rockets. Six per pylon, ripple-fired.', speed: 700, dmg: 60, blast: 22, price: 0, level: 1, per: 6 },
  bomb: { id: 'bomb', name: 'GB-82 Bomb', kind: 'bomb', short: 'BOMB', desc: 'Free-fall bomb with a wide blast. Watch the impact marker.', dmg: 380, blast: 70, price: 8000, level: 2, per: 1 },
  agm: { id: 'agm', name: 'AGM-65 Mauler', kind: 'agm', short: 'AGM', desc: 'Guided air-to-ground missile. Lock a ground target and fire.', range: 6000, lockTime: 1.2, cone: 25 * D, turn: 1.6, speed: 620, burn: 8, dmg: 420, blast: 30, flareRes: 1, price: 26000, level: 5, per: 1 },
};
export const SLOT_A_WEAPONS = ['ir1', 'ir2', 'ir3', 'rd1', 'rd2'];
export const SLOT_B_WEAPONS = ['rk', 'bomb', 'agm', 'ir1', 'ir2', 'rd1', 'rd2'];
export const SAM_MISSILE = { id: 'sam', name: 'SAM', kind: 'radar', range: 6500, turn: 1.25, speed: 900, burn: 7, dmg: 80, flareRes: 0.55 };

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
  { id: 'navyhv', name: 'Navy High-Vis (gull grey, black tail)', c: [0xb9bfc2, 0xe3e5e3, 0x15171a], price: 8000 },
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

export const PROMO_CODES = {
  ALLJETS: { desc: 'All aircraft unlocked', apply: (s) => { s.cheats.allJets = true; } },
  ALLMISSIONS: { desc: 'All campaign missions and special operations unlocked', apply: (s) => { s.cheats.allMissions = true; } },
  INFINITECASH: { desc: 'Infinite credits', apply: (s) => { s.cheats.infinite = true; } },
  ARSENAL: { desc: 'All weapons, paints, trails and emblems unlocked', apply: (s) => { s.cheats.allGear = true; } },
  MAXHANGAR: { desc: `Hangar level raised to ${MAX_LEVEL}`, apply: (s) => { s.xp = Math.max(s.xp, xpForLevel(MAX_LEVEL)); } },
  IRONHIDE: { desc: 'Invulnerability toggled', apply: (s) => { s.cheats.god = !s.cheats.god; }, toggle: 'god' },
  WINCHESTER: { desc: 'Unlimited ammunition toggled', apply: (s) => { s.cheats.ammo = !s.cheats.ammo; }, toggle: 'ammo' },
  TALONMASTER: { desc: 'Everything unlocked', apply: (s) => { Object.assign(s.cheats, { allJets: true, allMissions: true, infinite: true, allGear: true }); s.xp = Math.max(s.xp, xpForLevel(MAX_LEVEL)); } },
  BONUS50K: { desc: '+50,000 credits (one time)', once: true, apply: (s) => { s.credits += 50000; } },
  NOCHEATS: { desc: 'All cheats switched off', apply: (s) => { s.cheats = {}; } },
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
