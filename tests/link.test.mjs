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
