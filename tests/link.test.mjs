// How two devices find and reach each other.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { HubLink, RelayLink, newCode, cleanCode } from '../src/link.js';
import { hub, broker, until } from './netkit.mjs';

const bytes = (...a) => new Uint8Array(a), str = (b) => Buffer.from(b).toString();
const inbox = (l) => { const got = []; l.onmessage = (b) => got.push(b); return got; };
const big = (n) => { const b = new Uint8Array(n); for (let i = 0; i < n; i++) b[i] = (i * 31) & 255; return b; };

test('party codes are easy to read out and to type', () => {
  for (let i = 0; i < 200; i++) assert.match(newCode(), /^[23456789A-HJKMNP-Z]{6}$/); assert.ok(new Set(Array.from({ length: 200 }, newCode)).size > 198);
  assert.equal(cleanCode(' k7q-x2m '), 'K7QX2M'); assert.equal(cleanCode('K7QX2'), null); assert.equal(cleanCode('K7QX2O'), null); assert.equal(cleanCode('<b>abc'), null); assert.equal(cleanCode(null), null);
});

test('nearby: two devices talk through the hub, small and large', async () => {
  const h = await hub(), a = new HubLink(h.url), b = new HubLink(h.url), A = inbox(a), B = inbox(b); let sa = '', sb = ''; a.onstate = (s) => (sa = s); b.onstate = (s) => (sb = s);
  assert.ok(await until(() => sa === 'open' && sb === 'open')); a.send(bytes(1, 2, 3)); b.send(big(9000)); assert.ok(await until(() => A.length && B.length)); assert.deepEqual([...B[0]], [1, 2, 3]); assert.deepEqual(A[0], big(9000));
  await h.stop(); assert.ok(await until(() => sa === 'closed' && sb === 'closed'), 'both notice the end'); a.close(); b.close();
});

test('over the internet: the code is all they need to share', async () => {
  const k = await broker(), o = { code: 'K7QX2M', urls: [k.url] }, a = new RelayLink({ ...o, host: true }), b = new RelayLink({ ...o, host: false }), A = inbox(a), B = inbox(b);
  const t = setInterval(() => { a.send(Buffer.from('from host')); b.send(Buffer.from('from guest')); }, 60); assert.ok(await until(() => A.length && B.length)); clearInterval(t); assert.equal(str(A[0]), 'from guest'); assert.equal(str(B[0]), 'from host');
  const wire = Buffer.concat(k.seen.map((m) => Buffer.concat([Buffer.from(m.topic), m.body]))).toString('latin1'); for (const s of ['K7QX2M', 'from host', 'from guest']) assert.ok(!wire.includes(s), `the relay can read "${s}"`);
  a.close(); b.close(); await k.stop();
});

test('someone with another code hears nothing, and cannot slip anything in', async () => {
  const k = await broker(), a = new RelayLink({ code: 'K7QX2M', urls: [k.url], host: true }), x = new RelayLink({ code: 'K7QX2N', urls: [k.url], host: false }), A = inbox(a), X = inbox(x);
  const t = setInterval(() => { a.send(Buffer.from('secret')); x.send(Buffer.from('let me in')); }, 40); await until(() => k.seen.length > 8); clearInterval(t); assert.equal(A.length + X.length, 0);
  // a stranger who knows the topic publishes rubbish and replays a changed message
  const s = new WebSocket(k.url, 'mqtt'); s.binaryType = 'arraybuffer'; await new Promise((r) => (s.onopen = r)); s.send(Buffer.concat([Buffer.from([0x10, 15, 0, 4]), Buffer.from('MQTT'), Buffer.from([4, 2, 0, 30, 0, 3]), Buffer.from('bad')])); await new Promise((r) => (s.onmessage = r));
  const guestTopic = k.topics().find((q) => q.endsWith('/g')); const pub = (b) => { const tp = Buffer.from(guestTopic), body = Buffer.concat([Buffer.from([0, tp.length]), tp, b]); s.send(Buffer.concat([Buffer.from([0x30, body.length & 127 | 128, body.length >> 7]), body])); };
  pub(Buffer.alloc(200, 7)); const real = Buffer.from(k.seen.find((m) => m.topic.endsWith('/h')).body); real[40] ^= 1; pub(real); await new Promise((r) => setTimeout(r, 150)); assert.equal(A.length, 0); s.close(); a.close(); x.close(); await k.stop();
});

