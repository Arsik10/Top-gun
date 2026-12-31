// Renders the launcher icon (assets/brand/mark.svg on a rounded tile) to the Android mipmap folders and www/icon.png.
// Usage: node tools/make-icons.js   (needs playwright + chromium)
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..'), sizes = { mdpi: 48, hdpi: 72, xhdpi: 96, xxhdpi: 144, xxxhdpi: 192 };
const mark = 'data:image/svg+xml;base64,' + fs.readFileSync(path.join(root, 'assets/brand/mark.svg')).toString('base64');
(async () => {
  const b = await chromium.launch();
  for (const [out, s] of [...Object.entries(sizes).map(([d, s]) => [path.join(root, 'android/res/mipmap-' + d, 'ic_launcher.png'), s]), [path.join(root, 'www/icon.png'), 512]]) {
    const p = await b.newPage({ viewport: { width: s, height: s } }); // drawn at each size, so small icons stay sharp
    await p.setContent(`<style>*{margin:0}body{background:transparent}div{width:${s}px;height:${s}px;border-radius:19%;background:linear-gradient(#1b4a78,#0a1522);display:flex;align-items:center;justify-content:center}img{width:87%;height:87%;object-fit:contain}</style><div><img src="${mark}"></div>`);
    await p.waitForFunction(() => document.images[0].complete);
    fs.mkdirSync(path.dirname(out), { recursive: true }); await p.screenshot({ path: out, omitBackground: true }); await p.close();
  }
  await b.close(); console.log('icons written');
})();
