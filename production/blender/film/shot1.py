"""Shot 1 · El umbral → el vacío. Film-quality pre-rendered sequence for the scroll-scrubbed hero.

    /opt/bpy5/bin/python production/blender/film/shot1.py -- --bench            # timings, no sequence
    /opt/bpy5/bin/python production/blender/film/shot1.py -- --frames 1-240 [--res 1280x720] [--samples 12]
    /opt/bpy5/bin/python production/blender/film/shot1.py -- --stills 1,60,120,180,240

Same layout as the web hero diorama (production/blender/aventura/build_hero.py) but with film treatment:
subdivided game meshes, procedural stone (crevice AO, two-scale bump, roughness breakup), translucent foliage,
toon Mara with rim light and ink outline, warm low sun + cool sky, light shafts in a thin volume, the far
islands, a sea of clouds below and a camera that arcs, then follows Mara over the edge and down into the mist.
If assets/models/anim/shot1-intro.glb / shot1-leap.glb exist (Mara agent), they replace the blocked-in poses.
Frames go to $ARTE_SCRATCH/shot1/####.png.
"""
import math
import os
import random
import sys
import time
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE.parent / 'aventura'))
import bpy  # noqa: E402
import bmesh  # noqa: E402
from mathutils import Vector  # noqa: E402
import posters as P  # noqa: E402
import world as W  # noqa: E402
from world import K  # noqa: E402

ARGS = sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else []


def arg(name, default=None):
    return ARGS[ARGS.index(name) + 1] if name in ARGS else default


FPS = 24                              # DIRECCION §3.1: film time at 24 fps (the clips are imported at 24 fps)
LOOP = 48                             # P01 idle loop (ping-pong of the first second of the intro clip)
CLIP_IN, CLIP_CUT = 29, 120           # intro clip frames (at 24 fps) used for the action: stairs → jump down → walk
LEAP_LEN = 58                         # leap clip (2.43 s at 24 fps): run, dive
A0 = LOOP                             # action starts
A1 = A0 + (CLIP_CUT - CLIP_IN) + LEAP_LEN   # leap clip ends = P01 → P02
FALL = 72                             # P02 · El vacío
N_FRAMES = A1 + FALL - 1
OUT = W.SCRATCH / 'shot1'
OUT.mkdir(parents=True, exist_ok=True)
ANIM = W.ROOT / 'assets/models/anim'
FAST = '--slow' not in ARGS   # production setting: no AO shader node, no render subdivision (see the benchmark)


# ----------------------------------------------------------------------------- film materials
def film_stone(name='F_Stone'):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    nt, n, l = m.node_tree, m.node_tree.nodes, m.node_tree.links
    b = n['Principled BSDF']
    vc = n.new('ShaderNodeVertexColor'); vc.layer_name = 'Col'
    ao = n.new('ShaderNodeAmbientOcclusion'); ao.samples = 6; ao.only_local = True
    ao.inputs['Distance'].default_value = .35
    aomix = n.new('ShaderNodeMix'); aomix.data_type = 'RGBA'; aomix.blend_type = 'MULTIPLY'
    aomix.inputs['Factor'].default_value = 0.0 if FAST else .55
    l.new(vc.outputs['Color'], aomix.inputs['A'])
    if not FAST:
        l.new(ao.outputs['AO'], aomix.inputs['B'])
    tint = n.new('ShaderNodeMix'); tint.data_type = 'RGBA'; tint.blend_type = 'MULTIPLY'
    tint.inputs['Factor'].default_value = 1
    tint.inputs['B'].default_value = (*W.STONE_TINT, 1)
    l.new(aomix.outputs['Result'], tint.inputs['A'])
    tc = n.new('ShaderNodeTexCoord')
    # fine grain + chips (noise) and cracks (voronoi distance to edge)
    nz = n.new('ShaderNodeTexNoise'); nz.inputs['Scale'].default_value = 9; nz.inputs['Detail'].default_value = 10
    nz.inputs['Roughness'].default_value = .62
    vo = n.new('ShaderNodeTexVoronoi'); vo.feature = 'DISTANCE_TO_EDGE'; vo.inputs['Scale'].default_value = 2.6
    for t in (nz, vo):
        l.new(tc.outputs['Object'], t.inputs['Vector'])
    crack = n.new('ShaderNodeMapRange')
    crack.inputs['From Min'].default_value = 0; crack.inputs['From Max'].default_value = .04
    l.new(vo.outputs['Distance'], crack.inputs['Value'])
    b1 = n.new('ShaderNodeBump'); b1.inputs['Strength'].default_value = .32; b1.inputs['Distance'].default_value = .02
    b2 = n.new('ShaderNodeBump'); b2.inputs['Strength'].default_value = .45; b2.inputs['Distance'].default_value = .015
    l.new(nz.outputs['Fac'], b1.inputs['Height'])
    l.new(crack.outputs['Result'], b2.inputs['Height'])
    l.new(b1.outputs['Normal'], b2.inputs['Normal'])
    l.new(b2.outputs['Normal'], b.inputs['Normal'])
    l.new(b2.outputs['Normal'], ao.inputs['Normal'])
    # cracks darken the colour a touch, roughness breaks up with the noise
    cmix = n.new('ShaderNodeMix'); cmix.data_type = 'RGBA'; cmix.blend_type = 'MULTIPLY'
    l.new(crack.outputs['Result'], cmix.inputs['Factor'])
    cmix.inputs['Factor'].default_value = 1
    inv = n.new('ShaderNodeMath'); inv.operation = 'SUBTRACT'; inv.inputs[0].default_value = 1
    l.new(crack.outputs['Result'], inv.inputs[1])
    cm = n.new('ShaderNodeMix'); cm.data_type = 'RGBA'
    l.new(inv.outputs[0], cm.inputs['Factor'])
    l.new(tint.outputs['Result'], cm.inputs['A'])
    dark = n.new('ShaderNodeMix'); dark.data_type = 'RGBA'; dark.blend_type = 'MULTIPLY'
    dark.inputs['Factor'].default_value = 1; dark.inputs['B'].default_value = (.55, .55, .55, 1)
    l.new(tint.outputs['Result'], dark.inputs['A'])
    l.new(dark.outputs['Result'], cm.inputs['B'])
    l.new(cm.outputs['Result'], b.inputs['Base Color'])
    rr = n.new('ShaderNodeMapRange')
    rr.inputs['To Min'].default_value = .62; rr.inputs['To Max'].default_value = .95
    l.new(nz.outputs['Fac'], rr.inputs['Value'])
    l.new(rr.outputs['Result'], b.inputs['Roughness'])
    b.inputs['Specular IOR Level'].default_value = .35
    W._out(m, b.outputs[0])
    return m


