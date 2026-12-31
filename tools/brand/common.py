from b3d import *
from shapely.geometry import LineString, Polygon, Point
from shapely.ops import unary_union
from shapely import affinity
from bpy_extras.object_utils import world_to_camera_view
import uharfbuzz as hb
from fontTools.ttLib import TTFont
from fontTools.pens.basePen import BasePen
Q = float(os.environ.get('Q', '1')); S = int(os.environ.get('S', '24')); F22, SU = f'{HERE}/f22.json', f'{HERE}/su57r.json'
def rgb(h): h = h.lstrip('#'); return tuple(((int(h[i:i + 2], 16) / 255) ** 2.2) for i in (0, 2, 4))
def start(w, h):
    s = reset(int(w * Q), int(h * Q), S); s.render.threads_mode = 'FIXED'; s.render.threads = int(os.environ.get('T', '4'))
def studio(warm=(0.86, 0.74, 0.68), cool=(0.26, 0.36, 0.52), floor=(0.010, 0.012, 0.018), strength=0.85): world(cool, warm, floor, strength)
# ---- faces
def steel(z=(0, 1), k=1.0): return metal('steel', [(0, (0.075 * k, 0.09 * k, 0.115 * k)), (0.45, (0.24 * k, 0.28 * k, 0.34 * k)), (0.5, (0.60 * k, 0.66 * k, 0.74 * k)), (1, (0.93 * k, 0.96 * k, 1.0 * k))], rough=0.33, z=z, wear=0.22, scale=1.6, bump=0.14)
def hot(z=(0, 1)): return metal('hot', [(0, rgb('#a01505')), (0.4, rgb('#f04a0c')), (0.72, rgb('#ff9a1f')), (1, rgb('#ffe08a'))], rough=0.32, z=z, wear=0.22, metallic=0.7, coat=0.35, scale=1.6, bump=0.12)
def gold(z=(0, 1)): return metal('gold', [(0, rgb('#7a4a12')), (0.45, rgb('#c98a2b')), (0.52, rgb('#f0c15a')), (1, rgb('#ffe9ae'))], rough=0.26, z=z, wear=0.18, scale=1.6, bump=0.12)
def red(z=(0, 1)): return metal('red', [(0, rgb('#4d0606')), (0.5, rgb('#b3130f')), (1, rgb('#ff5236'))], rough=0.32, z=z, wear=0.22, metallic=0.7, coat=0.3, scale=1.6, bump=0.12)
def chrome(): return metal('chrome', (0.93, 0.95, 1.0), rough=0.13, wear=0.06, bump=0.05)
def goldedge(): return metal('ge', rgb('#ffd98a'), rough=0.14, wear=0.06, bump=0.05)
def dark(): return metal('dark', (0.028, 0.034, 0.045), rough=0.36, wear=0.3, bump=0.1)
def black(c=(0.004, 0.005, 0.008)): m = metal('blk', c, rough=0.34, wear=0.1, bump=0.05, coat=0.0, metallic=0.0); m.node_tree.nodes['Principled BSDF'].inputs['Specular IOR Level'].default_value = 0.12; return m
def blue(z=(0, 1)): return metal('blue', [(0, rgb('#04163f')), (0.45, rgb('#0f56b8')), (0.52, rgb('#3a9bf0')), (1, rgb('#c9f0ff'))], rough=0.3, z=z, wear=0.2, metallic=0.8, coat=0.3, scale=1.6, bump=0.12)
def titan(z=(0, 1)): return metal('ti', [(0, rgb('#1433b8')), (0.3, rgb('#5a2bd0')), (0.55, rgb('#d23a8e')), (0.78, rgb('#ff9a3c')), (1, rgb('#ffe9a8'))], rough=0.28, z=z, wear=0.18, metallic=0.85, coat=0.3, scale=1.6, bump=0.12) # heat-tinted exhaust metal
# ---- letters as outlines, with the typeface's own kerning
class Flat(BasePen):
    def __init__(s, gs): super().__init__(gs); s.c = []
    def _moveTo(s, p): s.c.append([p])
    def _lineTo(s, p): s.c[-1].append(p)
    def _curveToOne(s, a, b, c): p = s._getCurrentPoint(); s.c[-1] += [tuple((1 - t) ** 3 * w + 3 * (1 - t) ** 2 * t * x + 3 * (1 - t) * t * t * y + t ** 3 * z for w, x, y, z in zip(p, a, b, c)) for t in (i / 12 for i in range(1, 13))]
    def _qCurveToOne(s, a, b): p = s._getCurrentPoint(); s.c[-1] += [tuple((1 - t) ** 2 * w + 2 * (1 - t) * t * x + t * t * y for w, x, y in zip(p, a, b)) for t in (i / 10 for i in range(1, 11))]
