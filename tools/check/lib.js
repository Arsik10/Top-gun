const { chromium } = require('playwright');
exports.open = async (o = {}) => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', ...(process.env.CHROME_ARGS || '').split(' ').filter(Boolean)] });
  const ctx = await b.newContext({ viewport: { width: o.w || 1120, height: o.h || 560 }, deviceScaleFactor: o.dpr || 1, hasTouch: !!o.touch, isMobile: !!o.touch });
  const p = await ctx.newPage(); const errs = [];
  p.on('pageerror', (e) => errs.push('PAGEERROR ' + e.message + (e.stack || '').split('\n').slice(1, 4).join('|')));
  p.on('console', (m) => { if (m.type() === 'error' || (m.type() === 'warning' && !/GPU stall|swiftshader/i.test(m.text()))) errs.push(m.text().slice(0, 900)); });
  await p.addInitScript((q) => { try { const k = 'skytalon_save_v1', d = JSON.parse(localStorage.getItem(k) || '{}'); d.settings = Object.assign(d.settings || {}, q); localStorage.setItem(k, JSON.stringify(d)); } catch (e) {} }, { quality: o.q === undefined ? 2 : o.q, sound: false, fps: 60, ...(process.env.VIEW ? { view: process.env.VIEW } : {}), ...(o.settings || {}) });
  await p.goto(o.url || process.env.PAGE || 'file://' + require('path').join(__dirname, '../../www/index.html'));
  await p.waitForFunction(() => window.app && window.__dbg, null, { timeout: 30000 });
  await p.evaluate(() => { app.lockRes = true; __dbg.save.s.cheats.allJets = true; });
  return { b, p, errs };
};
exports.N = { pitch: 0, roll: 0, yaw: 0, throttle: 0.8, ab: false, boost: false, brake: false, gun: false, fireHeld: false, firePressed: false, flare: false, nextTarget: false, nextWeapon: false, cam: false, pause: false };