def film_foliage(name='F_Foliage'):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    n, l = m.node_tree.nodes, m.node_tree.links
    b = n['Principled BSDF']
    vc = n.new('ShaderNodeVertexColor'); vc.layer_name = 'Col'
    l.new(vc.outputs['Color'], b.inputs['Base Color'])
    b.inputs['Roughness'].default_value = .55
    b.inputs['Sheen Weight'].default_value = .3
    tr = n.new('ShaderNodeBsdfTranslucent')
    hue = n.new('ShaderNodeHueSaturation'); hue.inputs['Saturation'].default_value = 1.35
    hue.inputs['Value'].default_value = 1.3
    l.new(vc.outputs['Color'], hue.inputs['Color'])
    l.new(hue.outputs['Color'], tr.inputs['Color'])
    mx = n.new('ShaderNodeMixShader'); mx.inputs[0].default_value = .28
    l.new(b.outputs[0], mx.inputs[1]); l.new(tr.outputs[0], mx.inputs[2])
    W._out(m, mx.outputs[0])
    return m



def film_mara(name='F_Mara', rim='#ffcf86', shade='#4a5468'):
    """The game's soft-cel look in Cycles: Toon diffuse + a little gloss + fresnel rim (warm, sun side), plus a faint
    self-light in the scene's shadow colour so her shadow side matches the soft world instead of going black."""
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    n, l = m.node_tree.nodes, m.node_tree.links
    out = n['Material Output']
    n.remove(n['Principled BSDF'])
    vc = n.new('ShaderNodeVertexColor'); vc.layer_name = 'Col'
    sat = n.new('ShaderNodeHueSaturation'); sat.inputs['Saturation'].default_value = 1.1
    l.new(vc.outputs['Color'], sat.inputs['Color'])
    toon = n.new('ShaderNodeBsdfToon'); toon.inputs['Size'].default_value = .62; toon.inputs['Smooth'].default_value = .16
    l.new(sat.outputs['Color'], toon.inputs['Color'])
    soft = n.new('ShaderNodeBsdfDiffuse')
    l.new(sat.outputs['Color'], soft.inputs['Color'])
    base = n.new('ShaderNodeMixShader'); base.inputs[0].default_value = .45
    l.new(toon.outputs[0], base.inputs[1]); l.new(soft.outputs[0], base.inputs[2])
    gl = n.new('ShaderNodeBsdfGlossy'); gl.inputs['Roughness'].default_value = .4
    fr = n.new('ShaderNodeFresnel'); fr.inputs['IOR'].default_value = 1.3
    gm = n.new('ShaderNodeMixShader')
    l.new(fr.outputs[0], gm.inputs[0]); l.new(base.outputs[0], gm.inputs[1]); l.new(gl.outputs[0], gm.inputs[2])
    lw = n.new('ShaderNodeLayerWeight'); lw.inputs['Blend'].default_value = .2
    pw = n.new('ShaderNodeMath'); pw.operation = 'POWER'; pw.inputs[1].default_value = 2.6
    l.new(lw.outputs['Facing'], pw.inputs[0])
    em = n.new('ShaderNodeEmission'); em.inputs['Color'].default_value = (*W.lin(rim), 1)
    st = n.new('ShaderNodeMath'); st.operation = 'MULTIPLY'; st.inputs[1].default_value = .9
    l.new(pw.outputs[0], st.inputs[0]); l.new(st.outputs[0], em.inputs['Strength'])
    sh = n.new('ShaderNodeMix'); sh.data_type = 'RGBA'; sh.blend_type = 'MULTIPLY'; sh.inputs['Factor'].default_value = 1
    l.new(sat.outputs['Color'], sh.inputs['A']); sh.inputs['B'].default_value = (*W.lin(shade), 1)
    amb = n.new('ShaderNodeEmission'); amb.inputs['Strength'].default_value = .5
    l.new(sh.outputs['Result'], amb.inputs['Color'])
    add = n.new('ShaderNodeAddShader')
    l.new(gm.outputs[0], add.inputs[0]); l.new(em.outputs[0], add.inputs[1])
    add2 = n.new('ShaderNodeAddShader')
    l.new(add.outputs[0], add2.inputs[0]); l.new(amb.outputs[0], add2.inputs[1])
    l.new(add2.outputs[0], out.inputs['Surface'])
    return m


def ink_outline(ob, thickness=.015):
    """Inverted-hull ink line like the game's outline (Cycles: back faces only, front faces transparent)."""
    mat = bpy.data.materials.get('F_Ink')
    if mat is None:
        mat = bpy.data.materials.new('F_Ink')
        mat.use_nodes = True
        n, l = mat.node_tree.nodes, mat.node_tree.links
        n.remove(n['Principled BSDF'])
        geo = n.new('ShaderNodeNewGeometry')
        ink = n.new('ShaderNodeEmission'); ink.inputs['Color'].default_value = (*W.lin('#1a120e'), 1)
        tr = n.new('ShaderNodeBsdfTransparent')
        mx = n.new('ShaderNodeMixShader')
        l.new(geo.outputs['Backfacing'], mx.inputs[0])
        l.new(ink.outputs[0], mx.inputs[1]); l.new(tr.outputs[0], mx.inputs[2])
        l.new(mx.outputs[0], n['Material Output'].inputs['Surface'])
    shell = ob.copy()
    shell.data = ob.data.copy()
    shell.name = ob.name + '_ink'
    for c in ob.users_collection:
        c.objects.link(shell)
    shell.data.materials.clear()
    shell.data.materials.append(mat)
    shell.data.flip_normals()
    d = shell.modifiers.new('ink', 'DISPLACE')
    d.direction = 'NORMAL'
    d.mid_level = 0
    d.strength = -thickness
    shell.visible_shadow = False
    shell.visible_diffuse = shell.visible_glossy = shell.visible_transmission = False
    return shell


# ----------------------------------------------------------------------------- scene
F, DY = .78, 1.0
HX, HY = 4.3, 3.1


def Pt(x, y, z=0.0):
    return (x * F, y * F - DY, z)