FONT = {}
def letters(s, font, size=1.0, track=0.0, shear=0.0):
    """[(char, outline)] with cap height = size, starting at x = 0"""
    if font not in FONT: p = f'{HERE}/fonts/{font}.ttf'; FONT[font] = (TTFont(p), hb.Font(hb.Face(open(p, 'rb').read())))
    f, hf = FONT[font]; gs = f.getGlyphSet(); order = f.getGlyphOrder(); buf = hb.Buffer(); buf.add_str(s); buf.guess_segment_properties(); hb.shape(hf, buf, {'kern': True, 'liga': False}); out, x = [], 0
    def outline(name):
        pen = Flat(gs); gs[name].draw(pen); R = [Polygon(c).buffer(0) if len(c) > 2 else None for c in pen.c]; A = [sum(a[0] * b[1] - b[0] * a[1] for a, b in zip(c, c[1:] + c[:1])) for c in pen.c]; big = max(range(len(A)), key=lambda i: abs(A[i])); sg = A[big] > 0; g = unary_union([r for r, a in zip(R, A) if r and (a > 0) == sg]); h = [r for r, a in zip(R, A) if r and (a > 0) != sg]; return g.difference(unary_union(h)) if h else g
    cap = outline(f.getBestCmap()[ord('H')]).bounds[3]; k = size / cap
    for i, p in zip(buf.glyph_infos, buf.glyph_positions):
        n = order[i.codepoint]; ch = s[i.cluster]
        if ch != ' ': out.append((ch, affinity.affine_transform(outline(n), (k, k * shear, 0, k, (x + p.x_offset) * k, 0))))
        x += p.x_advance + track / k
    x0 = min(g.bounds[0] for _, g in out); return [(c, affinity.translate(g, -x0)) for c, g in out]
def move(g, x, z, sx=1.0): return affinity.translate(affinity.scale(g, sx, 1, origin=(0, 0)), x, z)
def clean(g): g = g.simplify(0.0025); return g.buffer(-0.006, quad_segs=3).buffer(0.012, quad_segs=3).buffer(-0.006, quad_segs=3).simplify(0.0015)
def solid(g, mats, depth=0.17, bevel=0.035, y=0.0, res=3, smooth=35): return shape(polys(clean(g)), mats, depth, bevel, 0.0, (0, y, 0), res, smooth=smooth)
def word(s, font, face, edge, size, x, z, align='LEFT', fit=None, track=0.0, shear=0.0, depth=0.17, bevel=0.035, skip=''):
    """a word as one piece of metal. Returns (object, outline, {skipped char: bounds})"""
    L = letters(s, font, size, track, shear); G = unary_union([g for _, g in L]); W = G.bounds[2]; k = fit / W if fit else 1; ox = x if align == 'LEFT' else x - W * k if align == 'RIGHT' else x - W * k / 2
    L = [(c, move(g, ox, z, k)) for c, g in L]; keep = unary_union([g for c, g in L if c not in skip]); return solid(keep, (face((z, z + size)), edge, dark()), depth, bevel), keep, {c: g.bounds for c, g in L if c in skip}
