# Small Blender toolkit for the game's logos. Units: 1 = cap height. Text lies in the XZ plane facing -Y (towards the camera).
import bpy, json, base64, math, os, sys, time
import numpy as np
from mathutils import Vector, Matrix, Euler
HERE = os.path.dirname(os.path.abspath(__file__)); os.makedirs(f'{HERE}/r', exist_ok=True)
CAPS = {}

def reset(w, h, samples=48, exposure=0.0):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    s = bpy.context.scene; s.render.engine = 'CYCLES'; c = s.cycles; c.device = 'CPU'; c.samples = samples; c.use_adaptive_sampling = True; c.adaptive_threshold = 0.02
    c.use_denoising = True; c.denoiser = 'OPENIMAGEDENOISE'; c.max_bounces = 6; c.volume_step_rate = 1; c.caustics_reflective = False; c.caustics_refractive = False
    s.render.resolution_x, s.render.resolution_y, s.render.resolution_percentage = w, h, 100; s.render.film_transparent = True; s.render.use_persistent_data = False
    s.view_settings.view_transform = 'Raw'
    W = bpy.data.worlds.new('w'); s.world = W; W.use_nodes = True
    return s

def link(o): bpy.context.scene.collection.objects.link(o); return o
def nodes(m): m.use_nodes = True; return m.node_tree.nodes, m.node_tree.links

def world(top=(0.10, 0.16, 0.26), horizon=(0.9, 0.55, 0.3), bottom=(0.01, 0.012, 0.018), strength=1.0, band=0.1):
    """studio sky seen only in reflections: cool top, warm thin horizon, dark floor"""
    n, l = nodes(bpy.context.scene.world); n.clear(); out = n.new('ShaderNodeOutputWorld'); bg = n.new('ShaderNodeBackground'); tc = n.new('ShaderNodeTexCoord'); sep = n.new('ShaderNodeSeparateXYZ'); mp = n.new('ShaderNodeMapRange'); r = n.new('ShaderNodeValToRGB')
    mp.inputs['From Min'].default_value = -1; mp.inputs['From Max'].default_value = 1; l.new(tc.outputs['Generated'], sep.inputs[0]); l.new(sep.outputs['Z'], mp.inputs[0]); l.new(mp.outputs[0], r.inputs[0]); l.new(r.outputs[0], bg.inputs[0]); l.new(bg.outputs[0], out.inputs[0]); bg.inputs[1].default_value = strength
    e = r.color_ramp.elements; e[0].position = 0.0; e[0].color = (*bottom, 1); e[1].position = 1.0; e[1].color = (*top, 1)
    for p, c in ((0.5 - band * 0.25, bottom), (0.5, horizon), (0.5 + band, tuple(0.5 * a + 0.5 * b for a, b in zip(horizon, top)))): x = e.new(p); x.color = (*c, 1)

def area(loc, target, size, power, color=(1, 1, 1), sy=None):
    d = bpy.data.lights.new('a', 'AREA'); d.shape = 'RECTANGLE'; d.size = size; d.size_y = sy or size; d.energy = power; d.color = color; o = link(bpy.data.objects.new('a', d)); o.location = loc
    o.rotation_euler = (Vector(target) - Vector(loc)).to_track_quat('-Z', 'Y').to_euler(); return o
def point(loc, power, color=(1, 1, 1), r=0.1): d = bpy.data.lights.new('p', 'POINT'); d.energy = power; d.color = color; d.shadow_soft_size = r; o = link(bpy.data.objects.new('p', d)); o.location = loc; return o

def camera(loc, target, lens=50, ortho=None, roll=0):
    d = bpy.data.cameras.new('c'); d.lens = lens; d.clip_end = 1000
    if ortho: d.type = 'ORTHO'; d.ortho_scale = ortho
    o = link(bpy.data.objects.new('c', d)); o.location = loc; o.rotation_euler = ((Vector(target) - Vector(loc)).to_track_quat('-Z', 'Y').to_matrix() @ Matrix.Rotation(roll, 3, 'Z')).to_euler(); bpy.context.scene.camera = o; return o

