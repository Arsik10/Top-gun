// The cockpit is derived from each airframe: the eye sits inside the canopy, sees over the nose, and the instruments fit between the walls.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { AF } from '../src/airframes.js';
import { JETS } from '../src/data.js';
import { cockpitFor, panelData } from '../src/cockpit.js';
import { loftOf, bodyRows } from '../src/jetbuild.js';

const at = (rows, s) => { let i = 0; while (i < rows.length - 2 && s > rows[i + 1][0]) i++; const a = rows[i], b = rows[i + 1], t = Math.min(1, Math.max(0, (s - a[0]) / (b[0] - a[0]))); return a.map((v, k) => v + (b[k] - v) * t); };
test('every jet has a cockpit of its own', () => {
  for (const j of JETS) { const c = cockpitFor(j.id), q = at(AF[j.id].canopy, c.s); assert.ok(['dials', 'mixed', 'glass'].includes(c.family), j.id); assert.ok(['centre', 'side'].includes(c.stick));
    assert.ok(c.eye[1] > q[1] + 0.12, `${j.id}: eye above the sill`); assert.ok(c.eye[1] < q[1] + q[3] - 0.06, `${j.id}: room above the head ${(q[1] + q[3] - c.eye[1]).toFixed(2)}`); assert.ok(c.half > 0.24 && c.half < 0.6, `${j.id}: ${c.half}`); }
});
test('the pilot can see over the nose', () => { // at least 4 degrees down over the fuselage ahead; the MiG-21 has hardly more
  for (const j of JETS) { const c = cockpitFor(j.id), bf = loftOf(bodyRows(AF[j.id].body)); let worst = 90; for (let s = 0.3; s < AF[j.id].canopy[0][0]; s += 0.2) { const b = bf(s); worst = Math.min(worst, (Math.atan2(c.eye[1] - (b[1] + b[3]), c.s - s) * 180) / Math.PI); } assert.ok(worst > 4, `${j.id}: ${worst.toFixed(1)} degrees`); }
});
test('the three families are all in use', () => { const n = {}; for (const j of JETS) n[cockpitFor(j.id).family] = (n[cockpitFor(j.id).family] || 0) + 1; assert.ok(n.dials >= 3 && n.mixed >= 6 && n.glass >= 4, JSON.stringify(n)); });
test('instruments get real numbers', () => {
  const V = (x, y, z) => ({ x, y, z }), p = { pos: V(0, 2500, 0), fwd: V(0, 0.5, -Math.sqrt(0.75)), up: V(0, 1, 0), right: V(1, 0, 0), speed: 250, mach: 0.75, gload: 3, throttle: 0.8, ab: true, hp: 50, maxHp: 100, flares: 4, slots: [{ def: { short: 'IR' }, count: 2 }], slot: 0, gun: { heat: 0.3, over: false }, target: null, incoming: 0, threat: null, team: 0 };
  const d = panelData({ player: p, world: { surfaceAt: () => 400 }, aircraft: [p, { alive: true, team: 1, pos: V(1000, 2500, -3000), fwd: V(0, 0, 1) }], grounds: [], boost: 0.5, navPoint: null, cheats: {} });
  assert.equal(Math.round(d.kmh), 900); assert.equal(Math.round(d.alt), 2500); assert.equal(Math.round(d.agl), 2100); assert.ok(Math.abs(d.pitch - 30) < 0.5); assert.ok(Math.abs(d.hdg) < 0.5 || Math.abs(d.hdg - 360) < 0.5); assert.equal(d.hull, 0.5); assert.equal(d.blips.length, 1); assert.ok(d.blips[0].x > 0 && d.blips[0].y > 0, 'right and ahead'); assert.ok(Object.values(d).every((v) => typeof v !== 'number' || Number.isFinite(v)));
});
