// can every mission be finished? A stand-in "perfect player": cannot be hurt, removes one hostile or objective per second, flies the gorge / to the photo sites.
const { open, N } = require('./lib');
(async () => { const { b, p, errs } = await open({ q: 0, w: 480, h: 270 });
  const r = await p.evaluate(([N, part]) => { const { CAMPAIGN, buildSpecial, buildMode, save, canyonCenter } = __dbg; app.frame = () => {}; save.s.current = 'seraph'; const out = [];
    let list = []; if (part === 'special') { for (const id of ['guardian', 'anvil', 'needle', 'bulwark', 'trident', 'ghost']) for (const s of [0, 1]) list.push(buildSpecial(id, s, 'veteran', 3)); for (const id of ['team', 'duel', 'assault', 'survival']) list.push(buildMode(id, 'veteran', 2)); } else list = CAMPAIGN.filter((m) => m.index % 2 === +part);
    for (const m of list) { app.startMission(m); const g = app.game, pl = g.player; let fin = null, top = 0, objs = new Set(); g.onEnd = (q) => { fin = q; }; const max = m.survival ? 60 : 420; let i = 0;
      while (!fin && g.time < max) { pl.hp = pl.maxHp; pl.pos.y = Math.max(pl.pos.y, g.world.surfaceAt(pl.pos.x, pl.pos.z) + (m.type === 'Low-Level Strike' && g.phaseIdx === 0 ? 150 : 700));
        if (m.type === 'Low-Level Strike' && g.phaseIdx === 0) { pl.pos.z -= 20; pl.pos.x = canyonCenter(pl.pos.z); pl.pos.y = 450; } else if (m.type === 'Low-Level Strike' && g.phaseIdx < 4) { pl.pos.set(canyonCenter(-13000), g.phaseIdx === 3 ? 1900 : 1300, -13000); } else if (/Escort/.test(m.type)) { const q = (g.vars.bigs || []).find((a) => a.alive); if (q) pl.pos.set(q.pos.x + 250, q.pos.y + 120, q.pos.z); } else if (g.navPoint) pl.pos.set(g.navPoint.x, g.navPoint.y + 300, g.navPoint.z);
        g.update(1 / 30, { ...N }); top = Math.max(top, g.phaseIdx); objs.add(g.phaseIdx);
        if (++i % 30 === 0) { const t = g.aircraft.find((a) => a.alive && a.team === 1 && a !== pl) || g.grounds.find((u) => u.alive && u.team === 1 && u.objective); if (t) t.damage(1e6, pl); } }
      out.push([m.id, m.name, m.type, fin ? (fin.win ? 'WIN' : 'LOST: ' + fin.reason) : m.survival ? 'endless, wave ' + g.wave : 'NOT FINISHED: ' + g.objective, Math.round(g.time) + 's', 'phases ' + objs.size].join(' | ')); app.leaveBattle(); } return out; }, [N, process.argv[2]]);
  console.log(r.join('\n')); console.log(errs[0] || 'no errors'); await b.close(); })();