# ---- materials
def metal(name, c1, c2=None, rough=0.3, wear=0.35, z=(0, 1), scale=1.0, bump=0.25, metallic=1.0, coat=0.0, streak=True):
    """painted or bare metal: vertical colour change from c1 (bottom) to c2 (top) of the piece, brushed streaks, chips and grime"""
    m = bpy.data.materials.new(name); n, l = nodes(m); b = n['Principled BSDF']; tc = n.new('ShaderNodeTexCoord'); g = n.new('ShaderNodeNewGeometry'); sep = n.new('ShaderNodeSeparateXYZ'); mp = n.new('ShaderNodeMapRange'); r = n.new('ShaderNodeValToRGB')
    l.new(g.outputs['Position'], sep.inputs[0]); l.new(sep.outputs['Z'], mp.inputs[0]); mp.inputs[1].default_value, mp.inputs[2].default_value = z; l.new(mp.outputs[0], r.inputs[0])
    c2 = c2 or c1; stops = c1 if isinstance(c1[0], (tuple, list)) else [(0, c1), (1, c2)]; e = r.color_ramp.elements; e[0].position, e[0].color = stops[0][0], (*stops[0][1], 1); e[1].position, e[1].color = stops[-1][0], (*stops[-1][1], 1)
    for p, c in stops[1:-1]: x = e.new(p); x.color = (*c, 1)
    mapn = n.new('ShaderNodeMapping'); mapn.inputs['Scale'].default_value = ((2.2 * scale, 2.2 * scale, 34 * scale) if streak else (9 * scale,) * 3); l.new(g.outputs['Position'], mapn.inputs[0])
    st = n.new('ShaderNodeTexNoise'); st.inputs['Scale'].default_value = 1.6; st.inputs['Detail'].default_value = 8; st.inputs['Roughness'].default_value = 0.65; l.new(mapn.outputs[0], st.inputs['Vector'])
    gr = n.new('ShaderNodeTexNoise'); gr.inputs['Scale'].default_value = 3.1 * scale; gr.inputs['Detail'].default_value = 10; gr.inputs['Roughness'].default_value = 0.7; l.new(g.outputs['Position'], gr.inputs['Vector'])
    ramp = n.new('ShaderNodeMapRange'); ramp.inputs[1].default_value, ramp.inputs[2].default_value, ramp.inputs[3].default_value, ramp.inputs[4].default_value = 0.35, 0.68, 1 - wear, 1.0; l.new(gr.outputs[0], ramp.inputs[0])
    mul = n.new('ShaderNodeMix'); mul.data_type = 'RGBA'; mul.blend_type = 'MULTIPLY'; mul.inputs[0].default_value = 1; l.new(r.outputs[0], mul.inputs[6]); l.new(ramp.outputs[0], mul.inputs[7]); l.new(mul.outputs[2], b.inputs['Base Color'])
    ro = n.new('ShaderNodeMapRange'); ro.inputs[1].default_value, ro.inputs[2].default_value, ro.inputs[3].default_value, ro.inputs[4].default_value = 0.3, 0.7, rough * 0.65, min(1, rough * 1.55); l.new(st.outputs[0], ro.inputs[0]); l.new(ro.outputs[0], b.inputs['Roughness'])
    bm = n.new('ShaderNodeBump'); bm.inputs['Strength'].default_value = bump; bm.inputs['Distance'].default_value = 0.01; l.new(st.outputs[0], bm.inputs['Height']); l.new(bm.outputs[0], b.inputs['Normal'])
    b.inputs['Metallic'].default_value = metallic; b.inputs['Coat Weight'].default_value = coat; b.inputs['Coat Roughness'].default_value = 0.08; return m
def emit(name, color, strength): m = bpy.data.materials.new(name); n, l = nodes(m); n.clear(); o = n.new('ShaderNodeOutputMaterial'); e = n.new('ShaderNodeEmission'); e.inputs[0].default_value = (*color, 1); e.inputs[1].default_value = strength; l.new(e.outputs[0], o.inputs[0]); return m

# ---- shapes
def by_facing(me, mats, front=0.985, side=0.12):
    """front face, bevel and side walls get their own material"""
    me.materials.clear(); [me.materials.append(m) for m in mats]; k = len(me.polygons); nn = np.empty(k * 3); me.polygons.foreach_get('normal', nn); y = -nn.reshape(-1, 3)[:, 1]; me.polygons.foreach_set('material_index', np.where(y > front, 0, np.where(y > side, 1, 2)).astype(np.int32)); me.update()
def finish(curve, mats, loc=(0, 0, 0), smooth=35):
    """curve object -> upright mesh facing the camera"""
    dg = bpy.context.evaluated_depsgraph_get(); me = bpy.data.meshes.new_from_object(curve.evaluated_get(dg)); bpy.data.objects.remove(curve); me.transform(Matrix.Rotation(math.pi / 2, 4, 'X')); by_facing(me, mats); o = link(bpy.data.objects.new('t', me)); o.location = loc
    me.shade_smooth(); me.set_sharp_from_angle(angle=math.radians(smooth)); return o
