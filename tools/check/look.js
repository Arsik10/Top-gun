// free look with real touch events: steer with one finger, swipe with another, press a button with a third
const { open } = require('./lib');
(async () => {
  const { b, p, errs } = await open({ q: 1, w: 844, h: 390, dpr: 1, touch: true, settings: { fps: 30 } });
  await p.evaluate(() => { const { save, buildMode } = __dbg; save.s.current = 'wraith'; save.s.stats.sorties = 0; const m = buildMode('free', 'easy', 1); Object.assign(m, { map: 'isles', tod: 'day', start: { x: 0, z: 3000, y: 0, agl: 1600, heading: 0.6 } }); app.startMission(m); app.game.radioMsg = null; });
  const cdp = await p.context().newCDPSession(p);
  const T = (type, pts) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: pts.map(([id, x, y]) => ({ id, x, y })) });
  const S = () => p.evaluate(() => { const g = app.game, q = g.player; return { yaw: +(g.look.yaw * 57.3).toFixed(0), pitch: +(g.look.pitch * 57.3).toFixed(0), bank: +(q.bank * 57.3).toFixed(0), gun: q.input.gun, t: +g.time.toFixed(1), stick: [+app.input.stick.x.toFixed(2), +app.input.stick.y.toFixed(2)] }; });
  await p.waitForTimeout(2200); await p.screenshot({ path: require('os').tmpdir() + '/lk0.png' });
  // finger 1: stick to the right
  await T('touchStart', [[1, 150, 260]]); await T('touchMove', [[1, 215, 260]]); await p.waitForTimeout(700); console.log('steering      ', JSON.stringify(await S()));
  // finger 2: swipe on the right side while still steering
  await T('touchStart', [[1, 215, 260], [2, 520, 140]]); for (let i = 1; i <= 8; i++) { await T('touchMove', [[1, 215, 260], [2, 520 + i * 18, 140 + i * 2]]); await p.waitForTimeout(40); }
  await p.waitForTimeout(500); console.log('swiped right  ', JSON.stringify(await S())); await p.screenshot({ path: require('os').tmpdir() + '/lk1.png' });
  // finger 3: gun button at the same time
  const r = await p.evaluate(() => { const q = document.querySelector('.tb.gun').getBoundingClientRect(); return [q.x + q.width / 2, q.y + q.height / 2]; });
  await T('touchStart', [[1, 215, 260], [2, 664, 156], [3, ...r]]); await p.waitForTimeout(400); console.log('plus gun held ', JSON.stringify(await S()));
  await T('touchEnd', [[1, 215, 260], [2, 664, 156]]); await p.waitForTimeout(200);
  await T('touchEnd', [[1, 215, 260]]); await p.waitForTimeout(1600); console.log('look released ', JSON.stringify(await S()));
  await T('touchEnd', []); await p.waitForTimeout(1500); console.log('stick released', JSON.stringify(await S()));
  // look straight back with a long swipe
  await T('touchStart', [[4, 440, 200]]); for (let i = 1; i <= 10; i++) { await T('touchMove', [[4, 440 + i * 36, 200]]); await p.waitForTimeout(30); } await p.waitForTimeout(700); console.log('long swipe    ', JSON.stringify(await S())); await p.screenshot({ path: require('os').tmpdir() + '/lk2.png' }); await T('touchEnd', []);
  console.log(errs.join('\n') || 'no errors'); await b.close();
})();
