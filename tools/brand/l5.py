from common import *
import falcon as fa
start(1100, 520); studio(); K = 0.30; T = lambda g: affinity.translate(affinity.scale(g, K, K, origin=(0, 0)), 1.18, -0.02); Z = (0.0, 2.6)
plate_ = solid(unary_union([T(g) for g in [fa.beak, fa.jaw, fa.head, *fa.back, *fa.front]]).buffer(0.075, join_style=2, mitre_limit=1.6), (dark(),) * 3, 0.12, 0.02, 0.22)
dk = metal('dk', [(0, (0.05, 0.065, 0.09)), (1, (0.22, 0.27, 0.36))], rough=0.3, z=Z, wear=0.25, scale=1.6, bump=0.12); lt = metal('lt', [(0, (0.18, 0.22, 0.28)), (1, (0.62, 0.68, 0.78))], rough=0.28, z=Z, wear=0.22, scale=1.6, bump=0.12); wh = metal('wh', [(0, (0.45, 0.49, 0.56)), (1, (0.95, 0.97, 1.0))], rough=0.3, z=Z, wear=0.2, scale=1.6, bump=0.12)
for i, f in enumerate(fa.back): solid(T(f).buffer(-0.012), (dk, chrome(), dark()), 0.05, 0.03, 0.10 - 0.006 * i)
for i, f in enumerate(fa.front): solid(T(f).buffer(-0.012), (lt, chrome(), dark()), 0.05, 0.03, 0.0 - 0.006 * i)
solid(T(fa.head).buffer(-0.01), (wh, chrome(), dark()), 0.09, 0.04, -0.14); solid(T(fa.mask), (black((0.01, 0.014, 0.022)), chrome(), dark()), 0.05, 0.015, -0.22); solid(T(fa.beak).buffer(-0.01), (gold((1.0, 1.9)), goldedge(), dark()), 0.12, 0.05, -0.15); solid(T(fa.jaw).buffer(-0.01), (gold((0.9, 1.8)), goldedge(), dark()), 0.08, 0.03, -0.10)
solid(T(fa.eye), (emit('eye', (1, 0.20, 0.02), 4.5),) * 3, 0.05, 0.005, -0.24); solid(T(fa.brow), (steel(Z), chrome(), dark()), 0.09, 0.03, -0.24)
X = 4.35; b, gb, _ = word('FALCONS', 'saira-stencil-one', blue, chrome(), 1.0, X, 0.0); a, ga, _ = word('IRON', 'saira-stencil-one', steel, chrome(), 1.36, X, 1.24, fit=gb.bounds[2] - gb.bounds[0], track=0.02); bk = backing([ga, gb])
lights(3.8, 1.2, fire=(0.25, 0.55, 1), sky=(0.75, 0.88, 1)); fit([bk, plate_], pad=0.025); render('l5')
