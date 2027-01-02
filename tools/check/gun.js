// time to shoot a jet down with the gun: hands off the stick, and with a simple steering hand
const { open, N } = require('./lib');
(async () => {
  const old = process.argv[2] === 'old', { b, p, errs } = await open({ q: 0, w: 844, h: 390, url: old ? 'file://' + process.env.OLD + '/index.html' : undefined });
  const r = await p.evaluate((N) => {
    app.frame = () => {}; const { CAMPAIGN } = __dbg, out = {}, V = app.game;
    const setup = () => { app.startMission(CAMPAIGN[4]); const g = app.game, pl = g.player, t = g.aircraft.find((a) => a.team === 1); for (const a of g.aircraft) if (a.team === 1 && a !== t) { a.alive = false; a.remove(); } pl.target = t; pl.pos.copy(t.pos).addScaledVector(t.fwd, -600).addScaledVector(t.right, 150); pl.quat.copy(t.quat); if (pl.path) pl.path.copy(t.quat); pl.speed = t.speed; return [g, pl, t]; };
    for (const mode of ['steering']) { const res = [];
      for (let k = 0; k < 12; k++) { const [g, pl, t] = setup(); let f = 0, on = 0, lead = pl.pos.clone(); g.dmgMul = 0;
        while (t.alive && pl.alive && f < 60 * 45) { f++; const c = { ...N, gun: !pl.gun.over };
          if (mode === 'steering') { g.leadPoint(pl, t, lead); const d = lead.clone().sub(pl.pos).normalize(), wr = (x) => x - 2 * Math.PI * Math.round(x / 2 / Math.PI); let a, e; if (pl.path) { d.applyQuaternion(pl.path.clone().invert()); a = Math.atan2(d.x, -d.z); e = Math.asin(d.y); } else { a = wr(Math.atan2(d.x, -d.z) - Math.atan2(pl.fwd.x, -pl.fwd.z)); e = Math.asin(d.y) - Math.asin(pl.fwd.y); } c.roll = Math.max(-1, Math.min(1, a * 3)); c.pitch = Math.max(-1, Math.min(1, e * 3)); const dist = pl.pos.distanceTo(t.pos); c.gun = c.gun && Math.hypot(a, e) < 0.25 && dist < 1600; c.brake = dist < 250; c.boost = dist > 1200; }
          g.update(1 / 60, c); { const q = lead.clone().sub(pl.pos); if (q.length() < 1700 && q.angleTo(pl.fwd) < 0.13) on++; } }
        res.push([+(f / 60).toFixed(1), t.alive ? 0 : 1, Math.round(100 * on / f), pl.alive ? '' : 'DEAD']); }
      res.sort((a, b) => a[0] - b[0]); out[mode] = 'sorted times ' + res.map((r) => r[0] + (r[1] ? '' : '*') + r[3]).join(' ') + ' | mean ' + (res.reduce((a, r) => a + r[0], 0) / res.length).toFixed(1) + 's | on target ' + Math.round(res.reduce((a, r) => a + r[2], 0) / res.length) + '%'; }
    const [g, pl, t] = setup(); t.alive = false; t.remove(); out.stat = JSON.stringify({ jet: pl.jet.id, turn: +(pl.stats.turn * 57.3).toFixed(0), roll: +(pl.stats.roll * 57.3).toFixed(0), spd: Math.round(pl.speed), corner: pl.stats.corner }); const rate = (gun) => { const h0 = pl.fwd.clone(); for (let i = 0; i < 60; i++) g.update(1 / 60, { ...N, roll: 1, gun }); h0.copy(pl.fwd); const p0 = pl.pos.clone(); for (let i = 0; i < 30; i++) { pl.gun.over = false; pl.gun.heat = 0; g.update(1 / 60, { ...N, roll: 1, gun }); } return h0.angleTo(pl.fwd) * 57.3 * 2; }; out.turn = rate(false).toFixed(0) + ' deg/s normal, ' + rate(true).toFixed(0) + ' deg/s while firing, alive ' + pl.alive; return out; }, N);
  console.log(JSON.stringify(r, null, 1), errs.join('\n') || 'no errors'); await b.close();
})();