def screen_point(sx, sy, dist):
    """World point seen at normalised screen coords (sx, sy in -1..1, before the lens shift) from the P01 camera."""
    f = (T0 - C0).normalized()
    r = f.cross(Vector((0, 0, 1))).normalized()
    u = r.cross(f)
    tx, ty = 18 / 50, 18 / 50 * 9 / 16
    d = (f + r * (sx + 2 * SHIFT_X) * tx + u * sy * ty).normalized()
    return C0 + d * dist


def build(volume=True, subdiv=True):
    W.reset()
    sc = bpy.context.scene
    isl = W.island('hero', HX, HY, depth=3.8, seed=4, wall=.8, courses=2)
    W.import_glb('temple_stepped', Pt(.45, 3.80, -.06), -.18, .22 * F)
    W.import_glb('ruin_arch', Pt(0, .05, -.02), .08, .84 * F)
    W.import_glb('ruin_pillar_a', Pt(-3.65, 1.12, -.04), .37, .60 * F)
    W.import_glb('ruin_pillar_b', Pt(3.85, 1.45, -.05), .55, .65 * F)
    for x, y, s, a in [(-3.08, -.68, 1.36, .65), (-2.7, 1.2, 1.1, 1.4), (3.05, -.52, 1.6, 0), (3.65, 1.1, 1.53, 1.9),
                       (.9, 1.45, .85, 1.25)]:
        W.import_glb('fern', Pt(x, y, -.02), a, s * F)
    W.import_glb('heliconia', Pt(-4.6, .9, -.02), .4, .72)
    W.import_glb('monstera', Pt(4.7, .3, -.02), 2.4, .6)
    W.import_glb('bush_jungle', Pt(-3.6, 3.3, -.02), .3, .6)
    W.import_glb('bush_jungle', Pt(4.2, 3.6, -.02), 2.1, .5)
    W.import_glb('rock_mossy_a', Pt(2.6, -2.75, -.03), 1.1, .42)
    W.import_glb('rock_mossy_b', Pt(-4.3, -2.2, -.03), 2.6, .38)
    for x, y, z, r, s in [(-1.6, -.3, 3.35, .2, .55), (1.75, -.25, 3.25, 1.1, .45), (.35, -.35, 3.9, 2.0, .38)]:
        W.import_glb('vine_hang', Pt(x, y, z), r, s)
    rnd = random.Random(12)
    path = []
    for i, (x, y) in enumerate([(.0, -1.55), (.4, -2.05), (-.05, -2.5), (.35, -2.95)]):
        w = rnd.uniform(.55, .75)
        path.append(K.box(f'flag{i}', (w, w * rnd.uniform(.75, .95), .08), loc=(x, y, .0), tag='stone_clean',
                          bevel=.03, segs=2, rot=(0, 0, rnd.uniform(-.4, .4)), res=.3, pv=rnd.random()))
    pathob = K.join(path, 'path')

    def tuft_area(r):
        x, y = r.uniform(-HX * .9, HX * .9), r.uniform(-HY * .9, HY * .9)
        if max(abs(x) / HX, abs(y) / HY) > .93 or (abs(x) < 2.6 and y > -1.4) or (abs(x - .15) < .6 and y < -1.2):
            return None
        return x, y
    tuf = W.tufts('tufts', 160, tuft_area, seed=5)
    roots = W.hanging_roots('roots', 14, HX, HY, seed=8, z0=-.8, depth=(1.2, 3.4))
    new = [isl['keel'], isl['wall'], isl['cap'], pathob, tuf, roots]
    W.bake_and_finish(new, ctx=K.Ctx(height=1.5, grime=.5, seed=4.0, depth=3.6), samples=16)
    stone, fol = film_stone(), film_foliage()
    for o in list(sc.objects):
        if o.type != 'MESH' or not o.data.materials:
            continue
        mn = o.data.materials[0].name
        if mn.startswith('M_Stone'):
            W.assign(o, stone)
            if subdiv and not FAST and o.name not in ('hero_keel',):
                mod = o.modifiers.new('film_subd', 'SUBSURF'); mod.levels = 0; mod.render_levels = 1
        elif mn.startswith('M_Foliage'):
            W.assign(o, fol)
    for o in (isl['keel'], isl['wall'], pathob):
        W.assign(o, stone)
    for o in (isl['cap'], tuf, roots):
        W.assign(o, fol)

    # far islands of the poster, plus a sea of clouds under everything
    # far islands in the sky above and right of the island (never in the left text zone), placed in P01's view
    spots = []
    for sx, sy, d, size in ((1.0, .5, 58, 1.8), (1.3, .72, 85, 2.6), (1.55, .3, 72, 2.2), (.85, .85, 110, 3.0)):
        p = screen_point(sx, sy, d)
        spots.append((p.x, p.y, p.z, size))
    P.distant_islands(spots, seed=2)
    clouds()
    lighting(volume)
    return isl



def cloud_mat(name='F_Cloud', lit='#fff1dc', shade='#e8c7a6', dens=1.0, glow=1.0):
    """Self-lit soft cloud card: emission only (never a dark core), colour from lit to a warm shade by the noise,
    alpha = noise with a soft falloff and a radial fade so card edges never show."""
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    n, l = m.node_tree.nodes, m.node_tree.links
    n.remove(n['Principled BSDF'])
    tc = n.new('ShaderNodeTexCoord')
    nz = n.new('ShaderNodeTexNoise'); nz.inputs['Scale'].default_value = .75; nz.inputs['Detail'].default_value = 5
    nz.inputs['Roughness'].default_value = .5
    l.new(tc.outputs['Object'], nz.inputs['Vector'])
    sep = n.new('ShaderNodeSeparateXYZ'); l.new(tc.outputs['Generated'], sep.inputs[0])
    gx = n.new('ShaderNodeMath'); gx.operation = 'SUBTRACT'; gx.inputs[1].default_value = .5
    gy = n.new('ShaderNodeMath'); gy.operation = 'SUBTRACT'; gy.inputs[1].default_value = .5
    l.new(sep.outputs['X'], gx.inputs[0]); l.new(sep.outputs['Y'], gy.inputs[0])
    cmb = n.new('ShaderNodeCombineXYZ'); l.new(gx.outputs[0], cmb.inputs[0]); l.new(gy.outputs[0], cmb.inputs[1])
    ln = n.new('ShaderNodeVectorMath'); ln.operation = 'LENGTH'; l.new(cmb.outputs[0], ln.inputs[0])
    edge = n.new('ShaderNodeMapRange')
    edge.inputs['From Min'].default_value = .5; edge.inputs['From Max'].default_value = .2
    l.new(ln.outputs['Value'], edge.inputs['Value'])
    shape = n.new('ShaderNodeMapRange')            # soft: a wide ramp, so the alpha never has hard holes
    shape.inputs['From Min'].default_value = .38; shape.inputs['From Max'].default_value = .72
    l.new(nz.outputs['Fac'], shape.inputs['Value'])
    sm = n.new('ShaderNodeMath'); sm.operation = 'POWER'; sm.inputs[1].default_value = 1.6
    l.new(shape.outputs['Result'], sm.inputs[0])
    a = n.new('ShaderNodeMath'); a.operation = 'MULTIPLY'
    l.new(edge.outputs['Result'], a.inputs[0]); l.new(sm.outputs[0], a.inputs[1])
    a2 = n.new('ShaderNodeMath'); a2.operation = 'MULTIPLY'; a2.inputs[1].default_value = .9 * dens
    l.new(a.outputs[0], a2.inputs[0])
    col = n.new('ShaderNodeMix'); col.data_type = 'RGBA'
    col.inputs['A'].default_value = (*W.lin(shade), 1); col.inputs['B'].default_value = (*W.lin(lit), 1)
    l.new(nz.outputs['Fac'], col.inputs['Factor'])
    em = n.new('ShaderNodeEmission'); em.inputs['Strength'].default_value = glow
    l.new(col.outputs['Result'], em.inputs['Color'])
    tr = n.new('ShaderNodeBsdfTransparent')
    mx = n.new('ShaderNodeMixShader')
    l.new(a2.outputs[0], mx.inputs[0]); l.new(tr.outputs[0], mx.inputs[1]); l.new(em.outputs[0], mx.inputs[2])
    l.new(mx.outputs[0], n['Material Output'].inputs['Surface'])
    return m



