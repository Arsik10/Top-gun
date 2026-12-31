from common import *
start(1100, 520); studio()
a, ga, _ = word("FIGHT'S", 'kanit', steel, chrome(), 1.05, 0, 1.36); W = ga.bounds[2]; b, gb, _ = word('ON', 'kanit', red, chrome(), 1.42, W - 0.30, -0.16, align='RIGHT'); bk = backing([ga, gb])
j = jet(F22, 1.75, 1.8, flame_len=1.5); aim(j, (0.80, -0.14, 0.55), roll=-26, pitch=6); j.location = (1.72, -0.8, 0.60)
k = jet(SU, 1.8, 1.8, flame_len=1.5); aim(k, (-0.82, -0.10, 0.52), roll=26, pitch=6); k.location = (0.30, 0.0, 0.60)
lights(2.6, 1.1, fire=(1, 0.16, 0.06)); fit([bk, j, k], pad=0.025); render('l3')
