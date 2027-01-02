// What each jet can do: real figures at full upgrades, and how speed and turning trade against each other.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { JETS, JET_BY_ID, UPGRADES, computeStats, statBars, upgradeText } from '../src/data.js';
import { soundSpeed, topMach, superMach, turnRate, accelAt, circleTime } from '../src/flight.js';

const at = (id, level) => computeStats(JET_BY_ID[id], { engine: level, airframe: level, armor: level, avionics: level, gun: level });
const DT = 1 / 30, LEVEL = { ab: false, throttle: 0.72, brake: false, pull: 0, climb: 0 };
const near = (a, b, tol, msg) => assert.ok(Math.abs(a - b) <= tol, `${msg || ''} expected ${b} ± ${tol}, got ${a}`);

// flies straight and level from a given Mach number, returns the Mach number afterwards
function straight(s, h, mach, secs, ctl) {
  let v = mach * soundSpeed(h);
  for (let t = 0; t < secs; t += DT) v += accelAt(s, h, v, { ...LEVEL, ...ctl }) * DT;
  return v / soundSpeed(h);
}
// seconds for a full circle at full pull, starting from cruise speed
function circle(s, h, ctl) {
  let v = s.cruise * soundSpeed(h), a = 0, t = 0;
  for (; a < 2 * Math.PI && t < 90; t += DT) { a += turnRate(s, v) * DT; v += accelAt(s, h, v, { ...LEVEL, pull: 1, ...ctl }) * DT; }
  return t;
}

const REAL = { // Mach at sea level, Mach up high
  sparrow: [1.02, 1.64], kite: [1.13, 2.2], kestrel: [1.2, 2.05], javelin: [1.06, 2.05], bulldog: [0.6, 0.67], spook: [1.19, 2.23], tempest: [1.2, 2.34], fulmar: [1.22, 2.25],
  rapier: [1.15, 2.0], aquila: [1.2, 2.5], oasis: [1.2, 2.2], stormbird: [1.06, 1.8], cobra: [1.13, 2.25], cyclone: [1.25, 2.35], squall: [1.13, 1.8], bolt: [1.06, 1.6], gambit: [1.1, 1.8],
  wraith: [1.21, 2.25], spectre: [1.13, 2.0], seraph: [1.15, 2.0], widow: [1.2, 2.2], phantasm: [1.2, 2.3],
};
const SUPERCRUISE = { rapier: 1.2, cobra: 1.1, cyclone: 1.5, squall: 1.4, wraith: 1.82, spectre: 1.3, seraph: 1.3, widow: 1.6, phantasm: 1.7 };

test('every jet has a real figure to match', () => { assert.deepEqual(JETS.map((j) => j.id).sort(), Object.keys(REAL).sort()); });

test('a fully upgraded jet reaches its real top speed, low and high', () => {
  for (const id in REAL) { near(topMach(at(id, 5), 0), REAL[id][0], 1e-9, id); near(topMach(at(id, 5), 11000), REAL[id][1], 1e-9, id); }
});

test('a stock jet reaches five sixths of it, and each engine level adds speed', () => {
  near(topMach(at('wraith', 0), 11000), 2.25 / 1.2, 1e-9);
  for (const id in REAL) for (let l = 0; l < 5; l++) assert.ok(topMach(at(id, l + 1), 9000) > topMach(at(id, l), 9000), id);
});

test('supercruise needs engine level 5 and a jet that really has it', () => {
  for (const j of JETS) for (let l = 0; l <= 5; l++) assert.equal(at(j.id, l).sc, l === 5 ? SUPERCRUISE[j.id] || 0 : 0, `${j.id} level ${l}`);
});

test('the afterburner bar is long enough to reach the top speed up high', () => {
  for (const id of ['wraith', 'aquila', 'spook', 'kite', 'sparrow']) {
    const s = at(id, 5), top = topMach(s, 11000), m = straight(s, 11000, 0.85, s.fuel, { ab: true });
    assert.ok(m > 0.97 * top, `${id}: Mach ${m.toFixed(2)} of ${top} after ${s.fuel}s`);
    assert.ok(m <= top + 1e-6, `${id} overshoots`);
  }
});

test('the F-22 stays at Mach 1.82 without afterburner, the F-16 drops below Mach 1', () => {
  near(straight(at('wraith', 5), 11000, 1.3, 150), 1.82, 0.02, 'from below');
  near(straight(at('wraith', 5), 11000, 2.2, 150), 1.82, 0.02, 'from above');
  assert.ok(straight(at('kestrel', 5), 11000, 1.8, 60) < 1);
  assert.ok(straight(at('wraith', 4), 11000, 1.8, 60) < 1, 'not before engine level 5');
});

test('supercruise ends when the pilot brakes or pulls hard, and has to be earned again with the afterburner', () => {
  const s = at('wraith', 5);
  assert.ok(straight(s, 3000, 1.2, 12, { brake: true }) < 1);
  let v = 1.15 * soundSpeed(3000); for (let t = 0; t < 14; t += DT) v += accelAt(s, 3000, v, { ...LEVEL, pull: 1 }) * DT;
  assert.ok(v < soundSpeed(3000), 'a hard turn costs the speed');
  near(straight(s, 11000, 0.95, 150), s.cruise, 0.02, 'below Mach 1 it settles at cruise');
});

