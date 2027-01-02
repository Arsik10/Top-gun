// Small servers for the network tests: a WebSocket server, a hub that passes messages on, and an MQTT broker.
import http from 'node:http'; import { createHash } from 'node:crypto';

export function wsServer(onClient, port = 0) {
  const socks = new Set(), srv = http.createServer((q, r) => r.writeHead(426).end());
  srv.on('upgrade', (req, s) => {
    const key = createHash('sha1').update(req.headers['sec-websocket-key'] + '258EAFA5-E914-47DA-95CA-C5AB0DC85B11').digest('base64'), proto = req.headers['sec-websocket-protocol'];
    s.write(`HTTP/1.1 101 Switching Protocols\r\nUpgrade: websocket\r\nConnection: Upgrade\r\nSec-WebSocket-Accept: ${key}\r\n${proto ? `Sec-WebSocket-Protocol: ${proto.split(',')[0].trim()}\r\n` : ''}\r\n`); socks.add(s); s.setNoDelay(true);
    const c = { onmessage() {}, onclose() {}, send(b) { b = Buffer.from(b); const h = b.length < 126 ? Buffer.from([0x82, b.length]) : b.length < 65536 ? Buffer.from([0x82, 126, b.length >> 8, b.length & 255]) : Buffer.concat([Buffer.from([0x82, 127, 0, 0, 0, 0]), (() => { const l = Buffer.alloc(4); l.writeUInt32BE(b.length); return l; })()]); if (!s.destroyed) s.write(Buffer.concat([h, b])); }, close() { s.destroy(); }, end(code) { s.end(Buffer.from([0x88, 2, code >> 8, code & 255])); } };
    let buf = Buffer.alloc(0); s.on('data', (d) => { buf = Buffer.concat([buf, d]); for (;;) { if (buf.length < 2) return; let n = buf[1] & 127, p = 2; if (n === 126) { if (buf.length < 4) return; n = buf.readUInt16BE(2); p = 4; } else if (n === 127) { if (buf.length < 10) return; n = Number(buf.readBigUInt64BE(2)); p = 10; } const m = buf[1] & 128 ? 4 : 0; if (buf.length < p + m + n) return; const body = Buffer.from(buf.subarray(p + m, p + m + n)); if (m) for (let i = 0; i < n; i++) body[i] ^= buf[p + (i & 3)]; const op = buf[0] & 15; buf = buf.subarray(p + m + n); if (op === 8) { s.end(Buffer.from([0x88, 0])); return; } if (op === 2 || op === 1) c.onmessage(body); } });
    s.on('close', () => { socks.delete(s); c.onclose(); }); s.on('error', () => {}); onClient(c, req);
  });
  return new Promise((ok) => srv.listen(port, '127.0.0.1', () => ok({ port: srv.address().port, url: `ws://127.0.0.1:${srv.address().port}`, clients: () => socks.size, stop() { for (const s of socks) s.destroy(); return new Promise((r) => srv.close(r)); } })));
}
export async function hub(port) { const all = new Set(); return wsServer((c) => { all.add(c); c.onmessage = (b) => { for (const o of all) if (o !== c) o.send(b); }; c.onclose = () => all.delete(c); }, port); }

// a hub with a bad line: loses packets, delivers late and out of order
export async function badHub({ loss = 0.2, delay = 120, jitter = 80 }) { const all = new Set(), line = { cut: false }, srv = await wsServer((c) => { all.add(c); c.onmessage = (b) => { for (const o of all) if (o !== c && !line.cut && Math.random() >= loss) setTimeout(() => o.send(b), delay + Math.random() * jitter); }; c.onclose = () => all.delete(c); }); return Object.assign(srv, { line }); }

// just enough MQTT 3.1.1: connect, subscribe, publish with quality 0, ping
export async function broker(port) {
  const subs = new Map(), seen = [], mood = { deaf: false };
  const srv = await wsServer((c) => { let buf = Buffer.alloc(0), up = false; c.onclose = () => { for (const s of subs.values()) s.delete(c); };
    c.onmessage = (d) => { if (mood.deaf) return; buf = Buffer.concat([buf, d]); for (;;) { let n = 0, k = 1, mul = 1; for (;; k++) { if (buf.length <= k) return; n += (buf[k] & 127) * mul; mul *= 128; if (!(buf[k] & 128)) break; } k++; if (buf.length < k + n) return; const type = buf[0] >> 4, body = buf.subarray(k, k + n), whole = Buffer.from(buf.subarray(0, k + n)); buf = buf.subarray(k + n);
      if (type === 1) { if (body.toString('latin1', 2, 6) !== 'MQTT' || body[6] !== 4) return c.close(); up = true; c.send([0x20, 2, 0, 0]); } else if (!up) return c.close(); else if (type === 8) { const l = body.readUInt16BE(2), t = body.toString('utf8', 4, 4 + l); if (!subs.has(t)) subs.set(t, new Set()); subs.get(t).add(c); c.send([0x90, 3, body[0], body[1], 0]); } else if (type === 3) { const l = body.readUInt16BE(0), t = body.toString('utf8', 2, 2 + l); seen.push({ topic: t, body: Buffer.from(body.subarray(2 + l)) }); for (const o of subs.get(t) || []) o.send(whole); } else if (type === 12) c.send([0xd0, 0]); else if (type === 14) c.close(); } }; }, port);
  return Object.assign(srv, { seen, mood, topics: () => [...subs.keys()] });
}
export const until = async (fn, ms = 4000) => { const t = Date.now(); while (Date.now() - t < ms) { if (fn()) return true; await new Promise((r) => setTimeout(r, 15)); } return false; };
