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


def film_mara(name='F_Mara', rim='#ffcf86'):
    """The game's soft-cel look in Cycles: Toon diffuse + a little gloss + fresnel rim (warm, from the sun side)."""
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    n, l = m.node_tree.nodes, m.node_tree.links
    out = n['Material Output']
    n.remove(n['Principled BSDF'])
    vc = n.new('ShaderNodeVertexColor'); vc.layer_name = 'Col'
    sat = n.new('ShaderNodeHueSaturation'); sat.inputs['Saturation'].default_value = 1.12
    l.new(vc.outputs['Color'], sat.inputs['Color'])
    toon = n.new('ShaderNodeBsdfToon'); toon.inputs['Size'].default_value = .62; toon.inputs['Smooth'].default_value = .12
    l.new(sat.outputs['Color'], toon.inputs['Color'])
    soft = n.new('ShaderNodeBsdfDiffuse')
    l.new(sat.outputs['Color'], soft.inputs['Color'])
    base = n.new('ShaderNodeMixShader'); base.inputs[0].default_value = .35
    l.new(toon.outputs[0], base.inputs[1]); l.new(soft.outputs[0], base.inputs[2])
    gl = n.new('ShaderNodeBsdfGlossy'); gl.inputs['Roughness'].default_value = .35
    fr = n.new('ShaderNodeFresnel'); fr.inputs['IOR'].default_value = 1.35
    gm = n.new('ShaderNodeMixShader')
    l.new(fr.outputs[0], gm.inputs[0]); l.new(base.outputs[0], gm.inputs[1]); l.new(gl.outputs[0], gm.inputs[2])
    lw = n.new('ShaderNodeLayerWeight'); lw.inputs['Blend'].default_value = .2
    pw = n.new('ShaderNodeMath'); pw.operation = 'POWER'; pw.inputs[1].default_value = 2.2
    l.new(lw.outputs['Facing'], pw.inputs[0])
    em = n.new('ShaderNodeEmission'); em.inputs['Color'].default_value = (*W.lin(rim), 1)
    st = n.new('ShaderNodeMath'); st.operation = 'MULTIPLY'; st.inputs[1].default_value = 1.4
    l.new(pw.outputs[0], st.inputs[0]); l.new(st.outputs[0], em.inputs['Strength'])
    add = n.new('ShaderNodeAddShader')
    l.new(gm.outputs[0], add.inputs[0]); l.new(em.outputs[0], add.inputs[1])
    l.new(add.outputs[0], out.inputs['Surface'])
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
    # far islands only behind/right of the island: the left third stays clean sky for the HTML (text zone)
    P.distant_islands([(24, 34, -4, 2.0), (36, 60, 7, 3.0), (14, 70, -9, 2.6)], seed=2)
    clouds()
    lighting(volume)
    return isl


def cloud_mat(name='F_Cloud', col='#c9d6d2', dens=1.0):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    n, l = m.node_tree.nodes, m.node_tree.links
    n.remove(n['Principled BSDF'])
    tc = n.new('ShaderNodeTexCoord')
    nz = n.new('ShaderNodeTexNoise'); nz.inputs['Scale'].default_value = .9; nz.inputs['Detail'].default_value = 6
    nz.inputs['Roughness'].default_value = .55
    l.new(tc.outputs['Object'], nz.inputs['Vector'])
    # radial falloff of the card so edges never show
    sep = n.new('ShaderNodeSeparateXYZ'); l.new(tc.outputs['Generated'], sep.inputs[0])
    gx = n.new('ShaderNodeMath'); gx.operation = 'SUBTRACT'; gx.inputs[1].default_value = .5
    gy = n.new('ShaderNodeMath'); gy.operation = 'SUBTRACT'; gy.inputs[1].default_value = .5
    l.new(sep.outputs['X'], gx.inputs[0]); l.new(sep.outputs['Y'], gy.inputs[0])
    cmb = n.new('ShaderNodeCombineXYZ'); l.new(gx.outputs[0], cmb.inputs[0]); l.new(gy.outputs[0], cmb.inputs[1])
    ln = n.new('ShaderNodeVectorMath'); ln.operation = 'LENGTH'; l.new(cmb.outputs[0], ln.inputs[0])
    edge = n.new('ShaderNodeMapRange')
    edge.inputs['From Min'].default_value = .5; edge.inputs['From Max'].default_value = .15
    l.new(ln.outputs['Value'], edge.inputs['Value'])
    shape = n.new('ShaderNodeMapRange')
    shape.inputs['From Min'].default_value = .45; shape.inputs['From Max'].default_value = .68
    l.new(nz.outputs['Fac'], shape.inputs['Value'])
    a = n.new('ShaderNodeMath'); a.operation = 'MULTIPLY'
    l.new(edge.outputs['Result'], a.inputs[0]); l.new(shape.outputs['Result'], a.inputs[1])
    a2 = n.new('ShaderNodeMath'); a2.operation = 'MULTIPLY'; a2.inputs[1].default_value = dens
    l.new(a.outputs[0], a2.inputs[0])
    lit = n.new('ShaderNodeBsdfDiffuse'); lit.inputs['Color'].default_value = (*W.lin(col), 1)
    glow = n.new('ShaderNodeEmission'); glow.inputs['Color'].default_value = (*W.lin(col), 1)
    glow.inputs['Strength'].default_value = .35
    body = n.new('ShaderNodeAddShader'); l.new(lit.outputs[0], body.inputs[0]); l.new(glow.outputs[0], body.inputs[1])
    tr = n.new('ShaderNodeBsdfTransparent')
    mx = n.new('ShaderNodeMixShader')
    l.new(a2.outputs[0], mx.inputs[0]); l.new(tr.outputs[0], mx.inputs[1]); l.new(body.outputs[0], mx.inputs[2])
    l.new(mx.outputs[0], n['Material Output'].inputs['Surface'])
    return m


