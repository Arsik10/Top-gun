from common import *
start(1100, 520); studio()
b, gb, _ = word('FIVE', 'goldman', titan, chrome(), 1.24, 0, 0, fit=5.0); a, ga, sk = word('ZONE', 'goldman', steel, chrome(), 1.08, 0, 1.44, fit=5.0, skip='O'); x0, z0, x1, z1 = sk['O']; cx, cz, R = (x0 + x1) / 2, (z0 + z1) / 2 + 0.03, (x1 - x0) / 2 * 1.10
nz = nozzle(cx, cz, R, steel((cz - R, cz + R)), chrome()); bk = backing([ga, gb, Point(cx, cz).buffer(R)]) if False else solid(unary_union([ga, gb, Point(cx, cz).buffer(R)]).buffer(0.14, join_style=2, mitre_limit=2).buffer(-0.05, join_style=2, mitre_limit=2).difference(Point(cx, cz).buffer(R * 0.8)), (dark(),) * 3, 0.13, 0.02, 0.17); lights(2.5, 1.2); fit([bk, nz[0]], pad=0.025); render('l6')
