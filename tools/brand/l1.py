from common import *
start(1100, 520); studio()
c0, r, W = (0.0, 0.80), 0.64, 0.42; bowl = arc(*c0, r, 180, -180, 72); stem = bez((-r, 0.80), (-r, 1.75), (0.0, 2.25), (0.80, 2.50), 30); X = 5.5
G = affinity.translate(unary_union([LineString(bowl).buffer(W / 2, cap_style='flat', quad_segs=24), LineString(stem).buffer(W / 2, cap_style='flat', quad_segs=24)]).buffer(0.001), X, 0); mv = lambda P: [(x + X, z) for x, z in P]
six = solid(G, (steel((0, 2.6)), chrome(), dark()), 0.24, 0.05, y=-0.05); path = mv(bowl[6:]) + mv(stem[1:]); n = len(path); seg = 34
for i in range(seg): # burner trail, hotter towards the jet
    a, b = int(i * (n - 1) / seg), int((i + 1) * (n - 1) / seg); t = (i + 1) / seg; P = [(x, -0.37, z) for x, z in path[a:b + 1]]; tube(P, [0.018 + 0.03 * t] * len(P), emit(f'e{i}', (1, 0.16 + 0.36 * t ** 3, 0.02 + 0.16 * t ** 4), 1.2 + 11 * t ** 2.2))
j = jet(F22, 2.05, 1.3); tip = path[-1]; aim(j, (0.93, -0.12, 0.36), roll=-24, pitch=8); j.location = (tip[0] + 0.62, -0.6, tip[1] + 0.24)
y, gy, _ = word('YOUR', 'russo-one', steel, chrome(), 1.12, 0, 0.0); w = gy.bounds[2]; on, go, _ = word('ON', 'russo-one', steel, chrome(), 1.12, w, 1.36, align='RIGHT'); L = go.bounds[0]; bars = []
for i in range(3): z = 1.36 + 0.06 + i * 0.37; x0 = 0.02 + 0.26 * (2 - i); bars.append(Polygon([(x0, z), (L - 0.17, z), (L - 0.17, z + 0.23), (x0 + 0.2, z + 0.23)]))
solid(unary_union(bars), (hot((1.36, 2.48)), goldedge(), dark()), 0.14, 0.025); bk = backing([gy, go, *bars, G]); lights(3.2, 1.2); fit([bk, six, j], pad=0.025); render('l1')
