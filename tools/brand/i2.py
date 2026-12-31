from common import *
start(512, 512); studio(warm=(1.0, 0.72, 0.45))
half = bez((0, 2.62), (0.18, 2.2), (1.24, 1.72), (1.24, 1.0), 26) + bez((1.24, 1.0), (1.24, 0.46), (0.54, 0.32), (0.19, 0.70), 22)[1:] + bez((0.19, 0.70), (0.22, 0.4), (0.34, 0.16), (0.56, 0.0), 10)[1:]
P = Polygon(half + [(-x, z) for x, z in half[::-1]][:-1]).buffer(0); rim = solid(P.buffer(0.14), (gold((0, 2.6)), goldedge(), gold((0, 2.6))), 0.18, 0.06); solid(P.buffer(-0.015), (black(), goldedge(), black()), 0.25, 0.035)
j = jet(F22, 1.86, 2.0, flame_len=0.8); repaint(j, metal('gj', rgb('#ffcf6b'), rough=0.24, wear=0.35, bump=0.1)); aim(j, (0, -0.10, 1)); j.location = (0, -0.45, 1.33); lights(0, 1.3, 1.1, fire=(1, 0.5, 0.18)); fit([rim], pad=0.06); render('i2')
