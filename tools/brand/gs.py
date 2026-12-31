# the G: a hard turn flown clockwise from the inner bar, round the bottom and over the top, leaving to the right
from common import *
def g_path(R=0.86, cz=1.07, arm=((0.85, 0.0), (1.55, 0.10), (2.25, 0.42)), bar=0.02):
    ring = arc(0, cz, R, 0, -270, 110); top = cz + R; return [(bar, cz - 0.10), (R - 0.24, cz - 0.10)], ring, bez((0, top), (arm[0][0], top + arm[0][1]), (arm[1][0], top + arm[1][1]), (arm[2][0], top + arm[2][1]), 34)
def g_shape(W=0.44, tip=0.30, **k):
    bar, ring, arm = g_path(**k); cz = k.get('cz', 1.07); R = k.get('R', 0.86); body = LineString(ring).buffer(W / 2, cap_style='flat', quad_segs=32); b = Polygon([(bar[0][0], cz - 0.10 - W * 0.42), (R + W / 2, cz - 0.10 - W * 0.42), (R + W / 2, cz + W * 0.42 - 0.10), (bar[0][0] - 0.0, cz + W * 0.42 - 0.10)])
    P, n = [], len(arm); U, D = [], [] # the arm narrows towards the jet
    for i, (x, z) in enumerate(arm): a, c = arm[max(0, i - 1)], arm[min(n - 1, i + 1)]; dx, dz = c[0] - a[0], c[1] - a[1]; l = math.hypot(dx, dz); h = (W + (tip - W) * (i / (n - 1)) ** 1.3) / 2; U.append((x - dz / l * h, z + dx / l * h)); D.append((x + dz / l * h, z - dx / l * h))
    return unary_union([body, b, Polygon(U + D[::-1]).buffer(0)]).buffer(0.001)
def trail(pts, y, r0=0.018, r1=0.05, seg=44, k=1.0):
    n = len(pts)
    for i in range(seg): a, b = int(i * (n - 1) / seg), int((i + 1) * (n - 1) / seg); t = (i + 1) / seg; P = [(x, y, z) for x, z in pts[a:b + 1]]; tube(P, [r0 + (r1 - r0) * t] * len(P), emit(f'e{i}', (1, 0.20 + 0.45 * t ** 3, 0.03 + 0.30 * t ** 4), (1.4 + 11 * t ** 2.2) * k))
def even(pts, step=0.02): # same spacing everywhere, so the glow grows evenly
    L = LineString(pts); n = int(L.length / step); return [tuple(L.interpolate(i / n, normalized=True).coords[0]) for i in range(n + 1)]