test('supercruise works close to the ground too, only slower', () => {
  const s = at('wraith', 5); assert.ok(superMach(s, 1000) > 1.05 && superMach(s, 1000) < 1.3); assert.ok(straight(s, 1000, 1.15, 60) > 1.03);
});

test('a manual throttle gives the same top speed, and less throttle gives less speed', () => {
  const s = at('kestrel', 5);
  near(straight(s, 11000, 1.9, 90, { ab: true, throttle: 1 }), 2.05, 0.02);
  const m = [0, 0.3, 0.72, 1].map((throttle) => straight(s, 2000, 0.8, 120, { throttle }));
  for (let i = 0; i < 3; i++) assert.ok(m[i] < m[i + 1] - 0.03, m.join(' '));
  assert.ok(m[3] < 1, 'full throttle without afterburner stays subsonic');
});

test('turning is best at the corner speed and gets worse faster and slower', () => {
  for (const j of JETS) { const s = at(j.id, 5); near(turnRate(s, s.corner), s.turn, 1e-9, j.id);
    for (const k of [0.5, 0.8, 1.2, 1.6, 2.5, 3.5]) assert.ok(turnRate(s, s.corner * k) < s.turn, `${j.id} at ${k}`); assert.ok(turnRate(s, 2 * s.corner) < 0.65 * s.turn); }
});

test('full circles take about 12 s in the best jets and about 18 s in the heavy ones', () => {
  const ab = { ab: true };
  assert.ok(circle(at('wraith', 5), 2000, ab) > 11.5 && circle(at('wraith', 5), 2000, ab) < 14.5, `F-22 ${circle(at('wraith', 5), 2000, ab)}`);
  for (const id of ['spook', 'tempest', 'javelin', 'kite']) { const t = circle(at(id, 5), 2000, ab); assert.ok(t > 15.5 && t < 20.5, `${id} ${t}`); }
  assert.ok(circle(at('sparrow', 0), 2000, ab) < 21, `stock F-5 ${circle(at('sparrow', 0), 2000, ab)}`);
});

test('a hard turn costs speed, and the afterburner holds more of it', () => {
  const s = at('fulmar', 3), h = 2000, after = (ctl) => { let v = s.cruise * soundSpeed(h); for (let t = 0; t < 15; t += DT) v += accelAt(s, h, v, { ...LEVEL, pull: 1, ...ctl }) * DT; return v; };
  const dry = after({}), wet = after({ ab: true }), start = s.cruise * soundSpeed(h);
  assert.ok(dry < 0.75 * start, `dry ${dry}`); assert.ok(wet > dry + 20, `wet ${wet} dry ${dry}`);
});

test('climbing costs speed, diving gains it, the brake slows down', () => {
  const s = at('aquila', 3), a = (c) => accelAt(s, 3000, 250, { ...LEVEL, ...c });
  assert.ok(a({ climb: 0.7 }) < a({}) - 5); assert.ok(a({ climb: -0.7 }) > a({}) + 5); assert.ok(a({ brake: true }) < a({}) - 12);
});

test('no jet ever produces a broken number', () => {
  for (const j of JETS) for (const l of [0, 3, 5]) { const s = at(j.id, l);
    for (const k of ['maxSpeed', 'accel', 'turn', 'roll', 'corner', 'stall', 'fuel', 'cruise', 'gmax', 'hp']) assert.ok(s[k] > 0, `${j.id} ${k}`);
    for (let h = 0; h <= 15000; h += 2500) for (let v = 60; v <= 800; v += 74) for (const ab of [false, true]) for (const brake of [false, true]) {
      const a = accelAt(s, h, v, { ab, brake, throttle: 0.5, pull: 1, climb: 0.5 }); assert.ok(Number.isFinite(a) && Math.abs(a) < 160, `${j.id} ${h} ${v} ${a}`); assert.ok(turnRate(s, v) > 0);
    }
    for (const b of Object.values(statBars(j, { engine: l }))) assert.ok(b >= 0 && b <= 1, `${j.id} bar ${b}`);
  }
});

test('hit points and the other upgrades work as before', () => {
  assert.equal(computeStats(JET_BY_ID.kestrel, {}).hp, 192); const s = at('kestrel', 5); near(s.gunDmg, 1.3, 1e-9); near(s.lockRange, 1.25, 1e-9); near(s.lockTime, 0.65, 1e-9);
});

test('the hangar page tells what the engine upgrade unlocks for this jet', () => {
  const engine = UPGRADES.find((u) => u.id === 'engine'), text = (id) => upgradeText(engine, JET_BY_ID[id]);
  assert.match(text('wraith'), /Mach 2\.25/); assert.match(text('wraith'), /supercruise at Mach 1\.82/i);
  assert.match(text('kestrel'), /Mach 2\.05/); assert.doesNotMatch(text('kestrel'), /supercruise/i);
  for (const u of UPGRADES) assert.ok(upgradeText(u, JET_BY_ID.kestrel).length > 10, u.id);
});

test('the full circle time shown in the hangar is the one the jet really flies', () => {
  for (const id of ['wraith', 'spook', 'sparrow']) for (const l of [0, 5]) near(circleTime(at(id, l)), circle(at(id, l), 2000, { ab: true }), 0.15, id);
});
