from common import *
start(512, 512); studio()
nz = nozzle(0, 0, 1.3, steel((-1.3, 1.3)), chrome(), petals=18, power=1.3, ring=0.17); g = letters('5', 'goldman', 1.18)[0][1]; b = g.bounds; g = affinity.translate(g, -(b[0] + b[2]) / 2, -(b[1] + b[3]) / 2); solid(g.buffer(0.09, join_style=2), (dark(),) * 3, 0.10, 0.02, -0.30); solid(g, (hot((-0.7, 0.7)), goldedge(), dark()), 0.14, 0.04, -0.42)
lights(0, 0, 0.9, fire=(1, 0.3, 0.3)); fit([nz[0]], pad=0.05); render('i6')