def clouds():
    """P02 cloud layers (self-lit, warm on top → jade below, the colour of the game's mist) and, for P01, soft
    distant cloud banks low in the sky behind the island."""
    rnd = random.Random(9)
    layers = [(-8, '#fff0dc', '#efc9a4', 50, .8, 1.1), (-13.5, '#f1f4e8', '#c9dccd', 60, .85, 1.0),
              (-19, '#d9efe2', '#9fcfb8', 70, .9, .95)]
    for k, (z, lit, shade, size, dens, glow) in enumerate(layers):
        mat = cloud_mat(f'F_Cloud{k}', lit, shade, dens, glow)
        for j in range(3):
            bpy.ops.mesh.primitive_plane_add(size=size, location=(rnd.uniform(-6, 6), rnd.uniform(-14, 4),
                                                                  z + rnd.uniform(-1.0, 1.0)))
            ob = bpy.context.object
            ob.name = f'cloud{k}_{j}'
            ob.rotation_euler.z = rnd.uniform(0, 6.28)
            ob.data.materials.append(mat)
            ob.visible_shadow = False
            for f, hide in ((0, True), (A1 - 20, True), (A1 - 19, False)):   # P01's text zone stays clean sky
                ob.hide_render = hide
                ob.keyframe_insert('hide_render', frame=f)
    # distant banks, far behind the island, facing the P01 camera: warm lit tops, peach shade
    bank = cloud_mat('F_CloudBank', '#ffe2bd', '#d99b72', .85, .9)
    for j, (sx, sy, dist, w, h) in enumerate([(.75, -.15, 90, 70, 14), (.3, .35, 120, 90, 16), (1.0, .5, 140, 100, 18),
                                             (-.2, .2, 160, 120, 16)]):
        x, y, z = screen_point(sx, sy, dist)
        bpy.ops.mesh.primitive_plane_add(size=1, location=(x, y, z))
        ob = bpy.context.object
        ob.name = f'cloudbank{j}'
        ob.scale = (w, h, 1)
        ob.rotation_euler = (math.radians(90 - 18), 0, math.atan2(C0.x - x, -(C0.y - y)))
        ob.data.materials.append(bank)
        ob.visible_shadow = False



def leaf_material():
    """Banana/heliconia leaf drawn in the shader on a 0..1 UV strip: pointed-oval alpha cut-out with a few tears,
    midrib, parallel lateral veins, translucent green that glows warm when backlit."""
    m = bpy.data.materials.new('F_Leaf')
    m.use_nodes = True
    n, l = m.node_tree.nodes, m.node_tree.links
    n.remove(n['Principled BSDF'])
    uv = n.new('ShaderNodeUVMap')
    sep = n.new('ShaderNodeSeparateXYZ'); l.new(uv.outputs['UV'], sep.inputs[0])
    U, Vv = sep.outputs['X'], sep.outputs['Y']

    def math(op, a, b=None, v=None):
        nd = n.new('ShaderNodeMath'); nd.operation = op
        for i, x in enumerate((a, b)):
            if x is None:
                continue
            if isinstance(x, (int, float)):
                nd.inputs[i].default_value = x
            else:
                l.new(x, nd.inputs[i])
        return nd.outputs[0]
    # half width along the length: sin(pi u)^0.6 * 0.5 (pointed tip, rounded base)
    hw = math('MULTIPLY', math('POWER', math('SINE', math('MULTIPLY', U, 3.14159)), .6), .48)
    dv = math('ABSOLUTE', math('SUBTRACT', Vv, .5))
    inside = math('LESS_THAN', dv, hw)
    # tears: a few cuts from the edge toward the midrib along the lateral veins
    vein_ph = math('ADD', math('MULTIPLY', U, 22.0), math('MULTIPLY', dv, 9.0))
    tear = math('GREATER_THAN', math('SINE', math('MULTIPLY', vein_ph, 1.0)), .985)
    tear_zone = math('GREATER_THAN', dv, math('MULTIPLY', hw, .45))
    cut = math('MULTIPLY', tear, tear_zone)
    alpha = math('MULTIPLY', inside, math('SUBTRACT', 1.0, cut))
    # veins: midrib + lateral lines (lighter on the lit side)
    mid = math('LESS_THAN', dv, .006)
    lat = math('GREATER_THAN', math('SINE', math('ADD', vein_ph, math('MULTIPLY', math('MULTIPLY', dv, dv), 30.0))), .975)
    veins = math('MAXIMUM', math('MULTIPLY', mid, .6), math('MULTIPLY', lat, .22))
    gc = n.new('ShaderNodeMix'); gc.data_type = 'RGBA'
    gc.inputs['A'].default_value = (*W.lin('#1d6b35'), 1); gc.inputs['B'].default_value = (*W.lin('#4fae4a'), 1)
    edge_light = math('DIVIDE', dv, math('ADD', hw, .001))
    l.new(edge_light, gc.inputs['Factor'])
    vc = n.new('ShaderNodeMix'); vc.data_type = 'RGBA'
    l.new(gc.outputs['Result'], vc.inputs['A']); vc.inputs['B'].default_value = (*W.lin('#b7e07a'), 1)
    l.new(veins, vc.inputs['Factor'])
    pb = n.new('ShaderNodeBsdfPrincipled')
    l.new(vc.outputs['Result'], pb.inputs['Base Color'])
    pb.inputs['Roughness'].default_value = .45
    tl = n.new('ShaderNodeBsdfTranslucent')
    warm = n.new('ShaderNodeMix'); warm.data_type = 'RGBA'; warm.blend_type = 'MULTIPLY'; warm.inputs['Factor'].default_value = 1
    l.new(vc.outputs['Result'], warm.inputs['A']); warm.inputs['B'].default_value = (*W.lin('#ffe2a0'), 1)
    l.new(warm.outputs['Result'], tl.inputs['Color'])
    body = n.new('ShaderNodeMixShader'); body.inputs[0].default_value = .5
    l.new(pb.outputs[0], body.inputs[1]); l.new(tl.outputs[0], body.inputs[2])
    em = n.new('ShaderNodeEmission'); em.inputs['Strength'].default_value = .18
    l.new(vc.outputs['Result'], em.inputs['Color'])
    lit = n.new('ShaderNodeAddShader'); l.new(body.outputs[0], lit.inputs[0]); l.new(em.outputs[0], lit.inputs[1])
    tr = n.new('ShaderNodeBsdfTransparent')
    mx = n.new('ShaderNodeMixShader')
    l.new(alpha, mx.inputs[0]); l.new(tr.outputs[0], mx.inputs[1]); l.new(lit.outputs[0], mx.inputs[2])
    l.new(mx.outputs[0], n['Material Output'].inputs['Surface'])
    return m


