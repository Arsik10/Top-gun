// node shot.js name '{"q":2}' map tod jet x agl z heading steps ctl
const { open, N } = require('./lib');
const [, , name, opt, map, tod, jet, x, agl, z, hdg, secs, ctl] = process.argv;
(async () => {
  const { b, p, errs } = await open(JSON.parse(opt || '{}'));
  if (map === 'menu') { await p.evaluate((j) => { app.ui.on_go('hangar'); app.ui.on_jet(j); app.hangar.rot = -0.9; app.hangar.drag = true; }, tod); await p.waitForTimeout(2500); }
  else {
    const t = await p.evaluate(([map, tod, jet, x, agl, z, hdg, secs, C]) => {
      const { save, buildMode } = __dbg; save.s.current = jet; save.jetState(jet).paint = C.paint || 'grey';
      const m = buildMode('free', 'veteran', 1); Object.assign(m, { map, tod, seed: C.seed || 7, start: { x: +x, z: +z, y: 0, agl: +agl, heading: +hdg } });
      const t0 = performance.now(); app.startMission(m); const ms = performance.now() - t0; const g = app.game; g.radioMsg = null;
      app.state = 'hold'; for (let i = 0; i < +secs * 30; i++) g.update(1 / 30, C); g.radioMsg = null; g.objFlash = 0;
      if (C.look) { g.look.yaw = C.look[0]; g.look.pitch = C.look[1]; g.look.hold = 99; for (let i = 0; i < 15; i++) g.update(1 / 30, C); }
      app.frame = () => {}; for (let i = 0; i < 2; i++) { g.update(1 / 30, C); app.draw(g.scene, g.camera, g, 1 / 30); } app.hud.draw(g, 0, app.touchOn);
      return Math.round(ms);
    }, [map, tod, jet, x, agl, z, hdg, secs, { ...N, ...JSON.parse(ctl || '{}') }]);
    console.log(name, 'mission start ms', t);
    await p.waitForTimeout(300);
  }
  await p.screenshot({ path: name + '.png', timeout: 60000 }); console.log(name, errs.slice(0, 3).join('\n') || 'no errors'); await b.close();
})();