def text(s, font, mats, size=1, loc=(0, 0, 0), depth=0.16, bevel=0.03, offset=0.0, align='LEFT', spacing=1.0, res=3, shear=0.0):
    cu = bpy.data.curves.new('t', 'FONT'); cu.font = bpy.data.fonts.load(f'{HERE}/fonts/{font}.ttf', check_existing=True); cu.body = s; cu.align_x = align; cu.space_character = spacing; cu.shear = shear
    if font not in CAPS: # scale every face to the same cap height
        cu.body = 'H'; o = link(bpy.data.objects.new('x', cu)); bpy.context.view_layer.update(); CAPS[font] = o.dimensions.y; bpy.data.objects.remove(o); cu.body = s
    k = size / CAPS[font]; cu.size = k; cu.extrude = depth; cu.bevel_depth = bevel; cu.bevel_resolution = res; cu.offset = offset; cu.resolution_u = 10; cu.fill_mode = 'BOTH'
    return finish(link(bpy.data.objects.new('t', cu)), mats, loc)
def shape(polys, mats, depth=0.1, bevel=0.03, offset=0.0, loc=(0, 0, 0), res=3, bez=False, smooth=35):
    """polys: list of closed outlines [(x, z), ...]; holes are cut out"""
    cu = bpy.data.curves.new('s', 'CURVE'); cu.dimensions = '2D'; cu.fill_mode = 'BOTH'; cu.extrude = depth; cu.bevel_depth = bevel; cu.bevel_resolution = res; cu.offset = offset
    for P in polys: sp = cu.splines.new('POLY'); sp.points.add(len(P) - 1); [setattr(sp.points[i], 'co', (x, y, 0, 1)) for i, (x, y) in enumerate(P)]; sp.use_cyclic_u = True
    return finish(link(bpy.data.objects.new('s', cu)), mats, loc, smooth)
def tube(pts, radii, mat, sides=16):
    cu = bpy.data.curves.new('c', 'CURVE'); cu.dimensions = '3D'; cu.bevel_depth = 1; cu.bevel_resolution = sides // 4; cu.use_fill_caps = True; sp = cu.splines.new('POLY'); sp.points.add(len(pts) - 1)
    for i, p in enumerate(pts): sp.points[i].co = (*p, 1); sp.points[i].radius = radii[i]
    cu.materials.append(mat); return link(bpy.data.objects.new('c', cu))
def plate(w, h, loc, mat): me = bpy.data.meshes.new('q'); me.from_pydata([(-w / 2, 0, -h / 2), (w / 2, 0, -h / 2), (w / 2, 0, h / 2), (-w / 2, 0, h / 2)], [], [(0, 1, 2, 3)]); me.materials.append(mat); o = link(bpy.data.objects.new('q', me)); o.location = loc; return o

