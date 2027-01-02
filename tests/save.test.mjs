// Progress is kept in the browser and, in the Mac app, also in a file of the app's own: whichever is newer wins.
import { test, beforeEach } from 'node:test';
import assert from 'node:assert/strict';
const mem = {}; globalThis.localStorage = { getItem: (k) => (k in mem ? mem[k] : null), setItem: (k, v) => { mem[k] = String(v); }, removeItem: (k) => delete mem[k] };
const { save } = await import('../src/save.js'); const KEY = 'skytalon_save_v1';
beforeEach(() => { delete mem[KEY]; delete globalThis.__appSave; delete globalThis.webkit; save.load(); });
test('without the app everything stays as it was', () => { save.s.credits = 777; save.store(); save.s.credits = 1; save.load(); assert.equal(save.s.credits, 777); });
test('every save also goes to the app', () => { const got = []; globalThis.webkit = { messageHandlers: { save: { postMessage: (t) => got.push(t) } } }; save.s.credits = 4321; save.store(); assert.equal(got.length, 1); assert.equal(JSON.parse(got[0]).credits, 4321); });
test('a browser memory that was wiped comes back from the app', () => { save.s.credits = 5000; save.s.campaign.c1 = 3; save.store(); const copy = JSON.parse(mem[KEY]); save.reset(); delete mem[KEY]; globalThis.__appSave = copy; save.load(); assert.equal(save.s.credits, 5000); assert.equal(save.s.campaign.c1, 3); });
test('the newer of the two wins', () => { save.s.credits = 100; save.store(); const older = JSON.parse(mem[KEY]); save.s.credits = 200; save.store(); globalThis.__appSave = older; save.load(); assert.equal(save.s.credits, 200); const newer = JSON.parse(mem[KEY]); newer.credits = 300; newer.n += 5; globalThis.__appSave = newer; save.load(); assert.equal(save.s.credits, 300); });
test('a damaged browser memory falls back to the app', () => { save.s.credits = 900; save.store(); const copy = JSON.parse(mem[KEY]); save.reset(); globalThis.__appSave = copy; mem[KEY] = '{broken'; save.load(); assert.equal(save.s.credits, 900); });
test('old saves without a counter still load', () => { mem[KEY] = JSON.stringify({ credits: 4200, jets: { sparrow: { up: {} } }, settings: { quality: 0 } }); save.load(); assert.equal(save.s.credits, 4200); assert.equal(save.s.settings.quality, 0); assert.equal(save.s.settings.view, 'chase'); });
