// Secret combinations: arrow keys on PC, the same moves swiped on a phone.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { COMBOS, ComboReader, arrows } from '../src/cheats.js';
import { PROMO_CODES } from '../src/data.js';

// every false start of one or two moves, and a few longer ones
const M = [...'UDLR'], JUNK = [...M, ...M.flatMap((a) => M.map((b) => a + b)), 'DDD', 'LURD'];
const enter = (r, combo, t = 0, gap = 300) => { let hit = null; for (const d of combo) hit = r.push(d, (t += gap)) || hit; return hit; };

test('every cheat has a combination of 6 to 8 moves', () => {
  assert.deepEqual(Object.keys(COMBOS).sort(), Object.keys(PROMO_CODES).sort());
  for (const [code, c] of Object.entries(COMBOS)) { assert.match(c, /^[UDLR]{6,8}$/, code); assert.ok((c.match(/[UD]/g) || []).length >= 2, `${code}: turning the hangar jet left and right must not trigger it`); }
});

test('no combination contains another one', () => {
  for (const [a, x] of Object.entries(COMBOS)) for (const [b, y] of Object.entries(COMBOS)) if (a !== b) assert.ok(!x.includes(y), `${a} contains ${b}`);
});

test('each combination is recognised on its last move, not earlier', () => {
  for (const [code, c] of Object.entries(COMBOS)) { const r = new ComboReader(); assert.equal(enter(r, c.slice(0, -1)), null, code); assert.equal(r.push(c.at(-1), 300 * c.length), code); }
});

test('a false start does not matter', () => {
  for (const [code, c] of Object.entries(COMBOS)) for (const junk of JUNK) { const r = new ComboReader(); let hit = null, t = 0; for (const d of junk + c) { const h = r.push(d, (t += 250)); if (h) hit = h; } assert.equal(hit, code, `${junk}+${c}`); }
});

test('a pause longer than two and a half seconds starts over', () => {
  const r = new ComboReader(), c = COMBOS.IRONHIDE; let t = 0;
  for (const d of c.slice(0, 3)) r.push(d, (t += 300)); t += 2600; let hit = null; for (const d of c.slice(3)) hit = r.push(d, (t += 300)) || hit;
  assert.equal(hit, null); assert.equal(enter(r, c, t + 5000), 'IRONHIDE');
});

test('the same cheat can be entered twice in a row, to switch it off again', () => {
  const r = new ComboReader(); assert.equal(enter(r, COMBOS.WINCHESTER), 'WINCHESTER'); assert.equal(enter(r, COMBOS.WINCHESTER, 4000), 'WINCHESTER');
});

test('the words still work when typed on a keyboard', () => {
  const r = new ComboReader(); let hit = null, t = 0; for (const ch of 'xxallJets') hit = r.type(ch, (t += 150)) || hit; assert.equal(hit, 'ALLJETS');
  hit = null; for (const ch of 'bonus50k') hit = r.type(ch, (t += 150)) || hit; assert.equal(hit, 'BONUS50K');
});

test('arrows() shows a combination the way a player would read it', () => { assert.equal(arrows('UDLR'), '↑ ↓ ← →'); });

test('NOCHEATS switches everything off in the running game too', () => {
  const s = { cheats: { god: true, allJets: true } }, live = s.cheats; PROMO_CODES.NOCHEATS.apply(s); assert.equal(s.cheats, live); assert.deepEqual(Object.keys(live), []);
});
