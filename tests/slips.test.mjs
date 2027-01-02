// A comment in the middle of a line swallows the code after it. It happened three times; this finds it.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const code = /(^|[;{}]\s*|\.\s+|\s{2,})((const|let|var|vec[234]|float|int|if\s*\(|for\s*\(|return\b|this\.\w|else\b|continue|break)[^.]*[;{(=])/;
export function swallowed(line) { // a comment whose text goes on with something that looks like code
  let q = null; for (let i = 0; i < line.length - 1; i++) { const c = line[i]; if (q) { if (c === '\\') i++; else if (c === q) q = null; continue; } if ((c === "'" || c === '"') && !/\w/.test(line[i - 1] || ' ')) { q = c; continue; } if (c === '/' && line[i + 1] === '/' && line[i - 1] !== ':') { const t = line.slice(i + 2); return code.test(t) ? t.trim() : null; } } return null;
}
test('the finder finds it, and leaves normal comments alone', () => {
  assert.ok(swallowed('a(); // thin cloud is never stepped over vec4 m=look(p,t,cov);'.replace('over vec4', 'over  vec4'))); assert.ok(swallowed('x = 1; // slow phones s.tick(); this.a = 2;')); assert.ok(!swallowed('x = 1; // what the jet does in the air')); assert.ok(!swallowed("const u = 'https://a.b/c'; f();"));
});
test('no comment in the sources swallows code', () => {
  const bad = []; for (const f of fs.readdirSync(new URL('../src', import.meta.url))) fs.readFileSync(new URL('../src/' + f, import.meta.url), 'utf8').split('\n').forEach((l, n) => { const s = swallowed(l); if (s) bad.push(`${f}:${n + 1}: ${s.slice(0, 120)}`); }); assert.deepEqual(bad, []);
});
