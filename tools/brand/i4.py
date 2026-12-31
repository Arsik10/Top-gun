from common import *
start(512, 512); studio()
j = jet(F22, 3.0, 4.0, flame_len=3.2); aim(j, (0.62, -0.55, 0.56), roll=-22, pitch=0); lights(0, 0, 1.15); lamp((-1.5, 0.6, -1.2), 60); fit([j], pad=0.0); render('i4')
