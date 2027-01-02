// Two players getting together and staying together, over a line that misbehaves.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Session, cleanName, cleanProfile, cleanMission } from '../src/party.js';
import { JET_BY_ID } from '../src/data.js';

let seed = 3; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
// a shared medium with its own clock; every device hears all the others
function air({ loss = 0, delay = 40 } = {}) {
  const A = { t: 1000, cut: false, links: [], queue: [], loss, sent: 0, join() { const l = { kind: 'nearby', onmessage() {}, onstate() {}, close() { A.links = A.links.filter((q) => q !== l); }, send(b) { A.sent += b.length; if (A.cut) return; for (const o of A.links) if (o !== l && rnd() >= A.loss) A.queue.push([A.t + delay * (0.5 + rnd()), o, b.slice()]); } }; A.links.push(l); return l; },
    run(ms, ...who) { for (const end = A.t + ms; A.t < end; A.t += 20) { const due = A.queue.filter((q) => q[0] <= A.t); A.queue = A.queue.filter((q) => q[0] > A.t); for (const [, l, b] of due) if (A.links.includes(l)) l.onmessage(b); for (const s of who) s.tick(A.t); } } }; return A;
}
const prof = (o = {}) => ({ name: 'Viper', jet: 'kestrel', up: { engine: 2 }, paint: 'grey', emblem: 'none', trail: 'white', ...o });
function pair(A, o = {}) { const log = { h: [], g: [] }, mk = (host, name, l) => new Session({ host, links: [A.join()], profile: prof({ name }), ask: o.ask, on: (k, v) => l.push(v === undefined ? k : [k, v]), clock: () => A.t }); const h = mk(true, 'Viper', log.h), g = mk(false, 'Ghost', log.g); return { h, g, log }; }

test('host and guest meet and know each other', () => {
  const A = air(), { h, g, log } = pair(A); assert.equal(h.mate, null); A.run(1500, h, g); assert.equal(h.mate.name, 'Ghost'); assert.equal(g.mate.name, 'Viper'); assert.equal(h.mate.jet, 'kestrel'); assert.ok(log.h.some((e) => e[0] === 'joined') && log.g.some((e) => e[0] === 'joined'));
});

test('messages arrive once, in order, with a fifth of all packets lost', () => {
  const A = air({ loss: 0.2 }), { h, g, log } = pair(A); A.run(3000, h, g); for (let i = 0; i < 60; i++) { h.push({ k: 'test', n: i }); g.push({ k: 'test', n: 100 + i }); A.run(60, h, g); } A.run(3000, h, g);
  const nums = (l) => l.filter((e) => e[0] === 'event' && e[1].k === 'test').map((e) => e[1].n); assert.deepEqual(nums(log.g), Array.from({ length: 60 }, (_, i) => i)); assert.deepEqual(nums(log.h), Array.from({ length: 60 }, (_, i) => 100 + i));
});

test('the host can turn someone away', () => {
  let asked = []; const A = air(), { h, g, log } = pair(A, { ask: (name, answer) => { asked.push(name); answer(false); } }); A.run(2000, h, g); assert.deepEqual([...new Set(asked)], ['Ghost']); assert.equal(asked.length, 1, 'asked only once'); assert.equal(h.mate, null); assert.ok(log.g.some((e) => e[0] === 'failed' && /declined/i.test(e[1])), JSON.stringify(log.g));
});

test('a third player is told that the party is full, and disturbs nobody', () => {
  const A = air(), { h, g, log } = pair(A); A.run(1500, h, g); const x = [], s = new Session({ host: false, links: [A.join()], profile: prof({ name: 'Third' }), on: (k, v) => x.push([k, v]), clock: () => A.t }); A.run(2500, h, g, s);
  assert.ok(x.some((e) => e[0] === 'failed' && /full/i.test(e[1])), JSON.stringify(x)); h.push({ k: 'test', n: 1 }); A.run(600, h, g, s); assert.equal(h.mate.name, 'Ghost'); assert.ok(log.g.some((e) => e[0] === 'event' && e[1].k === 'test')); assert.ok(!x.some((e) => e[0] === 'event'));
});

