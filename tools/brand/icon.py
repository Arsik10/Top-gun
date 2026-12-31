# puts an icon render on its background: icon.py n size out
import sys
from grade import *
def backdrop(n, S):
    y, x = np.mgrid[0:S, 0:S].astype(np.float32) / S - 0.5; r = np.hypot(x, y); a = np.arctan2(y, x); rng = np.random.default_rng(n)
    C = {1: ((0.10, 0.62, 0.90), (0.01, 0.05, 0.16)), 2: ((0.62, 0.05, 0.07), (0.05, 0.0, 0.02)), 3: ((0.55, 0.62, 0.75), (0.03, 0.03, 0.08)), 4: ((1.0, 0.62, 0.16), (0.42, 0.03, 0.01)), 5: ((0.16, 0.55, 0.98), (0.01, 0.04, 0.18)), 6: ((0.46, 0.16, 0.86), (0.03, 0.01, 0.12))}[n]; c0, c1 = (np.array(c, np.float32) for c in C)
    cx, cy = {1: (0.05, -0.05), 4: (-0.28, 0.30)}.get(n, (0, 0)); rr = np.hypot(x - cx, y - cy); aa = np.arctan2(y - cy, x - cx); t = np.clip(rr / 0.72, 0, 1)[..., None] ** 0.8; img = c0 * (1 - t) + c1 * t
    rays = sum(np.cos(aa * k + p) * w for k, p, w in ((9, 0.4, 0.5), (17, 2.1, 0.3), (31, 4.4, 0.2))); img *= (1 + 0.22 * np.clip(rays, -1, 1) * np.clip(rr * 2.4, 0, 1))[..., None]
    nz = sum(gaussian_filter(rng.standard_normal((S, S)).astype(np.float32), S * s) * S * s * 3.2 * w for s, w in ((0.10, 0.5), (0.045, 0.3), (0.02, 0.2))); img *= (1 + 0.20 * np.clip(nz, -1.5, 1.5))[..., None]
    if n == 3: k = (1 / (1 + np.exp(-(x * 60))))[..., None]; img = (np.array((0.95, 0.10, 0.06)) * (1 - k) + np.array((0.06, 0.38, 0.98)) * k) * (1.05 - 1.15 * r[..., None]) * (1 + 0.2 * np.clip(nz, -1, 1))[..., None]
    return np.clip(img, 0, 1) ** (1 / 1.75)
def compose(n, size=None):
    a = np.load(f'r/i{n}.npy'); S = a.shape[0]; bg = Image.fromarray((backdrop(n, S) * 255).astype(np.uint8)).convert('RGBA'); im = cut(a, 1.05, 0.22, 1.5, (S / 130, S / 40, S / 14)); sh = Image.new('RGBA', im.size); al = Image.fromarray((np.clip(gaussian_filter(a[..., 3], S / 40), 0, 1) * 185).astype(np.uint8)); sh.putalpha(al); bg.alpha_composite(sh, (0, 0)); bg.alpha_composite(im); return bg.resize((size, size), Image.LANCZOS) if size and size != S else bg
def rounded(im, k=0.21):
    from PIL import ImageDraw
    S = im.size[0]; m = Image.new('L', (S * 4, S * 4)); ImageDraw.Draw(m).rounded_rectangle((0, 0, S * 4 - 1, S * 4 - 1), S * 4 * k, fill=255); im = im.copy(); im.putalpha(m.resize((S, S), Image.LANCZOS)); return im
if __name__ == '__main__':
    o = Image.new('RGB', (390 * 6, 470), (8, 12, 18))
    for i in range(6): im = compose(i + 1, 380); o.paste(rounded(im), (i * 390 + 5, 5), rounded(im)); s = rounded(im.resize((60, 60), Image.LANCZOS)); o.paste(s, (i * 390 + 160, 398), s)
    o.save('r/ic2.png')
