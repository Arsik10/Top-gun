# falcon head facing right, as separate plates (units ~ 0..10)
import math
from shapely.geometry import Polygon
from shapely.ops import unary_union
def bz(p0, p1, p2, p3, n=16): return [tuple((1 - t) ** 3 * a + 3 * (1 - t) ** 2 * t * b + 3 * (1 - t) * t * t * c + t ** 3 * d for a, b, c, d in zip(p0, p1, p2, p3)) for t in (i / n for i in range(n + 1))]
def feather(cx, cy, ang, ln, w, cv): # swept blade: widest near the root, needle tip, bent along its length
    U, D = [], []
    for i in range(25):
        t = i / 24; a = math.radians(ang + cv * t); x, y = cx + ln * t * math.cos(a), cy + ln * t * math.sin(a); h = w * (1 - t) ** 0.85 * (0.72 + 1.5 * t * (1 - t)); n = a + math.radians(cv * t) + math.pi / 2; U.append((x + h * math.cos(n), y + h * math.sin(n))); D.append((x - h * math.cos(n), y - h * math.sin(n)))
    return Polygon(U + D[::-1]).buffer(0)
beak = Polygon(bz((7.35, 6.72), (8.6, 6.72), (9.85, 6.0), (9.72, 4.15)) + bz((9.72, 4.15), (9.45, 4.75), (9.2, 4.85), (8.95, 4.72))[1:] + [(8.72, 4.98), (7.55, 5.08), (7.2, 5.7)]).buffer(0)
jaw = Polygon([(7.5, 4.92), (8.65, 4.8), (9.0, 4.55)] + bz((9.0, 4.55), (8.8, 4.05), (8.1, 3.85), (7.2, 3.95))[1:] + [(7.2, 4.5)]).buffer(0)
head = Polygon(bz((7.32, 6.74), (6.5, 7.9), (4.9, 8.45), (2.7, 8.25)) + [(3.35, 7.45), (2.15, 7.0), (3.05, 6.25), (2.1, 5.55), (3.2, 5.05), (2.7, 4.1), (3.9, 4.05), (3.9, 2.9), (4.95, 3.35), (5.45, 2.3)] + bz((5.45, 2.3), (6.1, 2.8), (6.8, 3.3), (7.12, 3.95))[1:] + [(7.4, 4.9), (7.12, 5.7)]).buffer(0)
eye = Polygon([(5.35, 6.35), (6.95, 5.92), (6.6, 5.62), (5.95, 5.6), (5.5, 5.85)])
brow = Polygon([(3.9, 7.35), (5.9, 6.95), (7.3, 6.22), (7.1, 5.95), (5.4, 6.48), (4.3, 6.75)])
mask = Polygon([(4.4, 6.35), (5.2, 5.75), (5.95, 5.42), (7.0, 5.42), (7.1, 4.9), (6.75, 4.0), (5.75, 2.95), (5.55, 3.9), (5.3, 4.7), (4.55, 5.35)]).buffer(0)
back = [feather(3.8, 7.35, 176, 7.4, 0.95, 7), feather(3.7, 6.35, 186, 7.7, 1.0, 9), feather(3.8, 5.45, 197, 7.3, 1.0, 11), feather(4.2, 4.6, 210, 6.6, 1.0, 12), feather(4.9, 3.9, 225, 5.6, 0.95, 12), feather(5.7, 3.4, 240, 4.2, 0.8, 10)]
front = [feather(3.9, 6.95, 181, 4.6, 0.85, 7), feather(3.9, 5.95, 192, 4.7, 0.9, 9), feather(4.1, 5.05, 205, 4.4, 0.9, 11), feather(4.7, 4.25, 220, 3.8, 0.85, 12), feather(5.5, 3.7, 236, 2.9, 0.7, 10)]
if __name__ == '__main__':
    from PIL import Image, ImageDraw
    im = Image.new('RGB', (1800, 1280), (16, 28, 44)); d = ImageDraw.Draw(im); T = lambda P: [(560 + x * 116, 1160 - y * 118) for x, y in P]
    def fill(g, c): [d.polygon(T(p.exterior.coords), fill=c) for p in (g.geoms if hasattr(g, 'geoms') else [g])]
    fill(unary_union([beak, jaw, head] + back + front).buffer(0.2), (6, 9, 14))
    for i, f in enumerate(back): fill(f, (6, 9, 14)); fill(f.buffer(-0.07), (70 + 8 * i, 82 + 8 * i, 102 + 8 * i))
    for i, f in enumerate(front): fill(f, (6, 9, 14)); fill(f.buffer(-0.07), (140 + 12 * i, 152 + 12 * i, 170 + 12 * i))
    fill(head, (6, 9, 14)); fill(head.buffer(-0.07), (226, 231, 238)); fill(mask.buffer(-0.04), (40, 50, 66)); fill(brow, (120, 134, 156)); fill(beak.buffer(-0.05), (255, 170, 50)); fill(jaw.buffer(-0.05), (214, 120, 30)); fill(eye, (255, 90, 20)); im.resize((900, 640), 1).save('r/falcon.png')
