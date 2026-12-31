// Renders the launcher icon (original artwork drawn on a canvas) to the Android mipmap folders.
// Usage: node tools/make-icons.js   (needs playwright + chromium)
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const sizes = { mdpi: 48, hdpi: 72, xhdpi: 96, xxhdpi: 144, xxxhdpi: 192 };
const html = `<canvas id="c" width="512" height="512"></canvas><script>
const g = document.getElementById('c').getContext('2d');
const bg = g.createLinearGradient(0, 0, 0, 512); bg.addColorStop(0, '#16385c'); bg.addColorStop(1, '#0a1017');
g.fillStyle = bg; g.beginPath(); g.roundRect(0, 0, 512, 512, 96); g.fill();
g.strokeStyle = 'rgba(88,213,255,0.25)'; g.lineWidth = 6;
for (const r of [150, 215]) { g.beginPath(); g.arc(256, 268, r, 0, 7); g.stroke(); }
g.save(); g.translate(256, 268); g.rotate(-0.5);
const jet = (c) => { g.fillStyle = c; g.beginPath();
  g.moveTo(0, -190); g.lineTo(22, -110); g.lineTo(30, -30); g.lineTo(170, 80); g.lineTo(170, 112); g.lineTo(34, 84);
  g.lineTo(30, 130); g.lineTo(84, 172); g.lineTo(84, 192); g.lineTo(0, 176);
  g.lineTo(-84, 192); g.lineTo(-84, 172); g.lineTo(-30, 130); g.lineTo(-34, 84); g.lineTo(-170, 112); g.lineTo(-170, 80); g.lineTo(-30, -30); g.lineTo(-22, -110); g.closePath(); g.fill(); };
g.translate(10, 14); jet('rgba(0,0,0,0.45)'); g.translate(-10, -14);
const jg = g.createLinearGradient(-170, 0, 170, 0); jg.addColorStop(0, '#ffcf5a'); jg.addColorStop(0.5, '#ffb229'); jg.addColorStop(1, '#e07d0c');
jet(jg);
g.fillStyle = '#14202c'; g.beginPath(); g.ellipse(0, -96, 11, 34, 0, 0, 7); g.fill();
g.restore();
</script>`;
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 512, height: 512 }, deviceScaleFactor: 1 });
  await p.setContent(`<body style="margin:0;background:transparent">${html}</body>`);
  for (const [d, s] of Object.entries(sizes)) {
    const data = await p.evaluate((s) => { const c = document.createElement('canvas'); c.width = c.height = s; const x = c.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(document.getElementById('c'), 0, 0, s, s); return c.toDataURL('image/png').split(',')[1]; }, s);
    const dir = path.join(__dirname, '..', 'android', 'res', 'mipmap-' + d);
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, 'ic_launcher.png'), Buffer.from(data, 'base64'));
  }
  const big = await p.evaluate(() => document.getElementById('c').toDataURL('image/png').split(',')[1]);
  fs.writeFileSync(path.join(__dirname, '..', 'www', 'icon.png'), Buffer.from(big, 'base64'));
  await b.close();
  console.log('icons written');
})();