def backing(gs, grow=0.09, depth=0.13, y=0.17): g = unary_union(gs); return solid(g.buffer(grow + 0.05, join_style=2, mitre_limit=2).buffer(-0.05, join_style=2, mitre_limit=2), (dark(),) * 3, depth, 0.02, y)
def polys(g): g = g if hasattr(g, 'geoms') else type('x', (), {'geoms': [g]}); return [list(r.coords)[:-1] for p in g.geoms if p.geom_type == 'Polygon' and p.area > 1e-4 for r in [p.exterior, *p.interiors]]
def aim(o, d, up=(0, -1, 0), roll=0, yaw=0, pitch=0):
    """points a jet's nose along d with its back towards `up`, then adds roll/pitch in its own axes"""
    y = Vector(d).normalized(); z = Vector(up); z = (z - y * z.dot(y)).normalized(); x = y.cross(z); M = Matrix((x, y, z)).transposed(); M = M @ Euler((math.radians(pitch), math.radians(roll), math.radians(yaw)), 'XYZ').to_matrix(); o.rotation_euler = M.to_euler()
def fit(objs, lens=80, pad=0.03, low=0.05):
    """camera that just frames the given pieces (jets are passed as their empties; flames may run out of frame)"""
    P = []; bpy.context.view_layer.update()
    for o in objs:
        for c in ([o] if o.type == 'MESH' else [k for k in o.children if k.name.startswith('j')]):
            v = np.empty(len(c.data.vertices) * 3, np.float32); c.data.vertices.foreach_get('co', v); v = v.reshape(-1, 3); v = v[:: max(1, len(v) // 400)]; M = np.array(c.matrix_world); P += [Vector(p) for p in v @ M[:3, :3].T + M[:3, 3]]; a = [min(p[i] for p in P) for i in range(3)]; b = [max(p[i] for p in P) for i in range(3)]; c = Vector([(x + y) / 2 for x, y in zip(a, b)]); s = bpy.context.scene; ar = s.render.resolution_x / s.render.resolution_y; dist = max(b[0] - a[0], (b[2] - a[2]) * ar) * lens / 36
    cam = camera((c.x, -dist, c.z - dist * low), (c.x, 0, c.z), lens); f = cam.matrix_world.copy()
    for _ in range(12):
        bpy.context.view_layer.update(); V = [world_to_camera_view(s, cam, p) for p in P]; x0, x1, y0, y1 = min(v.x for v in V), max(v.x for v in V), min(v.y for v in V), max(v.y for v in V); k = max(x1 - x0, y1 - y0) / (1 - 2 * pad); R = cam.matrix_world.to_3x3(); d = sum(v.z for v in V) / len(V); w = d * 36 / lens; cam.location += R @ Vector((((x0 + x1) / 2 - 0.5) * w, ((y0 + y1) / 2 - 0.5) * w / ar, 0)); cam.location += (R @ Vector((0, 0, 1))) * d * (k - 1)
    return cam
def bez(p0, p1, p2, p3, n=24): return [tuple((1 - t) ** 3 * a + 3 * (1 - t) ** 2 * t * b + 3 * (1 - t) * t * t * c + t ** 3 * d for a, b, c, d in zip(p0, p1, p2, p3)) for t in (i / n for i in range(n + 1))]
def arc(cx, cy, r, a0, a1, n=48): return [(cx + r * math.cos(math.radians(a0 + (a1 - a0) * i / n)), cy + r * math.sin(math.radians(a0 + (a1 - a0) * i / n))) for i in range(n + 1)]
def lights(cx, cz, k=1.0, fire=(1, 0.38, 0.1), sky=(0.45, 0.68, 1.0), fire_k=1.0):
    for o in (area((cx - 5, -8, cz + 6), (cx, 0, cz), 5, 900 * k), area((cx + 1, 4, cz + 6), (cx, 0, cz), 7, 1100 * k, sky, 2), area((cx + 5, -5, cz - 5), (cx, 0, cz), 4, 650 * k * fire_k, fire), area((cx - 6, -3, cz - 4), (cx, 0, cz), 3, 220 * k * fire_k, fire)): o.visible_camera = False
def lamp(loc, power, color=(1, 0.45, 0.12), r=0.15): o = point(loc, power, color, r); o.visible_camera = False; o.visible_glossy = False; return o
def repaint(j, m):
    """gives every solid part of a jet one material (trophy look)"""
    for o in j.children:
        if not o.name.startswith('j'): continue
        n = o.data.materials[0].node_tree.nodes.get('Principled BSDF')
        if n and n.inputs['Emission Strength'].default_value == 0: o.data.materials[0] = m
# ---- burner nozzle seen from behind: petals around a white-hot core
def nozzle(cx, cz, R, face, edge, petals=16, power=1.0, ring=0.30):
    out = [solid(Point(cx, cz).buffer(R, 64).difference(Point(cx, cz).buffer(R * (1 - ring), 64)), (face, edge, dark()), 0.17, 0.035)]; pm = metal('petal', (0.24, 0.20, 0.19), rough=0.34, wear=0.45, streak=False, scale=2 / R, bump=0.2)
    for i in range(petals):
        for lay in (0, 1): # two overlapping rows
            a0, a1 = (i + 0.5 * lay + 0.05) / petals * 2 * math.pi, (i + 0.5 * lay + (0.95 if lay == 0 else 0.80)) / petals * 2 * math.pi; V, F = [], []; r0, r1, y0, y1 = R * (1 - ring * 0.85), R * 0.40, -0.10 - 0.02 * lay, R * 0.95
            for u in range(9):
                t = u / 8; r = r0 + (r1 - r0) * t ** 0.85 + 0.03 * R * lay; y = y0 + (y1 - y0) * t
                for v in range(5): a = a0 + (a1 - a0) * v / 4; rr = r - 0.018 * R * (1 - (v / 2 - 1) ** 2); V.append((cx + rr * math.cos(a), y, cz + rr * math.sin(a)))
            for u in range(8):
                for v in range(4): F.append((u * 5 + v, u * 5 + v + 1, u * 5 + v + 6, u * 5 + v + 5))
            me = bpy.data.meshes.new('p'); me.from_pydata(V, [], F); me.materials.append(pm); me.shade_smooth(); o = link(bpy.data.objects.new('p', me)); md = o.modifiers.new('s', 'SOLIDIFY'); md.thickness = 0.03 * R; md.offset = 1; out.append(o)
    m = bpy.data.materials.new('core'); n, l = nodes(m); n.clear(); o = n.new('ShaderNodeOutputMaterial'); e = n.new('ShaderNodeEmission'); g = n.new('ShaderNodeTexCoord'); sep = n.new('ShaderNodeSeparateXYZ'); l.new(g.outputs['Object'], sep.inputs[0]); M = lambda op, a, b=None, c=None: _math_(n, l, op, a, b, c)
    r = M('DIVIDE', M('SQRT', M('ADD', M('POWER', sep.outputs[0], 2), M('POWER', sep.outputs[2], 2))), R * 0.45); a = M('ARCTAN2', sep.outputs[2], sep.outputs[0]); spokes = M('MULTIPLY', M('GREATER_THAN', M('ABSOLUTE', M('SINE', M('MULTIPLY', a, 9))), 0.20), 1.0); rings = M('MULTIPLY', M('GREATER_THAN', M('ABSOLUTE', M('SUBTRACT', r, 0.62)), 0.045), 1.0); mask = M('MAXIMUM', M('MULTIPLY', spokes, rings), 0.30)
    ramp = n.new('ShaderNodeValToRGB'); q = ramp.color_ramp.elements; q[0].position, q[0].color = 0, (1, 0.86, 0.62, 1); q[1].position, q[1].color = 1, (1, 0.10, 0.01, 1); x = q.new(0.35); x.color = (1, 0.58, 0.2, 1); x = q.new(0.7); x.color = (1, 0.27, 0.04, 1); l.new(r, ramp.inputs[0]); l.new(ramp.outputs[0], e.inputs[0]); l.new(M('MULTIPLY', M('MULTIPLY', mask, M('ADD', 1.2, M('MULTIPLY', M('POWER', M('MAXIMUM', M('SUBTRACT', 1, r), 0), 1.6), 11))), power), e.inputs[1]); l.new(e.outputs[0], o.inputs[0])
    me = bpy.data.meshes.new('d'); N = 48; me.from_pydata([(R * 0.45 * math.cos(2 * math.pi * i / N), 0, R * 0.45 * math.sin(2 * math.pi * i / N)) for i in range(N)], [], [tuple(range(N))]); me.materials.append(m); d = link(bpy.data.objects.new('d', me)); d.location = (cx, R * 0.9, cz); lamp((cx, R * 0.35, cz), 11 * R * R * power, (1, 0.36, 0.08), 0.1 * R); return out
from b3d import _math as _math_
