from grade import *; from icon import compose, rounded
from PIL import ImageDraw, ImageFont, ImageEnhance
NAMES = ['ON YOUR SIX', 'LAST ACE', "FIGHT'S ON", 'JET FURY', 'IRON FALCONS', 'ZONE FIVE']; W, H, G = 960, 560, 14
F = lambda s: ImageFont.truetype('fonts/barlow-condensed.ttf', s)
def card(n, w=W, h=H, label=True):
    bg = Image.open(f'r/bg{n}.jpg').convert('RGB').resize((w, h), Image.LANCZOS); a = np.asarray(bg, np.float32) / 255; a = blur(a, 2.2); y, x = np.mgrid[0:h, 0:w].astype(np.float32); d = np.clip(1.15 - 1.05 * np.exp(-(((x / w - 0.5) / 0.46) ** 2 + ((y / h - 0.46) / 0.40) ** 2)), 0.30, 1); d *= np.clip(1.25 - (y / h) ** 3 * 0.85, 0, 1); a = a * d[..., None] * np.array((0.82, 0.86, 0.95))
    im = Image.fromarray((np.clip(a, 0, 1) * 255).astype(np.uint8)).convert('RGBA'); L = np.load(f'r/l{n}.npy'); lg = cut(L); k = 0.90 * w / lg.width; lg = lg.resize((int(lg.width * k), int(lg.height * k)), Image.LANCZOS); x0, y0 = (w - lg.width) // 2, int(h * 0.42 - lg.height / 2)
    al = np.asarray(Image.fromarray((np.clip(L[..., 3], 0, 1) * 255).astype(np.uint8)).resize(lg.size), np.float32) / 255; pad = np.zeros((h, w), np.float32); ys, xs = max(0, y0 + 12), x0; sub = al[max(0, -(y0 + 12)):][: h - ys]; pad[ys:ys + sub.shape[0], xs:xs + sub.shape[1]] = sub; sh = Image.new('RGBA', (w, h)); sh.putalpha(Image.fromarray((np.clip(gaussian_filter(pad, 16), 0, 1) * 200).astype(np.uint8))); im.alpha_composite(sh); im.alpha_composite(lg, (max(0, x0), max(0, y0)), (max(0, -x0), max(0, -y0)))
    if label:
        dr = ImageDraw.Draw(im); dr.ellipse((20, h - 92, 92, h - 20), fill=(255, 178, 41)); f = F(60); b = dr.textbbox((0, 0), str(n), font=f); dr.text((56 - (b[0] + b[2]) / 2, h - 56 - (b[1] + b[3]) / 2), str(n), font=f, fill=(10, 16, 23)); dr.text((112, h - 82), NAMES[n - 1], font=F(50), fill=(255, 255, 255)); ic = rounded(compose(n, 132)); im.alpha_composite(ic, (w - 156, h - 152))
    return im.convert('RGB')
if __name__ == '__main__':
    o = Image.new('RGB', (W * 2 + G * 3, H * 3 + G * 4), (6, 11, 17))
    for i in range(6): o.paste(card(i + 1), (G + (i % 2) * (W + G), G + (i // 2) * (H + G)))
    o.save('names2.png', optimize=True)
