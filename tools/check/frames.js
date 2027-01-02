// frame cost of 1.3 and the new build, alternating so that both see the same machine load
const { open } = require('./lib');
(async () => { const sum = {}; for (let round = 0; round < 2; round++) for (const [lb, url] of [['1.3', 'v13'], ['new', null]]) for (const q of [0, 1]) for (const mi of [0, 8]) {
  const { b, p, errs } = await open({ q, w: 420, h: 194, touch: true, dpr: 3, url: url ? 'file://' + process.env.OLD + '/index.html' : undefined });
  const r = await p.evaluate(async ([mi]) => { app.startMission(__dbg.CAMPAIGN[mi]); const g = app.game; app.state = 'hold'; const N = { pitch: 0, roll: 0, yaw: 0, throttle: .8 }; app.frame = () => {}; const gl = app.renderer.getContext(), px = new Uint8Array(4);
    const one = () => { g.update(1 / 30, N); app.draw(g.scene, g.camera, g, 1 / 30); app.renderer.setRenderTarget(null); gl.finish(); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px); }; for (let i = 0; i < 3; i++) one(); const ts = []; const t = performance.now(); while (performance.now() - t < 1500) { const a = performance.now(); one(); ts.push(performance.now() - a); } ts.sort((a, b) => a - b); return ts[ts.length >> 1]; }, [mi]);
  const k = `${q ? 'medium' : 'low'} ${mi ? 'mountains' : 'islands'}`; ((sum[k] = sum[k] || {})[lb] = (sum[k][lb] || [])).push(r); if (errs[0]) console.log(errs[0]); await b.close(); }
  for (const k in sum) { const a = Math.min(...sum[k]['1.3']), c = Math.min(...sum[k].new); console.log(k.padEnd(18), '1.3', a.toFixed(1), 'ms  new', c.toFixed(1), 'ms ', ((c / a - 1) * 100).toFixed(1) + '%'); } })();
