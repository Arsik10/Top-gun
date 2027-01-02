const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const errs = [];
  const ctx = await b.newContext({ viewport: { width: 844, height: 390 }, hasTouch: true, isMobile: true });
  const p = await ctx.newPage();
  p.on('pageerror', (e) => errs.push('PAGEERROR: ' + e.message + (e.stack || '').split('\n').slice(0, 4).join(' | ')));
  await p.addInitScript(() => { localStorage.setItem('skytalon_save_v1', JSON.stringify({ settings: { speed: 'throttle', quality: 1 } })); }); await p.goto('file://' + require('path').join(__dirname, '../../www/index.html'));
  await p.waitForTimeout(800);
  await p.evaluate(() => app.ui.go('main'));
  // touch controls
  await p.tap('[data-act="go:modes"]'); await p.tap('[data-act="mode:free"]'); await p.tap('[data-act="launch"]');
  await p.waitForTimeout(1000);
  const vis = await p.evaluate(() => ({ touch: getComputedStyle(document.getElementById('touch')).display, pause: getComputedStyle(document.getElementById('pauseBtn')).display }));
  console.log('touch ui', JSON.stringify(vis));
  const cdp = await ctx.newCDPSession(p);
  const tp = (pts, type) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: pts });
  await tp([{ x: 150, y: 250, id: 1 }], 'touchStart');
  await tp([{ x: 150, y: 310, id: 1 }], 'touchMove');           // pull back -> pitch up
  const gunBox = await p.locator('.tb.gun').boundingBox();
  await tp([{ x: 150, y: 310, id: 1 }, { x: gunBox.x + gunBox.width / 2, y: gunBox.y + gunBox.height / 2, id: 2 }], 'touchStart'); // second finger on GUN
  await p.waitForTimeout(900);
  const st = await p.evaluate(() => { const pl = app.game.player; return { stick: app.input.stick, heldGun: app.input.held.gun, pitchIn: +pl.input.pitch.toFixed(2), fy: +pl.fwd.y.toFixed(2), ammo: pl.gun.ammo, knob: getComputedStyle(document.getElementById('stickKnob')).display }; });
  console.log('two-finger', JSON.stringify(st));
  await tp([], 'touchEnd');
  const thr = await p.locator('#thr').boundingBox();
  await p.touchscreen.tap(thr.x + thr.width / 2, thr.y + 4);
  await p.waitForTimeout(300);
  console.log('throttle tap top', JSON.stringify(await p.evaluate(() => ({ thr: app.input.throttle, ab: app.input.ab }))));
  await p.tap('#pauseBtn'); await p.waitForTimeout(300);
  console.log('state', await p.evaluate(() => app.state));
  console.log(errs.join('\n') || 'no errors');
  await b.close();
})();
