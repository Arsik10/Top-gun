// Lamps sit where the aircraft ends, red on the left, green on the right, and blink as they should.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { AF } from '../src/airframes.js';
import { lampSpots, lampGlow, LAMP } from '../src/lights.js';
import { TIMES } from '../src/gfx.js';

test('every aircraft has lamps at its edges', () => {
  for (const id of Object.keys(AF)) {
    const a = AF[id], { pos, kind } = lampSpots(id), w = (a.swing || {}).st || a.wing, tip = w[w.length - 1], at = (k) => kind.findIndex((q) => q === k); assert.ok(kind.length >= 6, id);
    const red = at(LAMP.red) * 3, green = at(LAMP.green) * 3; assert.ok(pos[red] < -tip[0] + 0.3 && pos[green] > tip[0] - 0.3, id + ' red left, green right'); for (let i = 0; i < pos.length; i += 3) assert.ok(Math.abs(pos[i + 2]) <= a.L / 2 + 0.6 && Number.isFinite(pos[i + 1]), id);
  }
});
test('position lights burn steadily, beacon and strobes blink', () => {
  const run = (k) => { const v = []; for (let t = 0; t < 4; t += 0.02) v.push(lampGlow(k, t, 0.3)); return v; }, red = run(LAMP.red), st = run(LAMP.strobe), be = run(LAMP.beacon);
  assert.ok(Math.min(...red) > 0.9); assert.ok(Math.min(...st) === 0 && Math.max(...st) > 1 && st.filter((v) => v > 0).length / st.length < 0.2); assert.ok(Math.min(...be) < 0.05 && Math.max(...be) > 0.9);
});
test('it is dark at night and not by day', () => { assert.equal(TIMES.night.dark, 1); assert.ok(TIMES.day.dark < 0.05 && TIMES.dusk.dark > 0.4 && TIMES.ember.dark > TIMES.dusk.dark && TIMES.dawn.dark > 0.2); });