def clouds():
    """P02: three soft cloud layers under the island (warm → jade, the colour of the game's mist), then the
    jungle canopy the camera falls into (leaf wipe into P03)."""
    rnd = random.Random(9)
    layers = [(-8, '#d9c4ae', 50, .85), (-13.5, '#b7c7bd', 60, .95), (-19, '#8fbfa8', 70, 1.0)]
    for k, (z, col, size, dens) in enumerate(layers):
        mat = cloud_mat(f'F_Cloud{k}', col, dens)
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


def leaf_curtain(cam, n=16, frames=8):
    """Leaves parented to the camera (so the wipe is exact and repeatable): each enters from below the frame and
    settles over the lens; on the last frame they cover it completely. Translucent with a soft glow (never black)."""
    rnd = random.Random(4)
    fol = bpy.data.materials.new('F_Canopy')
    fol.use_nodes = True
    nn, ll = fol.node_tree.nodes, fol.node_tree.links
    bsdf = nn['Principled BSDF']
    vc = nn.new('ShaderNodeVertexColor'); vc.layer_name = 'Col'
    ll.new(vc.outputs['Color'], bsdf.inputs['Base Color'])
    bsdf.inputs['Roughness'].default_value = .55
    ll.new(vc.outputs['Color'], bsdf.inputs['Emission Color'])
    bsdf.inputs['Emission Strength'].default_value = .45
    W._out(fol, bsdf.outputs[0])
    f0 = N_FRAMES - frames
    for k in range(n):
        name = 'monstera'
        root, ms = W.import_glb(name, (0, 0, 0), 0, 1.0)
        for m in ms:
            W.assign(m, fol)
        holder = W.empty(f'leafwipe{k}', (0, 0, 0), parent=cam)
        root.parent = holder
        sc_ = rnd.uniform(.32, .5) if name == 'monstera' else rnd.uniform(.16, .22)
        root.scale = (sc_,) * 3
        root.rotation_euler = (math.radians(90 + rnd.uniform(-25, 25)), rnd.uniform(-.6, .6), rnd.uniform(0, 6.28))
        x, depth = rnd.uniform(-.55, .55), rnd.uniform(.55, 1.2)
        start = f0 + int(k * frames / n * .7)
        for f, y in ((start - 1, -1.6), (start, -1.25), (N_FRAMES, -.42 + .9 * (k % 6) / 5 + rnd.uniform(-.08, .08))):
            holder.location = (x, y, -depth)     # camera space: -Z is forward, +Y up
            holder.keyframe_insert('location', frame=f)
        for f, hide in ((0, True), (start - 2, True), (start - 1, False)):
            for m in ms + [root]:
                m.hide_render = hide
                m.keyframe_insert('hide_render', frame=f)


