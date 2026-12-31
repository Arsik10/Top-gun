from common import *
start(1100, 520); studio()
b, gb, _ = word('FURY', 'tomorrow', hot, goldedge(), 1.3, 0, -0.12); a, ga, _ = word('JET', 'tomorrow', steel, chrome(), 1.12, 0.36, 1.36); bk = backing([ga, gb])
j = jet(F22, 3.0, 3.2, flame_len=3.0); aim(j, (0.95, -0.34, 0.30), roll=-30, pitch=7); j.location = (ga.bounds[2] + 1.05, -0.75, 1.92)
lights(2.4, 1.1); fit([bk, j], pad=0.025); render('l4')
