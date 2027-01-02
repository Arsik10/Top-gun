// What travels between two players: compact state packets, and events that must arrive exactly once.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { encodeState, decodeState, Reliable } from '../src/wire.js';

let seed = 5; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const quat = () => { const q = [rnd() - 0.5, rnd() - 0.5, rnd() - 0.5, rnd() - 0.5], l = Math.hypot(...q); return q.map((v) => v / l); };
const craft = (i) => ({ id: 1 + i * 7, x: (rnd() - 0.5) * 70000, y: rnd() * 18000, z: (rnd() - 0.5) * 70000, q: quat(), bank: (rnd() - 0.5) * 6.28, speed: rnd() * 700, hp: rnd(), pull: rnd() * 2 - 1, ab: rnd() > 0.5, gun: rnd() > 0.5, brake: rnd() > 0.5, god: false });
const shot = (i) => ({ id: 1 + i, x: 100 * i, y: 2000, z: -50, d: quat().slice(0, 3).map((v, _, a) => v / Math.hypot(...a)), to: i * 3, kind: i % 5 });
const packet = (n = 9, m = 4, events = [[4, { k: 'radio', t: 'Missile — launch! “Écho”' }], [5, { k: 'kill', i: 12 }]]) => ({ epoch: 3, seq: 60000, ack: 77, time: 123456, craft: Array.from({ length: n }, (_, i) => craft(i)), shots: Array.from({ length: m }, (_, i) => shot(i)), events });

test('a state packet survives the trip', () => {
  const a = packet(), b = decodeState(encodeState(a)); assert.ok(b); for (const k of ['epoch', 'seq', 'ack', 'time']) assert.equal(b[k], a[k], k);
  assert.equal(b.craft.length, 9); assert.equal(b.shots.length, 4); assert.deepEqual(b.events, a.events);
  a.craft.forEach((c, i) => { const d = b.craft[i]; assert.equal(d.id, c.id); for (const k of ['x', 'y', 'z']) assert.ok(Math.abs(d[k] - c[k]) < 0.01, k); const dot = Math.abs(c.q.reduce((s, v, j) => s + v * d.q[j], 0)); assert.ok(2 * Math.acos(Math.min(1, dot)) < 0.01); assert.ok(Math.abs(d.bank - c.bank) < 0.001 && Math.abs(d.speed - c.speed) < 0.05 && Math.abs(d.hp - c.hp) < 0.01 && Math.abs(d.pull - c.pull) < 0.02); for (const k of ['ab', 'gun', 'brake', 'god']) assert.equal(d[k], c[k], k); });
  a.shots.forEach((c, i) => { const d = b.shots[i]; assert.deepEqual([d.id, d.to, d.kind], [c.id, c.to, c.kind]); assert.ok(Math.hypot(d.d[0] - c.d[0], d.d[1] - c.d[1], d.d[2] - c.d[2]) < 0.03); });
});

test('a full battle fits comfortably into one packet', () => { assert.ok(encodeState(packet(16, 10, [])).length < 800, `${encodeState(packet(16, 10, [])).length} bytes`); });

test('garbage is refused, never thrown', () => {
  const good = encodeState(packet());
  for (let n = 0; n < good.length; n += 3) assert.equal(decodeState(good.slice(0, n)), null, `cut at ${n}`);
  for (let k = 0; k < 400; k++) { const b = new Uint8Array(Math.floor(rnd() * 300)); for (let i = 0; i < b.length; i++) b[i] = rnd() * 256; if (k % 2 && b.length) b[0] = good[0]; const r = decodeState(b); assert.ok(r === null || Array.isArray(r.craft)); }
  for (let k = 0; k < 400; k++) { const b = good.slice(); for (let j = 0; j < 4; j++) b[Math.floor(rnd() * b.length)] = rnd() * 256; const r = decodeState(b); if (r) for (const c of r.craft) assert.ok([c.x, c.y, c.z, c.speed, c.bank, ...c.q].every(Number.isFinite)); }
  assert.equal(decodeState(null), null); assert.equal(decodeState(new Uint8Array(20000)), null, 'oversized');
});

// two ends with a bad line in between
function line({ loss = 0, dup = 0, shuffle = 0, rounds = 400, each = 1 }) {
  const a = new Reliable(), b = new Reliable(), got = [], sent = []; let n = 0, wire = [], back = [];
  for (let t = 0; t < rounds; t++) {
    const now = t * 80; if (t < rounds * 0.6) for (let i = 0; i < each; i++) { const e = { k: 'e', n: n++ }; sent.push(e.n); a.push(e); }
    const p = { ack: 0, ev: a.pack(now, 3000) }; if (rnd() > loss) wire.push([t + 2 + (rnd() < shuffle ? 3 : 0), p]); if (rnd() < dup) wire.push([t + 4, p]); if (rnd() > loss) back.push([t + 2, b.got]);
    for (const [at, q] of wire.filter((w) => w[0] <= t)) for (const e of b.take(JSON.parse(JSON.stringify(q.ev)))) got.push(e.n); wire = wire.filter((w) => w[0] > t);
    for (const [, k] of back.filter((w) => w[0] <= t)) a.ack(k); back = back.filter((w) => w[0] > t);
  } return { got, sent, left: a.pack(1e9, 3000).length };
}
test('events arrive once and in order on a clean line', () => { const r = line({}); assert.deepEqual(r.got, r.sent); assert.equal(r.left, 0); });
test('and with 30 % loss, duplicates and reordering', () => { const r = line({ loss: 0.3, dup: 0.2, shuffle: 0.3 }); assert.deepEqual(r.got, r.sent); assert.equal(r.left, 0); });
test('a burst is spread over several packets of limited size', () => {
  const a = new Reliable(); for (let i = 0; i < 120; i++) a.push({ k: 'spawn', i, n: 'Bandit number ' + i, x: 1234.5, z: -9876.5 }); const first = a.pack(0, 3000); assert.ok(JSON.stringify(first).length <= 3000 && first.length > 20);
  const second = a.pack(10, 3000); assert.ok(second.length && second[0][0] === first.at(-1)[0] + 1, 'goes on where it stopped instead of repeating at once'); const r = line({ each: 9, rounds: 300 }); assert.deepEqual(r.got, r.sent);
});
test('unconfirmed events are repeated after a moment, not in every packet', () => { const a = new Reliable(); a.push({ k: 'x' }); assert.equal(a.pack(0, 999).length, 1); assert.equal(a.pack(80, 999).length, 0); assert.equal(a.pack(400, 999).length, 1); a.ack(1); assert.equal(a.pack(9999, 999).length, 0); });
test('nonsense events are ignored', () => { const b = new Reliable(); assert.deepEqual(b.take(null), []); assert.deepEqual(b.take([[1], ['x', {}], [1, null], [2, 5], [-3, {}], [1e9, { k: 'far' }]]), []); assert.deepEqual(b.take([[1, { k: 'ok' }]]).map((e) => e.k), ['ok']); });