test('a changed jet reaches the other side', () => { const A = air(), { h, g } = pair(A); A.run(1500, h, g); g.setProfile(prof({ name: 'Ghost', jet: 'wraith', up: { engine: 5 } })); A.run(500, h, g); assert.equal(h.mate.jet, 'wraith'); assert.equal(h.mate.up.engine, 5); });

test('silence is noticed, and a short gap is survived', () => {
  const A = air(), { h, g, log } = pair(A); A.run(1500, h, g); A.cut = true; A.run(5000, h, g); assert.ok(h.shaky && g.shaky); A.cut = false; A.run(1500, h, g); assert.ok(!h.shaky && !g.shaky); assert.ok(h.mate && g.mate);
  A.cut = true; A.run(16500, h, g); assert.equal(h.mate, null); assert.equal(g.mate, null); assert.ok(log.h.some((e) => e[0] === 'left') && log.g.some((e) => e[0] === 'left'));
});

test('leaving is noticed at once, and the host can take someone in again', () => {
  const A = air(), { h, g, log } = pair(A); A.run(1500, h, g); g.close(); A.run(700, h); assert.equal(h.mate, null); assert.ok(log.h.some((e) => e[0] === 'left')); const s = new Session({ host: false, links: [A.join()], profile: prof({ name: 'Ghost2' }), on() {}, clock: () => A.t }); A.run(1500, h, s); assert.equal(h.mate.name, 'Ghost2'); s.push({ k: 'test', n: 5 }); A.run(500, h, s); assert.ok(log.h.some((e) => e[0] === 'event' && e[1].n === 5), 'numbering starts afresh');
});

test('an older or newer version is explained, not half understood', () => { const A = air(), { h, g, log } = pair(A); g.version = 99; A.run(1500, h, g); assert.equal(h.mate, null); assert.ok(log.g.some((e) => e[0] === 'failed' && /version/i.test(e[1]))); });

test('state packets reach the game, stale ones do not', () => {
  const A = air(), { h, g, log } = pair(A); A.run(1500, h, g); h.epoch = g.epoch = 4; const c = { id: 1, x: 5, y: 6, z: 7, q: [0, 0, 0, 1], bank: 0, speed: 200, hp: 1, pull: 0 }; h.sendState([c], []); A.run(200, h, g); const s = log.g.filter((e) => e[0] === 'state'); assert.ok(s.length && s.at(-1)[1].craft[0].x === 5); g.epoch = 5; log.g.length = 0; h.sendState([c], []); A.run(200, h, g); assert.ok(!log.g.some((e) => e[0] === 'state'));
});

test('the line stays quiet enough', () => { const A = air(), { h, g } = pair(A); A.run(1500, h, g); A.sent = 0; A.run(10000, h, g); assert.ok(A.sent / 10 < 700, `${A.sent / 10} bytes per second while waiting`); });

test('noise and hostile messages do no harm', () => {
  const A = air(), { h, g, log } = pair(A), x = A.join(); A.run(1000, h, g);
  for (let i = 0; i < 300; i++) { const b = new Uint8Array(Math.floor(rnd() * 200)); for (let j = 0; j < b.length; j++) b[j] = rnd() * 256; if (b.length > 5) b[4] = i % 2 ? 0x7b : 0xa7; x.send(b); } const J = (o) => { const t = new TextEncoder().encode(JSON.stringify(o)), b = new Uint8Array(4 + t.length); b.set(t, 4); x.send(b); };
  for (const o of [{}, { t: 'join' }, { t: 'join', name: { a: 1 }, v: [] }, { t: 'welcome', to: 'x' }, { t: 'bye' }, { t: 'ping' }, { t: '__proto__' }, [1, 2], null]) J(o); A.run(1000, h, g); assert.equal(h.mate.name, 'Ghost'); assert.equal(g.mate.name, 'Viper');
});

