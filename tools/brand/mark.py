# app icon: only the G and its jet, on a transparent layer
from gs import *
start(512, 512); studio(); shp = dict(R=0.86, cz=1.12, arm=((0.62, 0.02), (1.0, 0.12), (1.36, 0.42))); G = g_shape(W=0.56, tip=0.42, **shp)
solid(G, (hot((0, 2.4)), goldedge(), dark()), 0.26, 0.06, y=-0.04); bar, ring, arm = g_path(**shp); P = even(ring[6:] + arm[1:]); trail(P, -0.38, 0.035, 0.085); j = jet(F22, 2.35, 1.5, flame_len=0.7); aim(j, (0.80, -0.14, 0.56), roll=-20, pitch=8); j.location = (P[-1][0] + 0.44, -0.72, P[-1][1] + 0.34)
bk = backing([G], 0.12); lights(0.3, 1.3, 1.0); fit([bk, j], pad=float(os.environ.get('PAD', '0.04'))); render('ip')
