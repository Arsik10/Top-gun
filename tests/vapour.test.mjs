// When a jet shows vapour: hard turns in moist air, a cone around Mach 1, trails where it is cold.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { wingVapour, coneVapour, contrail, moist } from '../src/vapour.js';
test('wing vapour needs a hard turn and moist air', () => {
  assert.equal(wingVapour(1, 250, 1000), 0); assert.ok(wingVapour(4, 250, 1000) < 0.15); assert.ok(wingVapour(8, 260, 1000) > 0.6); assert.ok(wingVapour(8, 260, 11000) < 0.25, 'dry up high'); assert.ok(wingVapour(8, 90, 1000) < wingVapour(8, 260, 1000), 'needs speed'); assert.ok(wingVapour(12, 400, 0) <= 1);
});
test('the cone stands only around Mach 1', () => { assert.ok(coneVapour(1.0, 1500) > 0.8); assert.ok(coneVapour(0.9, 1500) < 0.05 && coneVapour(1.12, 1500) < 0.05); assert.ok(coneVapour(1.0, 13000) < coneVapour(1.0, 1500)); });
test('contrails only in the cold', () => { assert.equal(contrail(3000), 0); assert.ok(contrail(9500) > 0.8); });
test('the air is moist below and dry above', () => { let p = 2; for (let y = 0; y < 15000; y += 500) { const m = moist(y); assert.ok(m <= p + 1e-9 && m >= 0 && m <= 1); p = m; } });
