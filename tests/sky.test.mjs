// Times of day: complete, usable by every mission, and told apart by the film look.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { TIMES, LOOK_IDS, filmExposure, setGfx, sunLight } from '../src/gfx.js';
import { CAMPAIGN, SPECIAL, buildSpecial } from '../src/missions.js';

test('every time of day is complete', () => {
  for (const id of ['day', 'dawn', 'dusk', 'ember', 'overcast', 'night']) {
    const t = TIMES[id]; assert.ok(t, id); assert.ok(Math.abs(Math.hypot(...t.dir) - 1) < 1e-6 && t.dir[1] > 0, id + ' light comes from above');
    for (const k of ['gain', 'sun', 'haze', 'mie', 'grey', 'exp', 'sat', 'con', 'palK', 'lum', 'amb']) assert.equal(typeof t[k], 'number', `${id}.${k}`);
    assert.equal(t.pal.length, 5); assert.ok(t.pal.every((c) => Number.isInteger(c))); assert.equal(t.cir.length, 3); assert.equal(t.lift.length, 3); assert.equal(t.gainC.length, 3);
    const c = sunLight(t); assert.ok(c.every((v) => Number.isFinite(v) && v >= 0 && v <= 1.2), `${id} ${c}`);
  }
});
test('the light gets warmer as the sun sinks, and the moon is cold and dim', () => {
  const r = (id) => { const c = sunLight(TIMES[id]); return c[0] / c[2]; }; assert.ok(r('day') < r('dawn') && r('dawn') < r('ember') && r('dusk') < r('ember')); const m = sunLight(TIMES.night); assert.ok(m[2] >= m[0] && Math.max(...m) < 0.5);
});
test('each time has its own film look', () => { setGfx({ quality: 1 }); const e = LOOK_IDS.map((id) => Math.floor(filmExposure(id) / 10)); assert.equal(new Set(e).size, LOOK_IDS.length); assert.ok(LOOK_IDS.every((id) => { const x = filmExposure(id) % 10; return x > 0.3 && x < 3; })); });
test('missions only use times that exist', () => { for (const m of CAMPAIGN) assert.ok(TIMES[m.tod || 'day'], m.id); for (const s of SPECIAL) for (const side of [0, 1]) assert.ok(TIMES[buildSpecial(s.id, side, 'veteran', 3).tod || 'day'], s.id); });