def leaf_mesh(name, length, width, bend=.18, twist=.25):
    """A leaf strip (UV 0..1 along/across), bent along its length and slightly twisted."""
    bm = bmesh.new()
    nu, nv = 14, 5
    rows = []
    for i in range(nu + 1):
        u = i / nu
        row = []
        for j in range(nv + 1):
            v = j / nv
            x = (v - .5) * width
            y = u * length
            z = -bend * length * (u - .2) ** 2 - abs(x) * .25      # droop + the V of the midrib
            a = twist * u
            row.append(bm.verts.new((x * math.cos(a) - z * math.sin(a), y, x * math.sin(a) + z * math.cos(a))))
        rows.append(row)
    faces = []
    for i in range(nu):
        for j in range(nv):
            faces.append(bm.faces.new((rows[i][j], rows[i][j + 1], rows[i + 1][j + 1], rows[i + 1][j])))
    uvl = bm.loops.layers.uv.new('UVMap')
    for f in faces:
        for lp in f.loops:
            co = lp.vert.co
            i = round(co.y / length * nu) / nu
            lp[uvl].uv = (max(0, min(1, (co.x / max(width, 1e-6)) / max(math.cos(twist * i), .2) + .5)), i)
    me = bpy.data.meshes.new(name)
    bm.to_mesh(me)
    bm.free()
    for p_ in me.polygons:
        p_.use_smooth = True
    return W.link(bpy.data.objects.new(name, me))


def leaf_curtain(cam, frames=8):
    """Leaf wipe (P02 → P03): a few big banana/heliconia leaves sweep up through the lens, backlit warm, with
    motion blur, and the last frame is 100 % leaf (a final broad leaf closes the gap)."""
    import bmesh as _bm  # noqa: F401  (leaf_mesh uses bmesh)
    rnd = random.Random(7)
    mat = leaf_material()
    f0 = N_FRAMES - frames
    specs = [(-.32, .62, 25, 2.0, .62), (.3, .7, -30, 2.2, .7), (-.05, .55, 8, 1.9, .55), (.42, .82, -55, 2.4, .8),
             (-.48, .78, 50, 2.3, .75), (.08, .9, -12, 2.6, .9)]
    for k, (x, depth, roll, length, width) in enumerate(specs):
        leaf = leaf_mesh(f'leafwipe{k}', length, width, bend=rnd.uniform(.08, .2), twist=rnd.uniform(-.3, .3))
        leaf.data.materials.append(mat)
        holder = W.empty(f'leafwipe_h{k}', (0, 0, 0), parent=cam)
        leaf.parent = holder
        leaf.location = (0, -length * .55, 0)
        leaf.rotation_euler = (math.radians(rnd.uniform(-25, 10)), 0, 0)   # facing the lens, length pointing up
        holder.rotation_euler = (0, 0, math.radians(roll))
        start = f0 + k
        for f, y in ((start - 1, -1.9), (start, -1.55), (N_FRAMES, -.05 + .1 * rnd.random())):
            holder.location = (x, y, -depth)       # camera space: -Z forward, +Y up
            holder.keyframe_insert('location', frame=f)
        for f, hide in ((0, True), (start - 2, True), (start - 1, False)):
            leaf.hide_render = hide
            leaf.keyframe_insert('hide_render', frame=f)
    # the closing leaf: broad, no tears in its centre, lands last and covers the lens completely
    big = leaf_mesh('leafwipe_close', 3.0, 1.9, bend=.05, twist=.0)
    big.data.materials.append(mat)
    hb = W.empty('leafwipe_hclose', (0, 0, 0), parent=cam)
    big.parent = hb
    big.location = (0, -1.5, 0)
    big.rotation_euler = (math.radians(-8), 0, 0)
    for f, y in ((N_FRAMES - 4, -2.6), (N_FRAMES, .0)):
        hb.location = (0, y, -.45)
        hb.keyframe_insert('location', frame=f)
    for f, hide in ((0, True), (N_FRAMES - 5, True), (N_FRAMES - 4, False)):
        big.hide_render = hide
        big.keyframe_insert('hide_render', frame=f)
    # warm backlight behind the leaves (the sun through the canopy)
    bl = W.area('LEAF_BACKLIGHT', (0, 0, 0), (0, 0, -1), 2.5, '#ffd79a', 0)
    bl.parent = cam
    bl.location = (0, .3, -2.6)
    bl.rotation_euler = (0, 0, 0)
    bl.data.energy = 0
    bl.data.keyframe_insert('energy', frame=f0 - 1)
    bl.data.energy = 900
    bl.data.keyframe_insert('energy', frame=f0 + 2)
    # motion blur only for the wipe (not animatable: frame_set_blur() switches it per rendered frame)
    bpy.context.scene.render.motion_blur_shutter = .6



