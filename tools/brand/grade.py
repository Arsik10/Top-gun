# turns linear renders into finished pictures: bloom, filmic curve, transparency for glows
import numpy as np
from PIL import Image, ImageFilter
from scipy.ndimage import gaussian_filter
def blur(a, r): return gaussian_filter(a.astype(np.float32), (r, r, 0), truncate=3)
def bloom(a, amount=0.35, thr=1.0, radii=(4, 14, 40)):
    b = np.clip(a[..., :3] - thr, 0, 12); g = sum(blur(b, r) * w for r, w in zip(radii, (0.5, 0.3, 0.2))) * amount * 3; o = a.copy(); o[..., :3] += g; return o
def film(x): x = np.maximum(x, 0) * 0.82; return np.clip((x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14), 0, 1) ** (1 / 2.2)
def cut(a, exposure=1.0, amount=0.24, thr=1.5, radii=(4, 14, 40)):
    """straight-alpha RGBA picture; light that has no solid behind it becomes see-through glow"""
    a = bloom(a * np.array([exposure] * 3 + [1], np.float32), amount, thr, radii); c = film(a[..., :3]); al = np.clip(a[..., 3], 0, 1); H, W = al.shape; ey, ex = np.minimum(np.arange(H), np.arange(H)[::-1]) / (0.07 * W), np.minimum(np.arange(W), np.arange(W)[::-1]) / (0.07 * W); fade = np.clip(np.minimum(ey[:, None], ex[None, :]), 0, 1); fade = fade * fade * (3 - 2 * fade); c = c * (al + (1 - al) * fade)[..., None]; al = np.maximum(al, np.clip(c.max(2) * 1.0, 0, 1) * (1 - al) + al); rgb = np.clip(c / np.maximum(al, 1e-4)[..., None], 0, 1); return Image.fromarray((np.concatenate([rgb, al[..., None]], 2) * 255 + 0.5).astype(np.uint8), 'RGBA')
