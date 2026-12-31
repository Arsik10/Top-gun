from common import *
start(1100, 520); studio(warm=(1.0, 0.72, 0.45))
half = bez((0, 2.62), (0.18, 2.2), (1.14, 1.72), (1.14, 1.02), 26) + bez((1.14, 1.02), (1.14, 0.52), (0.5, 0.36), (0.17, 0.72), 22)[1:] + bez((0.17, 0.72), (0.2, 0.4), (0.3, 0.16), (0.5, 0.0), 10)[1:]; X = 1.24
P = affinity.translate(Polygon(half + [(-x, z) for x, z in half[::-1]][:-1]).buffer(0), X, 0); rim = solid(P.buffer(0.11), (gold((0, 2.6)), goldedge(), gold((0, 2.6))), 0.18, 0.05); solid(P.buffer(-0.015), (black(), goldedge(), black()), 0.25, 0.03)
j = jet(F22, 1.72, 1.8, flame_len=0.85); repaint(j, metal('gj', rgb('#ffcf6b'), rough=0.24, wear=0.35, bump=0.1)); aim(j, (0, -0.10, 1)); j.location = (X, -0.45, 1.36)
a, ga, _ = word('LAST', 'tektur', steel, chrome(), 1.02, 2.72, 1.42); b, gb, _ = word('ACE', 'tektur', gold, goldedge(), 1.24, 2.72, 0.02, fit=ga.bounds[2] - ga.bounds[0]); bk = backing([ga, gb])
lights(3, 1.3, fire=(1, 0.5, 0.18)); fit([bk, rim], pad=0.025); render('l2')