test('one dead relay out of three does not matter', async () => {
  const k1 = await broker(), k2 = await broker(), urls = ['ws://127.0.0.1:9', k1.url, k2.url], a = new RelayLink({ code: 'AAAAAA', urls, host: true }), b = new RelayLink({ code: 'AAAAAA', urls, host: false }), A = inbox(a), B = inbox(b);
  const t = setInterval(() => { a.send(bytes(1)); b.send(bytes(2)); }, 50); assert.ok(await until(() => A.length > 3 && B.length > 3)); clearInterval(t); a.close(); b.close(); await k1.stop(); await k2.stop();
});

test('when the relay in use dies in the middle, they meet again on another one', async () => {
  const k1 = await broker(), k2 = await broker(), urls = [k1.url, k2.url], a = new RelayLink({ code: 'BBBBBB', urls, host: true }), b = new RelayLink({ code: 'BBBBBB', urls, host: false }), A = inbox(a), B = inbox(b);
  const t = setInterval(() => { a.send(bytes(1)); b.send(bytes(2)); }, 50); assert.ok(await until(() => A.length > 3 && B.length > 3)); const used = a.active.url === k1.url ? k1 : k2; await used.stop(); A.length = B.length = 0;
  assert.ok(await until(() => A.length > 3 && B.length > 3, 8000), 'traffic resumes'); clearInterval(t); a.close(); b.close(); await (used === k1 ? k2 : k1).stop();
});

test('a nearby link comes back after a break, through a new door each time', async () => {
  const h1 = await hub(), doors = [], a = new HubLink(() => { doors.push(1); return h1.url; }), b = new HubLink(h1.url), A = inbox(a), states = []; a.onstate = (s) => states.push(s);
  assert.ok(await until(() => states.at(-1) === 'open')); await h1.stop(); assert.ok(await until(() => states.at(-1) === 'closed')); const h2 = await hub(h1.port);
  assert.ok(await until(() => states.at(-1) === 'open', 5000), 'open again: ' + states); assert.ok(doors.length >= 2); const t = setInterval(() => b.send(bytes(5)), 50); assert.ok(await until(() => A.length > 0, 5000), 'and both hear each other'); clearInterval(t); a.close(); b.close(); await h2.stop();
});

test('a nearby link that never stood is given up at once, unless it is the own hub', async () => {
  let n = 0; const states = [], a = new HubLink(() => { n++; return 'ws://127.0.0.1:9'; }); a.onstate = (s) => states.push(s); assert.ok(await until(() => states.at(-1) === 'closed')); await new Promise((r) => setTimeout(r, 1500)); assert.equal(n, 1);
  let m = 0; const b = new HubLink(() => { m++; return 'ws://127.0.0.1:9'; }, { keep: true }); assert.ok(await until(() => m >= 2, 4000)); b.close(); a.close(); const was = m; await new Promise((r) => setTimeout(r, 1300)); assert.equal(m, was, 'closing ends the attempts');
});

test('a full hub says so', async () => {
  const { wsServer } = await import('./netkit.mjs'), s = await wsServer((c) => c.end(4003)); const states = [], a = new HubLink(s.url); a.onstate = (q) => states.push(q); assert.ok(await until(() => states.at(-1) === 'full'), String(states)); await new Promise((r) => setTimeout(r, 1300)); assert.equal(states.at(-1), 'full', 'and is not asked again'); a.close(); await s.stop();
});

test('a link that had stood keeps knocking while its old place is still taken', async () => {
  const { wsServer } = await import('./netkit.mjs'); let n = 0; const s = await wsServer((c) => { n++; if (n === 1) setTimeout(() => c.close(), 100); else if (n < 4) c.end(4003); }), states = [], a = new HubLink(s.url); a.onstate = (q) => states.push(q);
  assert.ok(await until(() => n === 4 && states.at(-1) === 'open', 6000), `${n} ${states}`); await new Promise((r) => setTimeout(r, 1200)); assert.equal(n, 4, 'then it rests'); a.close(); await s.stop();
});

test('a relay connection that has gone deaf is noticed and replaced', async () => {
  const k = await broker(), o = { code: 'CCCCCC', urls: [k.url], pingEvery: 120 }, a = new RelayLink({ ...o, host: true }), states = []; a.onstate = (s) => states.push(s); assert.ok(await until(() => states.at(-1) === 'open')); await new Promise((r) => setTimeout(r, 700)); assert.deepEqual(states, ['open'], 'an idle line is left alone');
  k.mood.deaf = true; assert.ok(await until(() => states.at(-1) === 'closed', 3000), 'noticed'); k.mood.deaf = false; assert.ok(await until(() => states.at(-1) === 'open', 12000), 'replaced'); a.close(); await k.stop();
});
