# Turns the two renders (r/p3.npy, r/ip.npy) into every picture the game needs.
import os, sys
from grade import *
from PIL import ImageDraw
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = sys.argv[1] if len(sys.argv) > 1 else os.path.join(HERE, '..', '..'); RES = f'{ROOT}/android/res'
def backdrop(S): # sky blue with soft rays
    y, x = np.mgrid[0:S, 0:S].astype(np.float32) / S - 0.5; r = np.hypot(x, y); a = np.arctan2(y, x); rng = np.random.default_rng(5); t = np.clip(r / 0.72, 0, 1)[..., None] ** 0.8
    img = np.array((0.16, 0.55, 0.98), np.float32) * (1 - t) + np.array((0.01, 0.04, 0.18), np.float32) * t; rays = sum(np.cos(a * k + p) * w for k, p, w in ((9, 0.4, 0.5), (17, 2.1, 0.3), (31, 4.4, 0.2))); img *= (1 + 0.22 * np.clip(rays, -1, 1) * np.clip(r * 2.4, 0, 1))[..., None]
    nz = sum(gaussian_filter(rng.standard_normal((S, S)).astype(np.float32), S * s) * S * s * 3.2 * w for s, w in ((0.10, 0.5), (0.045, 0.3), (0.02, 0.2))); return Image.fromarray((np.clip(img * (1 + 0.20 * np.clip(nz, -1.5, 1.5))[..., None], 0, 1) ** (1 / 1.75) * 255).astype(np.uint8)).convert('RGBA')
def mark(a): # the G and its jet with a soft shadow, transparent around it
    n = a.shape[0]; im = cut(a, 1.05, 0.22, 1.5, (n / 130, n / 40, n / 14)); sh = Image.new('RGBA', im.size); sh.putalpha(Image.fromarray((np.clip(gaussian_filter(a[..., 3], n / 40), 0, 1) * 185).astype(np.uint8))); sh.alpha_composite(im); return sh
def rounded(im, k=0.21): S = im.size[0]; m = Image.new('L', (S * 4, S * 4)); ImageDraw.Draw(m).rounded_rectangle((0, 0, S * 4 - 1, S * 4 - 1), S * 4 * k, fill=255); im = im.copy(); im.putalpha(m.resize((S, S), Image.LANCZOS)); return im
def save(im, p): os.makedirs(os.path.dirname(p), exist_ok=True); im.save(p, optimize=True)
W = np.load(f'{HERE}/r/p3.npy'); logo = cut(W, radii=(5, 18, 50)); ys, xs = np.where(np.asarray(logo)[..., 3] > 10); m = 6; logo = logo.crop((max(0, xs.min() - m), max(0, ys.min() - m), xs.max() + m, ys.max() + m)); k = 1400 / logo.width; logo = logo.resize((1400, round(logo.height * k)), Image.LANCZOS); logo.save(f'{ROOT}/www/logo.webp', quality=88, alpha_quality=90, method=6)
G = mark(np.load(f'{HERE}/r/ip.npy')); n = G.width; full = backdrop(n); full.alpha_composite(G); icon = lambda s: rounded(full.resize((s, s), Image.LANCZOS))
save(icon(256), f'{ROOT}/www/icon.png'); [save(icon(s), f'{RES}/mipmap-{d}/ic_launcher.png') for d, s in dict(mdpi=48, hdpi=72, xhdpi=96, xxhdpi=144, xxxhdpi=192).items()]
# Android 8+: separate layers of 108 dp, of which a launcher shows the middle 72; the drawing stays inside a 70 dp circle
S = 432; al = np.load(f'{HERE}/r/ip.npy')[..., 3] > 0.5; ys, xs = np.where(al); P = np.stack([xs, ys], 1)[::97].astype(float); c = (P.min(0) + P.max(0)) / 2
for _ in range(400): d = P - c; r = np.hypot(*d.T); i = r.argmax(); c += d[i] / r[i] * 0.6
R = np.hypot(*(P - c).T).max(); k = (70 / 108 * S / 2) / R; q = G.resize((round(n * k),) * 2, Image.LANCZOS); fg = Image.new('RGBA', (S, S)); x, y = round(S / 2 - c[0] * k), round(S / 2 - c[1] * k); fg.alpha_composite(q, (max(0, x), max(0, y)), (max(0, -x), max(0, -y))); save(fg, f'{RES}/mipmap-xxxhdpi/ic_fg.png'); save(backdrop(S).convert('RGB'), f'{RES}/mipmap-xxxhdpi/ic_bg.png')
print('logo', logo.size, os.path.getsize(f'{ROOT}/www/logo.webp') // 1024, 'KB')