def film_world():
    """Golden late-afternoon sky, painted in screen space for the camera (lighting sees a soft warm ambient):
    zenith dusk blue-grey → warm amber low sky, a low sun glow behind the arch, the left side a calmer, darker
    value for the HTML text. Animated to the jungle mist during P02."""
    w = bpy.data.worlds.new('GoldenSky')
    w.use_nodes = True
    n, l = w.node_tree.nodes, w.node_tree.links
    bg = n['Background']
    tc = n.new('ShaderNodeTexCoord')
    sep = n.new('ShaderNodeSeparateXYZ'); l.new(tc.outputs['Window'], sep.inputs[0])
    ramp = n.new('ShaderNodeValToRGB'); ramp.name = 'SKY'
    ramp.color_ramp.interpolation = 'EASE'
    els = ramp.color_ramp.elements
    els[0].position, els[0].color = 0.0, (*W.lin('#6d4a35'), 1)
    els[1].position, els[1].color = 1.0, (*W.lin('#26303d'), 1)
    e = els.new(.42); e.color = (*W.lin('#c88a55'), 1)
    e2 = els.new(.7); e2.color = (*W.lin('#6a5a58'), 1)
    l.new(sep.outputs['Y'], ramp.inputs[0])
    # sun glow behind the arch (screen-space, aspect corrected)
    dx = n.new('ShaderNodeMath'); dx.operation = 'SUBTRACT'; dx.inputs[1].default_value = .7
    dy = n.new('ShaderNodeMath'); dy.operation = 'SUBTRACT'; dy.inputs[1].default_value = .5
    l.new(sep.outputs['X'], dx.inputs[0]); l.new(sep.outputs['Y'], dy.inputs[0])
    asp = n.new('ShaderNodeMath'); asp.operation = 'MULTIPLY'; asp.name = 'aspect'
    asp.inputs[1].default_value = 16 / 9
    l.new(dx.outputs[0], asp.inputs[0])
    cmb = n.new('ShaderNodeCombineXYZ'); l.new(asp.outputs[0], cmb.inputs[0]); l.new(dy.outputs[0], cmb.inputs[1])
    ln = n.new('ShaderNodeVectorMath'); ln.operation = 'LENGTH'; l.new(cmb.outputs[0], ln.inputs[0])
    halo = n.new('ShaderNodeMapRange')
    halo.inputs['From Min'].default_value = 0; halo.inputs['From Max'].default_value = .62
    halo.inputs['To Min'].default_value = 1; halo.inputs['To Max'].default_value = 0
    l.new(ln.outputs['Value'], halo.inputs['Value'])
    hp = n.new('ShaderNodeMath'); hp.operation = 'POWER'; hp.inputs[1].default_value = 2.0
    l.new(halo.outputs['Result'], hp.inputs[0])
    disc = n.new('ShaderNodeMapRange')
    disc.inputs['From Min'].default_value = .07; disc.inputs['From Max'].default_value = .05
    l.new(ln.outputs['Value'], disc.inputs['Value'])
    glow = n.new('ShaderNodeMix'); glow.data_type = 'RGBA'; glow.blend_type = 'SCREEN'; glow.name = 'GLOW'
    l.new(hp.outputs[0], glow.inputs['Factor'])
    l.new(ramp.outputs[0], glow.inputs['A']); glow.inputs['B'].default_value = (*W.lin('#ffc98a'), 1)
    sund = n.new('ShaderNodeMix'); sund.data_type = 'RGBA'; sund.name = 'DISC'
    l.new(disc.outputs['Result'], sund.inputs['Factor'])
    l.new(glow.outputs['Result'], sund.inputs['A']); sund.inputs['B'].default_value = (*W.lin('#fff1d6'), 1)
    # calmer, darker left side (text zone): a soft horizontal multiply
    left = n.new('ShaderNodeMapRange')
    left.inputs['From Min'].default_value = .0; left.inputs['From Max'].default_value = .5
    left.inputs['To Min'].default_value = .5; left.inputs['To Max'].default_value = 1.0
    l.new(sep.outputs['X'], left.inputs['Value'])
    calm = n.new('ShaderNodeMix'); calm.data_type = 'RGBA'; calm.blend_type = 'MULTIPLY'; calm.name = 'CALM'
    calm.inputs['Factor'].default_value = 1
    l.new(sund.outputs['Result'], calm.inputs['A'])
    cl = n.new('ShaderNodeCombineColor'); l.new(left.outputs['Result'], cl.inputs[0])
    l.new(left.outputs['Result'], cl.inputs[1]); l.new(left.outputs['Result'], cl.inputs[2])
    l.new(cl.outputs[0], calm.inputs['B'])
    amb = n.new('ShaderNodeBackground'); amb.inputs['Color'].default_value = (*W.lin('#8a7a6e'), 1)
    amb.inputs['Strength'].default_value = .5
    lp = n.new('ShaderNodeLightPath')
    mx = n.new('ShaderNodeMixShader')
    l.new(calm.outputs['Result'], bg.inputs['Color'])
    l.new(lp.outputs['Is Camera Ray'], mx.inputs[0]); l.new(amb.outputs[0], mx.inputs[1]); l.new(bg.outputs[0], mx.inputs[2])
    l.new(mx.outputs[0], n['World Output'].inputs['Surface'])
    bpy.context.scene.world = w
    # P02: everything drifts to the jungle mist (the game's first frame)
    for f, cols in ((A1, ('#6d4a35', '#c88a55', '#6a5a58', '#26303d')), (N_FRAMES, ('#7fc6a6', '#a7dcc4', '#8fd0b4', '#5e9c88'))):
        order = sorted(ramp.color_ramp.elements, key=lambda x: x.position)
        for el, c in zip(order, cols):
            el.color = (*W.lin(c), 1)
            el.keyframe_insert('color', frame=f)
    for f, v in ((A1, (*W.lin('#ffc98a'), 1)), (N_FRAMES, (*W.lin('#e7f6dc'), 1))):
        glow.inputs['B'].default_value = v
        glow.inputs['B'].keyframe_insert('default_value', frame=f)
    return w


