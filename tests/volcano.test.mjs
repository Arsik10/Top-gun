// The dead volcano at the end of the gorge and the radar roof over it.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { CRATER as C, volcano, roofAt, gorgeDepth } from '../src/volcano.js';

const canyonCenter = (z) => 1500 * Math.sin(z / 2700) + 600 * Math.sin(z / 950 + 1.3);
const at = (r, a) => [C.x + Math.sin(a) * r, C.z + Math.cos(a) * r]; // a = 0 is the side the gorge comes from
const all = Array.from({ length: 72 }, (_, i) => (i / 72) * 2 * Math.PI), PLATEAU = 950;

test('the crater sits where the gorge leads', () => { assert.ok(Math.abs(C.x - canyonCenter(C.z)) < 1); });

test('the crater floor is flat enough to build on', () => {
  for (const a of all) for (const r of [0, 150, 300, 500]) assert.ok(Math.abs(volcano(...at(r, a), PLATEAU) - C.floor) < 2, `${r} m`);
});

test('the rim is a ragged ring high above floor and plateau', () => {
  const h = all.map((a) => Math.max(...Array.from({ length: 21 }, (_, i) => volcano(...at(C.rimR - 400 + i * 40, a), PLATEAU))));
  assert.ok(Math.min(...h) > C.rim - 110 && Math.max(...h) < C.rim + 130, `${Math.min(...h)} to ${Math.max(...h)}`); assert.ok(Math.max(...h) - Math.min(...h) > 40, 'not a perfect bowl');
  assert.ok(Math.min(...h) - C.floor > 1000);
});

test('the flank falls away to the plateau, steeper towards the rim', () => {
  for (const a of all) { const s = (r) => (volcano(...at(r, a), PLATEAU) - volcano(...at(r + 200, a), PLATEAU)) / 200;
    assert.ok(volcano(...at(C.outR - 30, a), PLATEAU) < PLATEAU + 60); assert.ok(s(C.rimR + 250) > s(C.outR - 500), 'a cone, not a mound'); }
  assert.equal(volcano(...at(C.outR + 10, 1), PLATEAU), null, 'nothing outside');
});

test('the gorge stays open until the foot and then climbs out gently enough to follow', () => {
  assert.equal(gorgeDepth(...at(5400, 0)), 1); assert.equal(gorgeDepth(...at(C.outR - 800, 0)), 0);
  const h = (r) => { const p = at(r, 0), d = gorgeDepth(...p), v = volcano(...p, PLATEAU), plain = v === null ? PLATEAU : v; return plain + (80 - plain) * d; };
  let steep = 0; for (let r = C.rimR; r < 5600; r += 20) steep = Math.max(steep, Math.atan((h(r) - h(r + 20)) / 20)); assert.ok(steep < (37 * Math.PI) / 180, `${((steep * 180) / Math.PI).toFixed(0)} degrees`);
});

test('the radar roof is low over the gorge and clears the rim by a little', () => {
  for (const z of [15000, 5000, -3000, -7000]) assert.equal(roofAt(canyonCenter(z), z), 820);
  for (const a of all) for (const r of [0, 1000, C.rimR]) { const roof = roofAt(...at(r, a)); assert.ok(roof >= C.rim + 200 && roof <= C.rim + 420, `${roof}`); }
  for (let r = C.rimR; r < 5400; r += 50) { const p = at(r, 0), d = gorgeDepth(...p), v = volcano(...p, PLATEAU), plain = v === null ? PLATEAU : v, ground = plain + (80 - plain) * d; assert.ok(roofAt(...p) > ground + 190, `no room between ground and roof at ${r} m: ${roofAt(...p).toFixed(0)} over ${ground.toFixed(0)}`); }
});
