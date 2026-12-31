from common import *
start(512, 512); studio()
c0, r, W = (0.0, 0.80), 0.62, 0.50; bowl = arc(*c0, r, 180, -180, 72); stem = bez((-r, 0.80), (-r, 1.65), (-0.1, 2.1), (0.62, 2.36), 30)
G = unary_union([LineString(bowl).buffer(W / 2, cap_style='flat', quad_segs=24), LineString(stem).buffer(W / 2, cap_style='flat', quad_segs=24)]).buffer(0.001); six = solid(G, (steel((0, 2.6)), chrome(), dark()), 0.24, 0.06); bk = backing([G], 0.13); path = bowl[6:] + stem[1:]; n = len(path); seg = 34
for i in range(seg):
    a, b = int(i * (n - 1) / seg), int((i + 1) * (n - 1) / seg); t = (i + 1) / seg; P = [(x, -0.33, z) for x, z in path[a:b + 1]]; tube(P, [0.035 + 0.045 * t] * len(P), emit(f'e{i}', (1, 0.16 + 0.36 * t ** 3, 0.02 + 0.16 * t ** 4), 1.6 + 11 * t ** 2.2))
j = jet(F22, 2.2, 1.4); tip = path[-1]; aim(j, (0.88, -0.12, 0.46), roll=-18, pitch=8); j.location = (tip[0] + 0.42, -0.62, tip[1] + 0.22); lights(0.2, 1.3, 1.0); fit([bk, j], pad=0.045); render('i1')