def lighting(volume=False):
    """P01 light: low golden sun from upper left in front (long warm light), amber rim from the sun-glow side,
    sky fill, and a warm bounce aimed at the temple stairs so Mara starts in light, not in the arch's shadow."""
    key = W.sun('KEY', (-.55, -.47, .62), '#ffcf98', 3.6, angle=1.8)
    W.area('RIM', (6.0, 11.0, 5.5), (0, .5, 1.4), 7, '#ffb877', 2000)
    W.area('FILL', (12, -8, 5), (0, 0, 1.2), 12, '#9fb8dc', 700)
    stairs = W.area('STAIRS_BOUNCE', (1.2, -1.6, 2.9), (.22, .75, 1.3), 1.0, '#ffd2a0', 55)
    stairs.data.spread = math.radians(35)     # a tight warm pool on the treads where Mara stands
    film_world()
    W.set_fog('#a8805e', 26, .028, .7)          # warm aerial perspective: far islands go to amber silhouettes
    g = bpy.data.node_groups['DepthFog']
    fogc = g.nodes['color'].inputs['Color']
    for f, col in ((A1 - 4, '#a8805e'), (A1 + 30, '#8fbca4'), (N_FRAMES, '#7fc6a6')):
        fogc.default_value = (*W.lin(col), 1)
        fogc.keyframe_insert('default_value', frame=f)
    for f, col in ((A1, '#ffcf98'), (N_FRAMES, '#ffe0a8')):
        key.data.color = W.srgb(col)
        key.data.keyframe_insert('color', frame=f)


def settings(res=(1280, 720), samples=12, denoise=True):
    sc = bpy.context.scene
    sc.render.resolution_x, sc.render.resolution_y = res
    sc.render.resolution_percentage = 100
    sc.cycles.samples = samples
    sc.cycles.use_adaptive_sampling = True
    sc.cycles.adaptive_threshold = .05
    sc.cycles.use_denoising = denoise
    sc.cycles.denoiser = 'OPENIMAGEDENOISE'
    sc.cycles.denoising_input_passes = 'RGB_ALBEDO_NORMAL'
    sc.cycles.denoising_prefilter = 'FAST'
    sc.cycles.max_bounces = 3
    sc.cycles.diffuse_bounces = 1
    sc.cycles.glossy_bounces = 1
    sc.cycles.transparent_max_bounces = 12
    sc.cycles.volume_bounces = 0
    sc.cycles.volume_step_rate = 4.0
    sc.cycles.volume_max_steps = 64
    sc.cycles.light_sampling_threshold = .02
    sc.render.use_persistent_data = True
    sc.render.fps = FPS
    sc.view_settings.view_transform = 'AgX'
    sc.view_settings.look = 'AgX - Medium High Contrast'
    sc.view_settings.exposure = -.1


# ----------------------------------------------------------------------------- Mara (blocked or the real clips)

OCHRE = '#c49752'   # DIRECCION §5.5: the web-only jacket colour (was #e6c68a, read as skin under warm light)


def recolor_jacket(ob):
    """Jacket vertices (pale warm sand) → ochre, keeping the baked AO and pushing the dark folds/seams darker."""
    import colorsys
    ca = ob.data.color_attributes[0]
    o = W.srgb(OCHRE)
    n = 0
    for d in ca.data:
        lin = d.color
        srgb = [(12.92 * c if c <= .0031308 else 1.055 * c ** (1 / 2.4) - .055) for c in lin[:3]]
        h, s, v = colorsys.rgb_to_hsv(*srgb)
        if .095 < h < .14 and .18 < s < .55 and v > .35:
            k = min(1.0, v / .9)
            new = [c * (k ** 1.6) for c in o]
            d.color = (*K.to_lin(new), lin[3])
            n += 1
    return n


def _import_clip(path, strips):
    """Import one of the Mara agent's clips (scene at FPS, so its seconds map to our frames) and play it through NLA
    strips: [(timeline_start, clip_from, clip_to, reverse)]."""
    before = set(bpy.data.objects)
    bpy.ops.import_scene.gltf(filepath=str(path))
    new = [o for o in bpy.data.objects if o not in before]
    for o in list(new):
        if o.name.startswith('Icosphere'):
            bpy.data.objects.remove(o, do_unlink=True)
            new.remove(o)
    for o in new:
        ad = o.animation_data
        if not ad or not ad.action:
            continue
        act, slot = ad.action, ad.action_slot
        for k, (start, a0, a1, rev) in enumerate(strips):
            tr = ad.nla_tracks.new()
            st = tr.strips.new(f'{act.name}.{k}', int(start), act)
            if slot is not None:
                st.action_slot = slot
            st.action_frame_start, st.action_frame_end = a0, a1
            st.frame_start = start
            st.frame_end = start + (a1 - a0)
            st.use_reverse = rev
            st.extrapolation = 'HOLD' if k == len(strips) - 1 else 'NOTHING'
        ad.action = None
    root = next(o for o in new if o.name.startswith('Mara'))
    return root, new


def _visible(objs, first, last):
    for o in objs:
        for f, hide in ((first - 1, True), (first, False), (last + 1, True)):
            if f < 0:
                continue
            o.hide_render = hide
            o.keyframe_insert('hide_render', frame=f)



def mara_film():
    """P01 loop (ping-pong of the first second, breathing on the stairs), the action (stairs → jump down → walk),
    the leap clip crossfaded in over 6 frames on the SAME rig (NLA), then a ballistic fall for P02.
    Toon + ink + ochre jacket."""
    sc = bpy.context.scene
    sc.render.fps = FPS
    h = LOOP // 2
    XF = 6
    r1, o1 = _import_clip(ANIM / 'shot1-intro.glb', [(0, 0, h, False), (h, 0, h, True),
                                                     (A0, CLIP_IN, CLIP_CUT + XF, False)])
    cut = A0 + (CLIP_CUT - CLIP_IN)
    # the leap: take its actions (armature, root, camera prop) and play them on the intro objects, blending in
    before = set(bpy.data.objects)
    bpy.ops.import_scene.gltf(filepath=str(ANIM / 'shot1-leap.glb'))
    leap = [o for o in bpy.data.objects if o not in before]
    acts = {}
    for o in leap:
        ad = o.animation_data
        if ad and ad.action:
            acts[o.name.split('.')[0]] = (ad.action, ad.action_slot)
    for o in leap:
        bpy.data.objects.remove(o, do_unlink=True)
    for o in o1:
        base = o.name.split('.')[0]
        if base not in acts or not o.animation_data:
            continue
        act, slot = acts[base]
        tr = o.animation_data.nla_tracks.new()
        st = tr.strips.new(f'{act.name}.leap', int(cut), act)
        if slot is not None:
            st.action_slot = slot
        st.action_frame_start, st.action_frame_end = 0, LEAP_LEN
        st.frame_start, st.frame_end = cut, cut + LEAP_LEN
        st.blend_in = XF
        st.extrapolation = 'HOLD'
    fall = W.empty('FALL', (0, 0, 0))
    r1.parent = fall
    for k in range(0, N_FRAMES - A1 + 2, 3):
        t = k / FPS
        fall.location = (.2 * t, -1.4 * t, -.5 * 9.81 * .45 * t * t - 1.0 * t)   # held dive, ~22 m in 3 s
        fall.keyframe_insert('location', frame=A1 + k)
    meshes = [o for o in o1 if o.type == 'MESH' and o.name.startswith('Hero')]
    foc = W.empty('FOCUS', (0, 0, 1.0))
    c1 = foc.constraints.new('COPY_LOCATION'); c1.target = r1; c1.use_offset = True
    mat = film_mara()
    for o in meshes:
        if o.data.color_attributes:
            o.data.color_attributes[0].name = 'Col'
            if 'Body' in o.name:
                print('[shot1] jacket vertices recoloured:', recolor_jacket(o))
        o.data.materials.clear()
        o.data.materials.append(mat)
        if 'eye' not in o.name.lower():
            ink_outline(o)
    return foc


