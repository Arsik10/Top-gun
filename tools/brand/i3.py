from common import *
start(512, 512); studio()
j = jet(F22, 2.3, 2.6, flame_len=1.6); aim(j, (0.56, -0.12, 0.82), roll=-20, pitch=6); j.location = (0.70, -0.7, 0.75)
k = jet(SU, 2.4, 2.6, flame_len=1.6); aim(k, (-0.56, -0.12, 0.82), roll=20, pitch=6); k.location = (-0.62, 0.2, 0.68); lights(0, 0.6, 0.85, fire=(1, 0.2, 0.08)); fit([j, k], pad=0.03); render('i3')
