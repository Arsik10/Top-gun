const { open, N } = require('./lib');
(async () => {
  const jet = process.argv[2] || 'kestrel', LV = +(process.argv[3] || 0);
  const { b, p, errs } = await open({ q: 0, w: 640, h: 320 });
  const r = await p.evaluate(([N, jet, LV]) => {
    app.frame = () => {}; const { save, buildMode } = __dbg; save.s.current = jet; save.jetState(jet).up = { engine: LV, airframe: LV };
    const D = 180 / Math.PI, out = [];
    const start = (dt) => { app.startMission(buildMode('free', 'easy', 1)); const g = app.game; g.updateCamera = () => {}; g.world.update = () => {}; const pl = g.player; for (let i = 0; i < 1 / dt; i++) g.update(dt, { ...N }); return [g, pl]; };
    const fly = (g, pl, dt, T, ctl, each) => { for (let t = 0; t < T; t += dt) { g.update(dt, { ...N, ...(typeof ctl === 'function' ? ctl(t) : ctl) }); if (each && each(t, pl) === false) return t; } return T; };
    const deg = (x) => Math.round(x * D), hdg = (q) => Math.atan2(q.fwd.x, -q.fwd.z);
    for (const dt of [1 / 60, 1 / 30]) {
      const o = { fps: Math.round(1 / dt) }; let g, q, y0, h0, t;
      [g, q] = start(dt); y0 = q.pos.y; h0 = hdg(q); let tot = 0, last = h0, tb = null;
      t = fly(g, q, dt, 40, { roll: 1 }, (t) => { if (tb === null && Math.abs(q.bank) * D > 80) tb = +t.toFixed(2); let d = hdg(q) - last; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI; tot += d; last = hdg(q); return Math.abs(tot) < 2 * Math.PI; });
      o.turn = `80° bank after ${tb}s, holds ${deg(q.bank)}°, full circle ${t.toFixed(1)}s, altitude change ${Math.round(q.pos.y - y0)}m, ${Math.round(q.speed * 3.6)}km/h`;
      t = fly(g, q, dt, 5, {}, () => Math.abs(q.bank) > 0.09); o.release = `upright in ${t.toFixed(2)}s`;
      for (const s of [0.25, 0.5]) { fly(g, q, dt, 1.5, { roll: s }); o['roll' + s] = deg(q.bank); }
      fly(g, q, dt, 2, {});
      [g, q] = start(dt); y0 = q.pos.y; let mx = 0, inv = 0, acc = 0, lf = q.fwd.clone();
      t = fly(g, q, dt, 30, { pitch: 1 }, () => { acc += lf.angleTo(q.fwd); lf.copy(q.fwd); mx = Math.max(mx, q.pos.y - y0); if (q.up.y < -0.9) inv = 1; return acc < 2 * Math.PI; });
      o.loop = `${t.toFixed(1)}s, up ${Math.round(mx)}m, went inverted ${!!inv}, ends ${Math.round(q.pos.y - y0)}m, nose ${deg(Math.asin(q.fwd.y))}°, bank ${deg(q.bank)}°, ${Math.round(q.speed * 3.6)}km/h`;
      [g, q] = start(dt); acc = 0; lf.copy(q.fwd); h0 = hdg(q);
      fly(g, q, dt, 30, { pitch: 1 }, () => { acc += lf.angleTo(q.fwd); lf.copy(q.fwd); return acc < Math.PI * 0.97; }); const uy = q.up.y;
      t = fly(g, q, dt, 6, {}, () => q.up.y < 0.98); let dh = Math.abs(hdg(q) - h0) * D; if (dh > 180) dh = 360 - dh;
      o.halfLoop = `over the top (up.y ${uy.toFixed(2)}), let go: upright in ${t.toFixed(2)}s, heading changed ${Math.round(dh)}°`;
      [g, q] = start(dt); q.pos.y += 3000; let ti = null; fly(g, q, dt, 4, { pitch: -1 }, (t) => { if (ti === null && Math.abs(q.bank) * D > 165) ti = +t.toFixed(2); });
      o.hardDown = `inverted after ${ti}s, bank ${deg(q.bank)}°, nose ${deg(Math.asin(q.fwd.y))}°`; t = fly(g, q, dt, 5, {}, () => Math.abs(q.bank) > 0.09); o.hardDown += `, upright ${t.toFixed(2)}s after letting go`;
      [g, q] = start(dt); q.pos.y += 3000; let mb = 0; fly(g, q, dt, 2, { pitch: -0.5 }, () => { mb = Math.max(mb, Math.abs(q.bank)); }); o.softDown = `max bank ${deg(mb)}°, nose ${deg(Math.asin(q.fwd.y))}°`;
      [g, q] = start(dt); q.pos.y += 3000; fly(g, q, dt, 1.2, { pitch: -0.7, roll: 0.7 }); o.downRight = `bank ${deg(q.bank)}°, nose ${deg(Math.asin(q.fwd.y))}°`;
      [g, q] = start(dt); fly(g, q, dt, 1.2, { pitch: 0.7, roll: 0.7 }); o.upRight = `bank ${deg(q.bank)}°, nose ${deg(Math.asin(q.fwd.y))}°`;
      [g, q] = start(dt); let spun = 0, lb = q.bank; fly(g, q, dt, 1.5, { yaw: 1 }, () => { let d = q.bank - lb; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI; spun += d; lb = q.bank; }); o.barrel = `${deg(spun)}° rolled in 1.5s`;
      // straight up: must not flick around at the vertical
      [g, q] = start(dt); fly(g, q, dt, 10, { pitch: 1 }, () => q.fwd.y < 0.97); let jerk = 0; let lu = q.up.clone(); fly(g, q, dt, 1.5, {}, () => { jerk = Math.max(jerk, lu.angleTo(q.up) / dt); lu.copy(q.up); }); o.vertical = `fastest attitude change hands-off ${deg(jerk)}°/s, nose ${deg(Math.asin(q.fwd.y))}°`;
      // afterburner fuel must not depend on frame rate
      [g, q] = start(dt); t = fly(g, q, dt, 40, { boost: true }, () => !g.boostLock); o.fuel = `full bar lasts ${t.toFixed(1)}s, reaches ${Math.round(q.speed * 3.6)}km/h`;
      out.push(o);
    }
    return out;
  }, [N, jet, LV]);
  console.log(jet, 'level', LV); for (const o of r) console.log(JSON.stringify(o, null, 1)); console.log(errs.join('\n') || 'no errors'); await b.close();
})();