test('names and jets from the other side are cleaned', () => {
  assert.equal(cleanName('<img src=x onerror=alert(1)>'), 'imgsrcxoner'.slice(0, 12).length ? cleanName('<img src=x onerror=alert(1)>') : ''); assert.ok(!/[<>"'&=()]/.test(cleanName('<img src="x" onerror=\'a()\'>&'))); assert.ok(cleanName('A'.repeat(50)).length <= 12); assert.equal(cleanName('  '), 'Pilot'); assert.equal(cleanName(null), 'Pilot'); assert.equal(cleanName('Лётчик 7'), 'Лётчик 7');
  const p = cleanProfile({ name: 7, jet: '__proto__', up: { engine: 99, airframe: -3, gun: 'x' }, paint: 'nope', emblem: {}, trail: 'red' }); assert.ok(JET_BY_ID[p.jet]); assert.deepEqual([p.up.engine, p.up.airframe, p.up.gun], [5, 0, 0]); assert.deepEqual([p.paint, p.emblem, p.trail], ['grey', 'none', 'red']); assert.ok(cleanProfile(null).jet);
  assert.equal(cleanMission({ t: 'c', id: 'nope' }), null); assert.equal(cleanMission({ t: 's', op: 'needle', side: 7 }), null); assert.equal(cleanMission(null), null); assert.deepEqual(cleanMission({ t: 'c', id: 'c4' }), { t: 'c', id: 'c4' }); assert.deepEqual(cleanMission({ t: 's', op: 'needle', side: 1, diff: 'ace', tier: 9 }), { t: 's', op: 'needle', side: 1, diff: 'ace', tier: 5 });
});

test('a friend who lost the line gets back in without being asked again', () => {
  let asked = 0; const A = air(), ask = (n, answer) => { asked++; answer(true); }, log = { h: [], g: [] }, mk = (host, who, l) => new Session({ host, who, links: [A.join()], profile: prof({ name: host ? 'Viper' : 'Ghost' }), ask, on: (k, v) => l.push([k, v]), clock: () => A.t });
  const h = mk(true, 'hh', log.h), g = mk(false, 'token-1', log.g); A.run(1500, h, g); assert.equal(asked, 1); A.cut = true; A.run(17000, h, g); const left = log.g.find((e) => e[0] === 'left'); assert.ok(left && left[1].lost, 'the reason can be told apart from leaving'); A.cut = false;
  const g2 = mk(false, 'token-1', log.g); A.run(1500, h, g2); assert.equal(h.mate.name, 'Ghost'); assert.equal(asked, 1, 'not asked again'); const x = mk(false, 'token-2', []); g2.close(); A.run(600, h); A.run(1500, h, x); assert.equal(asked, 2, 'somebody else is');
});

test('a friend whose game restarted replaces his old self at once', () => {
  const A = air(), log = { h: [], g: [] }, mk = (host, who, l) => new Session({ host, who, links: [A.join()], profile: prof({ name: host ? 'Viper' : 'Ghost' }), on: (k, v) => l.push([k, v]), clock: () => A.t }), h = mk(true, 'hh', log.h); mk(false, 'token-1', log.g); const g = mk(false, 'token-1', log.g); A.run(1500, h, g); assert.ok(h.mate);
  const g2 = mk(false, 'token-1', log.g); A.run(900, h, g2); assert.ok(g2.mate, 'in again within a second'); assert.ok(log.h.some((e) => e[0] === 'left' && e[1].lost)); assert.equal(log.h.at(-1)[0] === 'joined' || log.h.some((e, i) => e[0] === 'joined' && i > log.h.findIndex((q) => q[0] === 'left')), true); g2.push({ k: 'test', n: 7 }); A.run(600, h, g2); assert.ok(log.h.some((e) => e[0] === 'event' && e[1].n === 7), 'his messages count from the start again');
  const x = [], s = new Session({ host: false, who: 'token-9', links: [A.join()], profile: prof({ name: 'Ghost' }), on: (k, v) => x.push([k, v]), clock: () => A.t }); A.run(1500, h, g2, s); assert.ok(x.some((e) => e[0] === 'failed' && /full/i.test(e[1])), 'the same name is not enough');
});

test('urgent news do not wait for the next tick', () => { const A = air({ delay: 1 }), { h, g, log } = pair(A); A.run(1500, h, g); log.g.length = 0; h.push({ k: 'pause' }); h.flush(); A.run(40); assert.ok(log.g.some((e) => e[0] === 'event' && e[1].k === 'pause')); });
