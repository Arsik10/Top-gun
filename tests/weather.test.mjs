// Every mission has a fitting sky: nobody starts inside a cloud, ground targets can be seen from above, and there is real night.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { CAMPAIGN, SPECIAL, MODES, buildMode } from '../src/missions.js';
import { setDeck } from '../src/clouds.js';
import { TIMES } from '../src/gfx.js';

const D = { tier: 3, skill: 0.5 }, ops = SPECIAL.flatMap((s) => s.sides.map((x) => x.make(D))), all = [...CAMPAIGN, ...ops], LOW = { islands: 1900, desert: 1200, mountains: 2700, canyon: 1700 };
const air = (m) => /Air Superiority|VIP|Bomber Intercept|Survival|Free/.test(m.type), deck = (m) => { const c = setDeck(m.sky, 0); return { ...c, top: c.base + c.thick }; };
const fits = (m) => {
  const d = deck(m), y = m.start.y, n = `${m.id} ${m.name}`; assert.ok(TIMES[m.tod || 'day'], `${n}: unknown time ${m.tod}`); assert.ok(d.cover >= 0 && d.cover <= 1 && d.thick >= 500, n);
  assert.ok(y < d.base - 250 || y > d.top + 600, `${n}: starts at ${y} m, clouds from ${d.base} to ${d.top} m`);
  if (!air(m) && y > d.base) assert.ok(d.cover <= 0.3, `${n}: clouds hide the ground targets`); if (!air(m) && y < d.base && d.cover < 0.8) assert.ok(d.cover <= 0.55, n);
  if (d.cover >= 0.8 && y < d.base) assert.equal(m.tod, 'overcast', `${n}: under a closed ceiling it is grey`);
};
test('campaign and special operations', () => all.forEach(fits));
test('battle modes, whatever is drawn', () => { for (const m of MODES) for (let i = 0; i < 150; i++) fits(buildMode(m.id, 'normal', 2)); });
test('battle modes obey the chosen place, time and clouds', () => {
  for (const map of ['islands', 'desert', 'mountains']) for (const tod of Object.keys(TIMES)) for (const clouds of ['few', 'some', 'sea']) for (const id of ['team', 'assault', 'free']) { const m = buildMode(id, 'normal', 2, { map, tod, clouds }), d = deck(m); assert.equal(m.map, map); assert.equal(m.tod, tod); fits(m); if (clouds === 'few') assert.ok(d.cover <= 0.3); if (clouds === 'sea' && id !== 'assault') assert.ok(d.cover >= 0.8, `${id} ${tod}`); }
});
test('both sides of an operation fly under the same sky', () => { for (const s of SPECIAL) { const [a, b] = s.sides.map((x) => x.make(D)); assert.deepEqual([a.map, a.tod, a.sky], [b.map, b.tod, b.sky], s.id); } });
test('there is night, last light, grey weather and a sea of clouds', () => {
  const t = (k) => all.filter((m) => m.tod === k).length; assert.ok(t('night') >= 4, `night: ${t('night')}`); assert.ok(t('ember') >= 2); assert.ok(t('overcast') >= 2); assert.ok(all.filter((m) => { const d = deck(m); return d.cover >= 0.8 && m.start.y > d.top; }).length >= 6);
  assert.equal(CAMPAIGN[0].tod, 'dawn'); const d = deck(CAMPAIGN[0]); assert.ok(d.cover >= 0.8 && CAMPAIGN[0].start.y > d.top, 'the first mission opens above the clouds');
});
test('clouds stand clear of the ground where people fly low', () => { for (const m of CAMPAIGN) { const d = deck(m); if (m.start.y < d.base) assert.ok(d.base > LOW[m.map], `${m.id}: ${d.base}`); } });