def lighting(volume=False):
    """P01 light (DIRECCION §3.3): sun #ffd3a1 from upper left and in front at 40°, amber backlight #ffb877, sky
    fill #8fb6e8 at a third; sky #0d1215 → #1d2529 with the #5a3f26 halo behind the arch. P02 animates the sun to
    #ffe0a8 and the fog to the jungle mist #7fc6a6."""
    key = W.sun('KEY', (-.55, -.47, .69), '#ffd3a1', 4.0, angle=1.8)
    W.area('RIM', (3.5, 9.0, 6.5), (0, .5, 1.6), 6, '#ffb877', 2600)
    W.area('FILL', (12, -8, 5), (0, 0, 1.2), 12, '#8fb6e8', 900)
    W.world('#0d1215', '#1d2529', ambient='#33414a', strength=.42, horizon='#161d21', glow='#5a3f26',
            glow_pos=(.66, .6), glow_size=.5)
    W.set_fog('#172025', 24, .03, .75)
    g = bpy.data.node_groups['DepthFog']
    fogc = g.nodes['color'].inputs['Color']
    for f, col in ((A1 - 4, '#172025'), (A1 + 40, '#5e9c88'), (N_FRAMES, '#7fc6a6')):
        fogc.default_value = (*W.lin(col), 1)
        fogc.keyframe_insert('default_value', frame=f)
    for f, col in ((A1, '#ffd3a1'), (N_FRAMES, '#ffe0a8')):
        key.data.color = W.srgb(col)
        key.data.keyframe_insert('color', frame=f)
    # the sky itself drifts to the jungle haze during the fall (camera rays only)
    w = bpy.context.scene.world
    ramp = next(n for n in w.node_tree.nodes if n.type == 'VALTORGB')
    for f, cols in ((A1, ('#1d2529', '#0d1215')), (N_FRAMES, ('#9fd3bd', '#5e9c88'))):
        ramp.color_ramp.elements[0].color = (*W.lin(cols[0]), 1)
        ramp.color_ramp.elements[-1].color = (*W.lin(cols[1]), 1)
        ramp.color_ramp.elements[0].keyframe_insert('color', frame=f)
        ramp.color_ramp.elements[-1].keyframe_insert('color', frame=f)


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
    """P01 loop (ping-pong of the first second, breathing on the stairs), the action (stairs → jump down → walk,
    then the leap clip: run and dive), and a ballistic fall after the clip for P02. Toon + ink + ochre jacket."""
    sc = bpy.context.scene
    sc.render.fps = FPS
    h = LOOP // 2
    r1, o1 = _import_clip(ANIM / 'shot1-intro.glb', [(0, 0, h, False), (h, 0, h, True),
                                                     (A0, CLIP_IN, CLIP_CUT, False)])
    cut = A0 + (CLIP_CUT - CLIP_IN)
    r2, o2 = _import_clip(ANIM / 'shot1-leap.glb', [(cut, 0, LEAP_LEN, False)])
    _visible([o for o in o1 if o.type == 'MESH'], 0, cut - 1)
    _visible([o for o in o2 if o.type == 'MESH'], cut, 10000)
    fall = W.empty('FALL', (0, 0, 0))
    r2.parent = fall
    for k in range(0, N_FRAMES - A1 + 2, 3):
        t = k / FPS
        fall.location = (.2 * t, -1.4 * t, -.5 * 9.81 * .45 * t * t - 1.0 * t)   # held dive, ~22 m in 3 s
        fall.keyframe_insert('location', frame=A1 + k)
    meshes = [o for o in o1 + o2 if o.type == 'MESH' and o.name.startswith('Hero')]
    foc = W.empty('FOCUS', (0, 0, 1.0))
    c1 = foc.constraints.new('COPY_LOCATION'); c1.target = r1; c1.use_offset = True
    c2 = foc.constraints.new('COPY_LOCATION'); c2.target = r2; c2.use_offset = True
    c2.influence = 0
    c2.keyframe_insert('influence', frame=cut - 1)
    c2.influence = 1
    c2.keyframe_insert('influence', frame=cut)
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
T0 = Vector((-.2, .2, 1.0))          # P01 aim
AZ, PITCH, DIST = math.radians(35), math.radians(18), 22.0
C0 = T0 + DIST * Vector((math.sin(AZ) * math.cos(PITCH), -math.cos(AZ) * math.cos(PITCH), math.sin(PITCH)))
SHIFT_X = -.22                       # pushes the island into the right 58 %; the left third is the text zone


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
        off = Vector((5.0, -6.0, -3.4))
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
def main():
    res = tuple(int(x) for x in arg('--res', '1600x900').split('x'))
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
            sc.frame_set(f)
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
        sc.frame_set(f)
        sc.render.filepath = str(path)
        t = time.time()
        bpy.ops.render.render(write_still=True)
        print(f'[frame] {f} {time.time() - t:.1f}s', flush=True)


if __name__ == "__main__":
    main()
