from gs import *
from shapely import transform
start(1500, 470); studio(); F = 'kanit'; H0, H1 = 0.98, 1.62
raw = unary_union([g for _, g in letters('PULLING', F, 1.0, track=0.012)]); W = raw.bounds[2] * 1.22; k = W / raw.bounds[2]
pull = lambda g: transform(g, lambda p: np.stack([p[:, 0] * k, p[:, 1] * (H0 + (H1 - H0) * (p[:, 0] * k / W) ** 1.25)], 1)) # the word is stretched up into the turn
GA = pull(raw.segmentize(0.06)); solid(GA, (steel((0, 1.5)), chrome(), dark()), 0.17, 0.035)
X = W + 1.20; shp = dict(R=0.92, cz=1.13, arm=((0.75, 0.0), (1.30, 0.07), (1.86, 0.36))); G = affinity.translate(g_shape(W=0.47, tip=0.31, **shp), X, 0); solid(G, (hot((0, 2.35)), goldedge(), dark()), 0.24, 0.05, y=-0.04); s, gs_, _ = word('S', F, hot, goldedge(), 1.30, X + 1.25, 0.0)
bar, ring, arm = g_path(**shp); P = [(x + X, z) for x, z in even(ring[6:] + arm[1:])]; trail(P, -0.36, 0.02, 0.055); j = jet(F22, 2.35, 1.5, flame_len=0.8); aim(j, (0.93, -0.14, 0.36), roll=-26, pitch=8); j.location = (P[-1][0] + 0.68, -0.66, P[-1][1] + 0.27)
bk = backing([GA, G, gs_]); lights(4.6, 1.1); fit([bk, j], pad=0.03); render('p3')