# ---- the game's own jets
def jet(path, length=1.0, flame=1.0, dull=1.0, flame_len=1.0):
    """imports an exported jet: nose along +Y, up +Z, centred, scaled to the wanted length. Returns its empty."""
    d = json.load(open(path)); arr = lambda s, t, k: np.frombuffer(base64.b64decode(s), t).reshape(-1, k) if s else None; root = link(bpy.data.objects.new('jet', None)); imgs = {}
    for k, t in d['tex'].items():
        if 'raw' in t: im = bpy.data.images.new(k, t['w'], t['h'], alpha=True); im.pixels.foreach_set((np.frombuffer(base64.b64decode(t['raw']), np.uint8).astype(np.float32) / 255).ravel()); im.alpha_mode = 'CHANNEL_PACKED'
        else: p = f'{HERE}/r/{k}.png'; open(p, 'wb').write(base64.b64decode(t['url'].split(',')[1])); im = bpy.data.images.load(p); im.alpha_mode = 'STRAIGHT'
        imgs[k] = im
    exits = []; L = d['L']
    for i, q in enumerate(d['meshes']):
        P = arr(q['pos'], np.float32, 3); P = np.stack([P[:, 0], -P[:, 2], P[:, 1]], 1); N = arr(q['nor'], np.float32, 3); N = np.stack([N[:, 0], -N[:, 2], N[:, 1]], 1); I = arr(q['idx'], np.uint32, 3).astype(np.int32)
        if q['type'] == 'ShaderMaterial': c = P[P[:, 1] > P[:, 1].max() - 1e-3]; exits.append((c.mean(0), np.ptp(c[:, 0]) / 2, np.ptp(c[:, 2]) / 2, (P[P[:, 1] < P[:, 1].min() + 1e-3].mean(0) - c.mean(0)))); continue
        me = bpy.data.meshes.new(f'm{i}'); me.vertices.add(len(P)); me.vertices.foreach_set('co', P.ravel()); me.loops.add(I.size); me.loops.foreach_set('vertex_index', I.ravel()); me.polygons.add(len(I)); me.polygons.foreach_set('loop_start', np.arange(0, I.size, 3, dtype=np.int32)); me.update(calc_edges=True)
        if q['uv']: uv = arr(q['uv'], np.float32, 2)[I.ravel()]; me.uv_layers.new(name='uv').data.foreach_set('uv', uv.ravel())
        if q['col']: c = arr(q['col'], np.float32, 3); a = me.color_attributes.new('Col', 'FLOAT_COLOR', 'POINT'); a.data.foreach_set('color', np.concatenate([c, np.ones((len(c), 1), np.float32)], 1).ravel())
        me.shade_smooth(); me.normals_split_custom_set_from_vertices(N.astype(np.float32).tolist()); m = bpy.data.materials.new(f'j{i}'); n, l = nodes(m); b = n['Principled BSDF']; me.materials.append(m); me.validate()
        if q['type'] == 'MeshBasicMaterial': e = q['color'] or [1, 0.5, 0.2]; b.inputs['Base Color'].default_value = (0, 0, 0, 1); b.inputs['Emission Color'].default_value = (1, 0.42, 0.13, 1) if not q['vc'] else (1, 0.2, 0.1, 1); b.inputs['Emission Strength'].default_value = 9 * flame if not q['vc'] else 2
        else:
            b.inputs['Metallic'].default_value = q['metal'] or 0; b.inputs['Roughness'].default_value = q['rough'] if q['rough'] is not None else 0.5
            if q['tex']:
                t = n.new('ShaderNodeTexImage'); t.image = imgs[q['tex']]
                if 'raw' in d['tex'][q['tex']]:
                    mr = n.new('ShaderNodeMapRange'); mr.inputs[1].default_value, mr.inputs[2].default_value, mr.inputs[3].default_value, mr.inputs[4].default_value = 0.1, 0.75, 0.6 * dull, 1.08 * dull; l.new(t.outputs[1], mr.inputs[0]); mx = n.new('ShaderNodeMix'); mx.data_type = 'RGBA'; mx.blend_type = 'MULTIPLY'; mx.inputs[0].default_value = 1; l.new(t.outputs[0], mx.inputs[6]); l.new(mr.outputs[0], mx.inputs[7]); l.new(mx.outputs[2], b.inputs['Base Color'])
                    bm = n.new('ShaderNodeBump'); bm.inputs['Strength'].default_value = 0.5; bm.inputs['Distance'].default_value = 0.03; l.new(t.outputs[1], bm.inputs['Height']); l.new(bm.outputs[0], b.inputs['Normal']); b.inputs['Metallic'].default_value = 0.45; b.inputs['Roughness'].default_value = 0.42; b.inputs['Coat Weight'].default_value = 0.35; b.inputs['Coat Roughness'].default_value = 0.2
                else: l.new(t.outputs[0], b.inputs['Base Color']); l.new(t.outputs[1], b.inputs['Alpha'])
            elif q['vc']: a = n.new('ShaderNodeVertexColor'); a.layer_name = 'Col'; l.new(a.outputs[0], b.inputs['Base Color'])
            else: b.inputs['Base Color'].default_value = (*q['color'], 1)
            if q['transparent'] and not q['tex']: b.inputs['Alpha'].default_value = 0.72
        o = link(bpy.data.objects.new(f'j{i}', me)); o.parent = root
    for c, rx, rz, ax in exits: f = plume(max(rx, 0.25), max(rz, 0.18), 7.5 * flame_len, 26 * flame); f.parent = root; f.location = c; f.rotation_euler = Vector((0, -1, 0)).rotation_difference(Vector(ax).normalized()).to_euler()
    root.scale = (length / L,) * 3; root['L'] = L; return root