# ----------------------------------------------------------------------------- camera (P01 → P02, one take)
T0 = Vector((.0, .3, 1.15))          # P01 aim (closer: Mara >= 12 % of the frame height at rest)
AZ, PITCH, DIST = math.radians(33), math.radians(18), 16.8
C0 = T0 + DIST * Vector((math.sin(AZ) * math.cos(PITCH), -math.cos(AZ) * math.cos(PITCH), math.sin(PITCH)))
SHIFT_X = -.26                       # pushes the island into the right 58 %; the left third is the text zone


def camera_rig(focus):
    sc = bpy.context.scene
    cam = W.camera('SHOT1', tuple(C0), tuple(T0), 50)
    tgt = W.empty('SHOT1_aim', tuple(T0))
    con = cam.constraints.new('TRACK_TO')
    con.target = tgt
    con.track_axis = 'TRACK_NEGATIVE_Z'
    con.up_axis = 'UP_Y'

    def key(f, loc, aim, lens, shift):
        cam.location, tgt.location = Vector(loc), Vector(aim)
        cam.data.lens, cam.data.shift_x = lens, shift
        cam.keyframe_insert('location', frame=f)
        tgt.keyframe_insert('location', frame=f)
        cam.data.keyframe_insert('lens', frame=f)
        cam.data.keyframe_insert('shift_x', frame=f)

    # P01: still during the loop; with the action a 6 % dolly-in and a slight pan right with Mara
    key(0, C0, T0, 50, SHIFT_X)
    key(A0 - 1, C0, T0, 50, SHIFT_X)
    dolly = T0 + (C0 - T0) * .94
    key(A1 - 26, dolly + Vector((.3, 0, 0)), T0 + Vector((.35, -.6, -.05)), 50, SHIFT_X * .6)
    # the jump: pedestal down and tilt down 12°, which becomes the fall (P02) without a cut
    key(A1, dolly + Vector((.1, .6, -2.2)), Vector((.4, -4.0, -2.4)), 40, 0)
    # P02: under the island, looking up past Mara at the keel; ride down with her, orbiting 20° (28 mm)
    for k, f in enumerate(list(range(A1 + 4, N_FRAMES, 4)) + [N_FRAMES]):
        sc.frame_set(f)
        bpy.context.view_layer.update()
        m = focus.matrix_world.translation.copy()
        u = (f - A1) / (N_FRAMES - A1)
        ang = math.radians(20) * u
        off = Vector((5.4, -6.4, -3.2 + 2.4 * min(1.0, u * 2.2)))   # under the keel, then level with her through the clouds
        off = Vector((off.x * math.cos(ang) - off.y * math.sin(ang), off.x * math.sin(ang) + off.y * math.cos(ang), off.z))
        aim = m + Vector((0, 0, .5 * (1 - u) - .2 * u))   # Mara a little above centre (~40 % from the top)
        key(f, m + off * (.85 + .15 * u), aim, 28 if f > A1 + 10 else 34, 0)
    cam.data.dof.use_dof = True
    cam.data.dof.focus_object = focus
    cam.data.dof.aperture_fstop = 4.0
    cam.data.sensor_width = 36
    cam.data.sensor_fit = 'HORIZONTAL'
    sc.camera = cam
    # leaf wipe (P02 → P03): in the last 8 frames jungle leaves sweep up through the lens until they fill it
    leaf_curtain(cam)
    return cam


# ----------------------------------------------------------------------------- main
def frame_set_blur(sc, f):
    sc.frame_set(f)
    sc.render.use_motion_blur = f >= N_FRAMES - 8


def main():
    res = tuple(int(x) for x in arg('--res', '1440x810').split('x'))
    samples = int(arg('--samples', '16'))
    t0 = time.time()
    build(volume=False)
    focus = mara_film()
    camera_rig(focus)
    sc = bpy.context.scene
    sc.frame_start, sc.frame_end = 0, N_FRAMES
    settings(res, samples)
    sc.render.fps = FPS
    print(f'[shot1] scene built in {time.time() - t0:.0f}s, {N_FRAMES + 1} frames at {FPS} fps', flush=True)
    if arg('--stills'):
        for f in [int(x) for x in arg('--stills').split(',')]:
            frame_set_blur(sc, f)
            sc.render.filepath = str(OUT / f'still-{res[0]}-{f:04d}.png')
            t = time.time()
            bpy.ops.render.render(write_still=True)
            print(f'[still] {f} {res[0]}x{res[1]} {samples}spp {time.time() - t:.1f}s', flush=True)
        return
    a, b = [int(x) for x in arg('--frames', f'0-{N_FRAMES}').split('-')]
    step = int(arg('--step', '1'))
    sub = OUT / arg('--tag', f'{res[0]}')
    sub.mkdir(exist_ok=True)
    for f in range(a, b + 1, step):
        path = sub / f'{f // step:04d}.png'
        if path.exists() and '--force' not in ARGS:
            continue
        frame_set_blur(sc, f)
        sc.render.filepath = str(path)
        t = time.time()
        bpy.ops.render.render(write_still=True)
        print(f'[frame] {f} {time.time() - t:.1f}s', flush=True)


if __name__ == "__main__":
    main()