def plume(rx, rz, ln, power):
    """burner flame as glowing gas: blue-white base, orange body, standing shock diamonds"""
    seg, rings, V, F = 28, 14, [], []
    for i in range(rings + 1):
        v = i / rings; r = (0.92 + 0.25 * min(1, v * 5)) * (1 - max(0, v - 0.12) ** 1.35 * 1.12); r = max(0.02, r)
        for j in range(seg): a = j / seg * 2 * math.pi; V.append((math.cos(a) * rx * r, -v * ln, math.sin(a) * rz * r))
    for i in range(rings):
        for j in range(seg): F.append((i * seg + j, i * seg + (j + 1) % seg, (i + 1) * seg + (j + 1) % seg, (i + 1) * seg + j))
    F.append(tuple(range(seg))[::-1]); F.append(tuple(range(rings * seg, (rings + 1) * seg))); me = bpy.data.meshes.new('f'); me.from_pydata(V, [], F); me.update(); o = link(bpy.data.objects.new('f', me))
    m = bpy.data.materials.new('f'); n, l = nodes(m); n.clear(); out = n.new('ShaderNodeOutputMaterial'); em = n.new('ShaderNodeEmission'); tc = n.new('ShaderNodeTexCoord'); sep = n.new('ShaderNodeSeparateXYZ'); l.new(tc.outputs['Object'], sep.inputs[0])
    M = lambda op, a, b=None, c=None: _math(n, l, op, a, b, c); v = M('DIVIDE', M('MULTIPLY', sep.outputs[1], -1), ln); rr = M('SQRT', M('ADD', M('POWER', M('DIVIDE', sep.outputs[0], rx), 2), M('POWER', M('DIVIDE', sep.outputs[2], rz), 2)))
    core = M('MAXIMUM', M('SUBTRACT', 1, M('DIVIDE', rr, M('MAXIMUM', M('SUBTRACT', 1.05, M('MULTIPLY', v, 0.95)), 0.05))), 0); fall = M('POWER', M('MAXIMUM', M('SUBTRACT', 1, v), 0), 1.5)
    dia = M('POWER', M('ADD', 0.5, M('MULTIPLY', M('COSINE', M('MULTIPLY', v, 2 * math.pi * 6)), 0.5)), 5); s = M('MULTIPLY', M('MULTIPLY', M('POWER', core, 0.8), fall), M('ADD', 0.75, M('MULTIPLY', M('MULTIPLY', dia, core), 2.4)))
    ramp = n.new('ShaderNodeValToRGB'); e = ramp.color_ramp.elements; e[0].position, e[0].color = 0.0, (0.55, 0.62, 1.0, 1); e[1].position, e[1].color = 1.0, (1.0, 0.16, 0.02, 1); x = e.new(0.08); x.color = (1.0, 0.62, 0.34, 1); x = e.new(0.4); x.color = (1.0, 0.36, 0.08, 1); l.new(v, ramp.inputs[0]); l.new(ramp.outputs[0], em.inputs[0]); l.new(M('MULTIPLY', s, power / (rx + rz)), em.inputs[1]); l.new(em.outputs[0], out.inputs['Volume']); me.materials.append(m); return o
def _math(n, l, op, a, b=None, c=None):
    q = n.new('ShaderNodeMath'); q.operation = op
    for i, x in enumerate((a, b, c)):
        if x is None: continue
        if isinstance(x, (int, float)): q.inputs[i].default_value = x
        else: l.new(x, q.inputs[i])
    return q.outputs[0]

# ---- output
def render(name):
    """renders to linear premultiplied floats: r/<name>.npy (height, width, 4), first row = top"""
    s = bpy.context.scene; p = f'{HERE}/r/{name}.exr'; s.render.image_settings.file_format = 'OPEN_EXR'; s.render.image_settings.color_mode = 'RGBA'; s.render.image_settings.color_depth = '16'; s.render.filepath = p; t = time.time(); bpy.ops.render.render(write_still=True)
    im = bpy.data.images.load(p); im.colorspace_settings.name = 'Non-Color'; a = np.empty(im.size[0] * im.size[1] * 4, np.float32); im.pixels.foreach_get(a); a = a.reshape(im.size[1], im.size[0], 4)[::-1]; np.save(f'{HERE}/r/{name}.npy', a.copy()); os.remove(p); print(f'{name}: {time.time() - t:.0f}s', flush=True); return a
def bounds(objs):
    bpy.context.view_layer.update(); P = np.array([o.matrix_world @ Vector(c) for o in objs for c in o.bound_box]); return P.min(0), P.max(0)
