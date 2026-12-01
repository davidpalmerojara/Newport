"""Shot 3 · P09 «La pantalla» + P10 «El taller» (loop) + P11 «Cerrar y cruzar» + P12 «¿Hablamos?» (DIRECCION §3.3),
one Blender take over the workspace island and the closing island, in the film look of shots 1–2.

    /opt/bpy5/bin/python production/blender/film/shot3.py -- --stills 0,47,93,120,180,230,262,300,333 [--res 1440x810]
    /opt/bpy5/bin/python production/blender/film/shot3.py -- --frames 0-381 [--step 1] [--tag 1440]   # resumable
    add --mobile for the 9:16 camera (720×1280).

Inputs: $ARTE_SCRATCH/raw-diorama-workspace.glb, raw-diorama-closing.glb, raw-stool.glb, raw-lamp.glb (written by
build_workspace.py / build_closing.py / build_props.py) and the Mara agent's clips production/anim/p09-pantalla,
p10-taller-loop, p11-cerrar (trimmed in the NLA), p12-saludo, p12-loop (imported at 24 fps: natural timing). The
laptop and its Lid come from the clips. The laptop screen shows the comparator's photo (mara-foto), so P09 opens on
the same image P08 ends on.
Timeline (24 fps): P09 0–93 · P10 loop 94–141 · P11 142–450 · P12 wave 451–522 · P12 loop 523–570.
"""
import math
import sys
import time
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
sys.path.insert(0, str(HERE.parent / 'aventura'))
import bpy  # noqa: E402
from mathutils import Vector  # noqa: E402
import shot1 as S  # noqa: E402
import posters as P  # noqa: E402,F401
from world import K  # noqa: E402
import world as W  # noqa: E402

ARGS = S.ARGS
arg = S.arg
MOBILE = S.MOBILE
FPS = 24
P09, P10, P11, P12W, P12L = 94, 48, 309, 72, 48   # P11 = p11-cerrar 0–64 + 100–345 (NLA trim; over the plank)
A10 = P09                     # 94
A11 = A10 + P10               # 142
A12 = A11 + P11               # 262
A12L = A12 + P12W             # 334
N_FRAMES = A12L + P12L - 1    # 381
OUT = W.SCRATCH / 'shot3'
OUT.mkdir(parents=True, exist_ok=True)
ANIM = W.ROOT / 'production/anim'
P12_DIST, P12_DIST_M, P12_SHIFT = 11.0, 5.7, -.2
PHOTO = W.ROOT / 'assets/tesela-compare/mara-foto/original.webp'
# the closing island sits along Mara's P11 heading, across the void (P11 ends at workspace (2.65, -1.77), yaw 0.97)
HEAD = Vector((math.sin(.97), -math.cos(.97), 0))
UNDER_ARCH = Vector((0, .65, .02))                                    # closing anchor MARA_under_arch (Blender)
O = Vector((2.65, -1.77, 0)) + HEAD * 5.55 - UNDER_ARCH               # closing island offset (shot3-marks.json)
PLANK = (Vector((2.65, -1.77, 0)) + HEAD * .25, Vector((2.65, -1.77, 0)) + HEAD * 2.85)   # over the 2.2 m gap


def b(v3):
    return Vector((v3[0], -v3[2], v3[1]))


def manifest(key):
    import json
    return json.loads((W.OUT_MODELS / 'dioramas.json').read_text())[key]


def import_raw(name, offset=Vector()):
    before = set(bpy.data.objects)
    bpy.ops.import_scene.gltf(filepath=str(W.SCRATCH / f'raw-{name}.glb'))
    new = [o for o in bpy.data.objects if o not in before]
    for o in new:
        if o.parent is None:
            o.location += offset
    return new


def screen_mat():
    """The laptop screen: the photo, emissive, with a subtle 3 % pixel grid."""
    m = bpy.data.materials.new('F_LaptopScreen')
    m.use_nodes = True
    n, l = m.node_tree.nodes, m.node_tree.links
    n.remove(n['Principled BSDF'])
    uv = n.new('ShaderNodeUVMap')
    tex = n.new('ShaderNodeTexImage'); tex.image = bpy.data.images.load(str(PHOTO))
    l.new(uv.outputs['UV'], tex.inputs['Vector'])
    grid = n.new('ShaderNodeTexBrick')
    grid.inputs['Scale'].default_value = 420
    grid.inputs['Mortar Size'].default_value = .004
    grid.inputs['Color1'].default_value = (1, 1, 1, 1); grid.inputs['Color2'].default_value = (1, 1, 1, 1)
    grid.inputs['Mortar'].default_value = (.97, .97, .97, 1)
    grid.offset = 0
    l.new(uv.outputs['UV'], grid.inputs['Vector'])
    mul = n.new('ShaderNodeMix'); mul.data_type = 'RGBA'; mul.blend_type = 'MULTIPLY'; mul.inputs['Factor'].default_value = 1
    l.new(tex.outputs['Color'], mul.inputs['A']); l.new(grid.outputs['Color'], mul.inputs['B'])
    em = n.new('ShaderNodeEmission'); em.inputs['Strength'].default_value = 1.0
    l.new(mul.outputs['Result'], em.inputs['Color'])
    gl = n.new('ShaderNodeBsdfGlossy'); gl.inputs['Roughness'].default_value = .08
    gl.inputs['Color'].default_value = (.04, .04, .04, 1)
    add = n.new('ShaderNodeAddShader'); l.new(em.outputs[0], add.inputs[0]); l.new(gl.outputs[0], add.inputs[1])
    l.new(add.outputs[0], n['Material Output'].inputs['Surface'])
    # the screen goes dark when she closes the lid (P11 0.3–0.9 s): «fin de la jornada»
    for f, v in ((A11 + 8, 1.0), (A11 + 20, 0.0)):
        em.inputs['Strength'].default_value = v
        em.inputs['Strength'].keyframe_insert('default_value', frame=f)
    return m


# ----------------------------------------------------------------------------- scene
def build():
    W.reset()
    sc = bpy.context.scene
    sc.render.fps = FPS
    stone, fol, wood = S.film_stone(), S.film_foliage(), S.film_stone('F_Wood')
    mug_box = ((-.36, -.2), (.70, .84), (.72, .87))     # the desk mug (Blender x, y, z): moved off the screen axis
    cloth = W.vc_mat('M_Cloth', rough=.9, bump=0, sheen=.4)
    for name, off in (('diorama-workspace', Vector()), ('diorama-closing', O)):
        for o in import_raw(name, off):
            if o.type != 'MESH':
                continue
            if o.data.color_attributes:
                o.data.color_attributes[0].name = 'Col'
            mn = o.data.materials[0].name.split('.')[0] if o.data.materials else ''
            if mn in ('M_LampGlow', 'M_Glow'):
                W.assign(o, W.M('lamp') if mn == 'M_LampGlow' else W.M('glow'))
                continue
            if mn == 'M_Cloth' and off.length == 0:
                mw = o.matrix_world
                inv = mw.inverted()
                for v in o.data.vertices:
                    p_ = mw @ v.co
                    if all(lo <= p_[i] <= hi for i, (lo, hi) in enumerate(mug_box)):
                        v.co = inv @ (p_ + Vector((.5, 0, 0)))
            if mn == 'M_Stone' and off.length > 0:
                import bmesh as _bm
                bpy.context.view_layer.update()
                bm = _bm.new(); bm.from_mesh(o.data)
                mw = o.matrix_world
                kill = []
                for v in bm.verts:
                    q = mw @ v.co - O
                    if -.45 <= q.x <= .45 and -2.4 <= q.y <= .95 and -.06 <= q.z <= .06:
                        kill.append(v)
                _bm.ops.delete(bm, geom=kill, context='VERTS')
                bm.to_mesh(o.data); bm.free()
            W.assign(o, {'M_Stone': stone, 'M_Foliage': fol, 'M_Wood': wood, 'M_Cloth': cloth,
                         'M_Metal': W.M('metal')}.get(mn, stone))
    ws = manifest('workspace')
    for name, key, yaw in (('stool', 'STOOL', 0), ('lamp', 'LAMP', math.radians(200))):
        for o in import_raw(name, b(ws['anchors'][key])):
            if o.parent is None:
                o.rotation_euler.z = yaw
            if o.type == 'MESH':
                o.data.color_attributes[0].name = 'Col'
                mn = o.data.materials[0].name.split('.')[0]
                W.assign(o, W.M('lamp') if mn == 'M_LampGlow' else (wood if mn == 'M_Wood' else W.M('metal')))
    plank()
    lighting(ws)


def plank():
    """The plank over the 2.2 m gap between the islands (shot3-marks.json), and stepping stones on her line from the
    plank end to the arch (the closing island's own front path is removed in the film scene)."""
    import random as _r
    rnd = _r.Random(12)
    a0, a1 = PLANK[1] + HEAD * .25, O + UNDER_ARCH - HEAD * .35
    flags = []
    n = 5
    for i in range(n):
        p_ = a0.lerp(a1, i / (n - 1)) + Vector((rnd.uniform(-.06, .06), rnd.uniform(-.06, .06), 0))
        w = rnd.uniform(.5, .62)
        flags.append(K.box(f'stepstone{i}', (w, w * rnd.uniform(.75, .9), .07), loc=(p_.x, p_.y, 0.0), tag='stone_clean',
                           bevel=.03, segs=1, rot=(0, 0, rnd.uniform(-.5, .5)), res=.3, pv=rnd.random()))
    for o in flags:
        K.paint(o, K.Ctx(height=.2, seed=5))
        K.finalize(o, K.Ctx(height=.2), ao_strength=0)
        W.assign(o, S.film_stone('F_Stepstone'))
    a, b_ = PLANK
    d = b_ - a
    pl = K.box('PLANK', (d.length, .45, .06), loc=tuple((a + b_) / 2 + Vector((0, 0, -.03))), tag='wood', bevel=.01,
               segs=1, res=.3, rot=(0, 0, math.atan2(d.y, d.x)))
    ropes = [K.tube(f'plank_rope{i}', [a + Vector((0, 0, 0)), (a + b_) / 2 + Vector((0, 0, -.12)), b_],
                    .018, sides=6, tag='rope') for i in range(1)]
    for o in [pl] + ropes:
        K.paint(o, K.Ctx(height=.2, seed=3))
        K.finalize(o, K.Ctx(height=.2), ao_strength=0)
        W.assign(o, S.film_stone('F_Plank'))


def lighting(ws):
    """P09–P10 blue hour (#0f1526 → #33466b, lamp and lantern #ffc07a, moon fill #9db4ff); P11–P12 night
    (#070b16 → #1f2b48, moon #b8c8ff behind the closing arch, lantern #ffb867 brighter on the wave)."""
    moon = W.sun('MOONLIGHT', (.45, .8, .55), '#9db4ff', 1.6, angle=2.0)
    fill = W.area('FILL', (-8, -9, 5), (0, 0, 1), 10, '#6f86c4', 850)
    lamp = b(ws['anchors']['LAMP'])
    lant = b(ws['anchors']['LANTERN'])
    W.point('LAMP_LIGHT', tuple(lamp + Vector((.02, .14, .33))), '#ffc07a', 280, .03)
    W.point('LANTERN_LIGHT', tuple(lant + Vector((0, 0, -.05))), '#ffb867', 520, .05)
    W.area('WARM_BOUNCE', (0, -4, 3), (-.4, .6, .8), 4, '#ffb877', 160)
    cl = manifest('closing')
    clant = b(cl['anchors']['LANTERN']) + O
    cl_l = W.point('CLOSING_LANTERN', tuple(clant), '#ffb867', 260, .05)
    for f, e in ((A12 + 18, 260), (A12 + 30, 300), (A12 + 60, 300), (A12 + 72, 260)):      # +15 % on the wave
        cl_l.data.energy = e
        cl_l.data.keyframe_insert('energy', frame=f)
    # laptop screen light on her face/hair (P09–P10), off when the lid closes
    scr = W.area('SCREEN_LIGHT', tuple(b(ws['anchors']['LAPTOP']) + Vector((0, .05, .25))), (-.33, .1, 1.2), .3,
                 '#cfd8ff', 0)
    for f, e in ((0, 25), (A11 + 8, 25), (A11 + 20, 0)):
        scr.data.energy = e
        scr.data.keyframe_insert('energy', frame=f)
    for f, c, e in ((A11, '#9db4ff', 1.6), (A12, '#b8c8ff', 1.9)):
        moon.data.color, moon.data.energy = W.srgb(c), e
        moon.data.keyframe_insert('color', frame=f); moon.data.keyframe_insert('energy', frame=f)
    w = S.film_world()
    if w.node_tree.animation_data:
        w.node_tree.animation_data_clear()
    disc = w.node_tree.nodes['DISC']                 # no painted sun disc at blue hour / night (the moon is real)
    for lk in list(disc.inputs['Factor'].links):
        w.node_tree.links.remove(lk)
    disc.inputs['Factor'].default_value = 0
    ramp = w.node_tree.nodes['SKY']
    els = sorted(ramp.color_ramp.elements, key=lambda x: x.position)
    for f, cols in ((A11, ('#1d2640', '#33466b', '#5b5e83', '#46507a', '#26304a', '#0f1526')),
                    (A12, ('#121a30', '#1f2b48', '#2a3558', '#1d2744', '#111a30', '#070b16'))):
        for el, c in zip(els, cols):
            el.color = (*W.lin(c), 1)
            el.keyframe_insert('color', frame=f)
    glow = w.node_tree.nodes['GLOW'].inputs['B']
    for f, c in ((A11, '#7a6aa0'), (A12, '#3a4670')):
        glow.default_value = (*W.lin(c), 1)
        glow.keyframe_insert('default_value', frame=f)
    W.set_fog('#26304a', 16, .03, .75)
    g = bpy.data.node_groups['DepthFog']
    if g.animation_data:
        g.animation_data_clear()
    for f, c in ((A11, '#26304a'), (A12, '#18213a')):
        g.nodes['color'].inputs['Color'].default_value = (*W.lin(c), 1)
        g.nodes['color'].inputs['Color'].keyframe_insert('default_value', frame=f)
    for o in bpy.data.objects:
        if o.type == 'LIGHT' and o.data.type == 'AREA':
            o.visible_glossy = False


# ----------------------------------------------------------------------------- Mara: one rig, five clips
def mara():
    sc = bpy.context.scene
    r, objs = S._import_clip(ANIM / 'p09-pantalla.glb', [(0, 0, P09, False)])
    clips = [('p10-taller-loop', A10, 0, P10, 0), ('p11-cerrar', A11, 0, 64, 2), ('p11-cerrar', A11 + 64, 100, 345, 4),
             ('p12-saludo', A12, 0, P12W, 0), ('p12-loop', A12L, 0, P12L, 2)]
    for name, start, a0, a1, blend in clips:
        before = set(bpy.data.objects)
        bpy.ops.import_scene.gltf(filepath=str(ANIM / f'{name}.glb'))
        new = [o for o in bpy.data.objects if o not in before]
        acts = {o.name.split('.')[0]: (o.animation_data.action, o.animation_data.action_slot)
                for o in new if o.animation_data and o.animation_data.action}
        for o in new:
            bpy.data.objects.remove(o, do_unlink=True)
        for o in objs:
            base = o.name.split('.')[0]
            if base not in acts or not o.animation_data:
                continue
            act, slot = acts[base]
            tr = o.animation_data.nla_tracks.new()
            st = tr.strips.new(f'{act.name}.{name}', start, act)
            if slot is not None:
                st.action_slot = slot
            st.action_frame_end = a1           # range first, then move the strip (setting frame_end rescales)
            st.action_frame_start = a0
            st.scale, st.repeat = 1.0, 1.0
            st.frame_start = start
            st.blend_in = blend
            st.extrapolation = 'HOLD_FORWARD'   # never hold backwards over the earlier clips
    # P12 clips are in closing-island space: carry the root by the island offset from A12 on
    mroot = next(o for o in objs if o.name.startswith('Mara'))
    carrier = W.empty('CARRIER', (0, 0, 0))
    mroot.parent = carrier
    for f, v in ((A12 - 1, Vector()), (A12, O)):
        carrier.location = v
        carrier.keyframe_insert('location', frame=f)
    for fc in (carrier.animation_data.action.fcurves if hasattr(carrier.animation_data.action, 'fcurves') else []):
        for kp in fc.keyframe_points:
            kp.interpolation = 'CONSTANT'
    if not hasattr(carrier.animation_data.action, 'fcurves'):
        for layer in carrier.animation_data.action.layers:
            for strip in layer.strips:
                for bag in strip.channelbags:
                    for fc in bag.fcurves:
                        for kp in fc.keyframe_points:
                            kp.interpolation = 'CONSTANT'
    mat = S.film_mara()
    shot_screen = screen_mat()
    for o in objs:
        if o.type != 'MESH':
            continue
        if o.data.color_attributes:
            o.data.color_attributes[0].name = 'Col'
        if o.name.startswith('Hero'):
            if 'Body' in o.name:
                S.recolor_jacket(o)
            o.data.materials.clear()
            o.data.materials.append(mat)
            if 'Eye' not in o.name:
                S.ink_outline(o, thickness=.009)
        elif o.data.materials:
            mn = o.data.materials[0].name.split('.')[0]
            W.assign(o, {'M_Metal': W.M('metal'), 'M_Cloth': W.M('cloth'), 'M_Glaze': W.M('glaze'),
                         'M_Keys': W.vc_mat('M_Keys', rough=.6, bump=0)}.get(mn, W.M('metal')))
        if o.parent and o.parent.name.startswith('camera'):
            o.hide_render = True              # her photo camera is stowed in these shots
    lit = bpy.data.collections.new('MaraLit')
    sc.collection.children.link(lit)
    for o in objs:
        if o.type == 'MESH' and o.name.startswith('Hero'):
            lit.objects.link(o)
    bpy.data.objects['SCREEN_LIGHT'].light_linking.receiver_collection = lit
    foc = W.empty('FOCUS', (0, 0, 1.0))
    c = foc.constraints.new('COPY_LOCATION'); c.target = mroot; c.use_offset = True
    # the clips carry only the Laptop / Lid empties: dress them with laptop.glb (same node names, lid on its hinge)
    clip_lap = next(o for o in objs if o.name.split('.')[0] == 'Laptop')
    clip_lid = next(o for o in objs if o.name.split('.')[0] == 'Lid')
    lap = import_raw('laptop')
    root = next(o for o in lap if o.parent is None)
    raw_lid = next(o for o in lap if o.name.split('.')[0] == 'Lid')
    ct = root.constraints.new('COPY_TRANSFORMS'); ct.target = clip_lap
    cr = raw_lid.constraints.new('COPY_ROTATION'); cr.target = clip_lid
    cr.owner_space = cr.target_space = 'LOCAL'
    laptop_screen = None
    for o in lap:
        if o.type != 'MESH':
            continue
        if o.data.color_attributes:
            o.data.color_attributes[0].name = 'Col'
        mn = o.data.materials[0].name.split('.')[0] if o.data.materials else ''
        if o.name.startswith('SCREEN'):
            W.assign(o, shot_screen)
            laptop_screen = o
        else:
            W.assign(o, {'M_Metal': W.M('metal'), 'M_Glaze': W.M('glaze')}.get(mn, W.vc_mat('M_Keys', rough=.6, bump=0)))
    return foc, laptop_screen


# ----------------------------------------------------------------------------- moon
def moon(cam_loc, through, dist=70, radius=.85):
    d = (Vector(through) - Vector(cam_loc)).normalized()
    centre = Vector(cam_loc) + d * dist
    ob = K.ico('MOON_DISC', radius, loc=tuple(centre), sub=4, tag='stone')
    m = bpy.data.materials.new('F_MoonBody'); m.use_nodes = True
    n, l = m.node_tree.nodes, m.node_tree.links
    n.remove(n['Principled BSDF'])
    tc = n.new('ShaderNodeTexCoord')
    nz = n.new('ShaderNodeTexNoise'); nz.inputs['Scale'].default_value = 2.2; nz.inputs['Detail'].default_value = 6
    l.new(tc.outputs['Object'], nz.inputs['Vector'])
    mar = n.new('ShaderNodeMapRange'); mar.inputs['From Min'].default_value = .45; mar.inputs['From Max'].default_value = .62
    l.new(nz.outputs['Fac'], mar.inputs['Value'])
    col = n.new('ShaderNodeMix'); col.data_type = 'RGBA'
    col.inputs['A'].default_value = (*W.lin('#fbf4e4'), 1); col.inputs['B'].default_value = (*W.lin('#b9c3d8'), 1)
    l.new(mar.outputs['Result'], col.inputs['Factor'])
    lw = n.new('ShaderNodeLayerWeight'); lw.inputs['Blend'].default_value = .35       # limb darkening, cooler rim
    rim = n.new('ShaderNodeMix'); rim.data_type = 'RGBA'
    l.new(col.outputs['Result'], rim.inputs['A']); rim.inputs['B'].default_value = (*W.lin('#8e9cc0'), 1)
    l.new(lw.outputs['Facing'], rim.inputs['Factor'])
    em = n.new('ShaderNodeEmission'); l.new(rim.outputs['Result'], em.inputs['Color'])
    l.new(em.outputs[0], n['Material Output'].inputs['Surface'])
    for f, v in ((0, .9), (A10 + P10 - 1, .9), (A11 + 40, 2.2)):                       # quiet in P09–P10
        em.inputs['Strength'].default_value = v
        em.inputs['Strength'].keyframe_insert('default_value', frame=f)
    ob.data.materials.clear(); ob.data.materials.append(m)
    ob.visible_shadow = False
    # halo: a camera-facing disc with a radial, warm-to-cool falloff
    bpy.ops.mesh.primitive_circle_add(vertices=64, radius=radius * 5, fill_type='NGON', location=tuple(centre + d * 1.5))
    h = bpy.context.object
    h.name = 'MOON_GLOW'
    h.rotation_euler = (-d).to_track_quat('Z', 'Y').to_euler()
    hm = bpy.data.materials.new('F_MoonGlow'); hm.use_nodes = True
    n, l = hm.node_tree.nodes, hm.node_tree.links
    n.remove(n['Principled BSDF'])
    tc = n.new('ShaderNodeTexCoord')
    ln = n.new('ShaderNodeVectorMath'); ln.operation = 'LENGTH'; l.new(tc.outputs['Object'], ln.inputs[0])
    fall = n.new('ShaderNodeMapRange'); fall.inputs['From Min'].default_value = radius * .9
    fall.inputs['From Max'].default_value = radius * 5; fall.inputs['To Min'].default_value = 1; fall.inputs['To Max'].default_value = 0
    l.new(ln.outputs['Value'], fall.inputs['Value'])
    pw = n.new('ShaderNodeMath'); pw.operation = 'POWER'; pw.inputs[1].default_value = 2.6
    l.new(fall.outputs['Result'], pw.inputs[0])
    gc = n.new('ShaderNodeMix'); gc.data_type = 'RGBA'
    gc.inputs['A'].default_value = (*W.lin('#6f7fb8'), 1); gc.inputs['B'].default_value = (*W.lin('#f3e2c4'), 1)
    l.new(pw.outputs[0], gc.inputs['Factor'])
    em = n.new('ShaderNodeEmission'); l.new(gc.outputs['Result'], em.inputs['Color'])
    for f, v in ((0, .35), (A10 + P10 - 1, .35), (A11 + 40, 1.0)):
        em.inputs['Strength'].default_value = v
        em.inputs['Strength'].keyframe_insert('default_value', frame=f)
    tr = n.new('ShaderNodeBsdfTransparent')
    mx = n.new('ShaderNodeMixShader')
    l.new(pw.outputs[0], mx.inputs[0]); l.new(tr.outputs[0], mx.inputs[1]); l.new(em.outputs[0], mx.inputs[2])
    l.new(mx.outputs[0], n['Material Output'].inputs['Surface'])
    h.data.materials.append(hm)
    h.visible_shadow = False


# ----------------------------------------------------------------------------- camera
def camera_rig(focus, screen):
    sc = bpy.context.scene
    ws, cl = manifest('workspace'), manifest('closing')
    cam = W.camera('SHOT3', (0, -10, 5), (0, 0, 1), 50)
    cam.data.clip_start = .004
    aim = W.empty('SHOT3_aim', (0, 0, 1))
    con = cam.constraints.new('TRACK_TO'); con.target = aim
    con.track_axis, con.up_axis = 'TRACK_NEGATIVE_Z', 'UP_Y'

    def key(f, loc, at, lens, mob=None, shift=0.0):
        loc, at = Vector(loc), Vector(at)
        if MOBILE:
            loc, at, lens = mob if mob else (at + (loc - at) * 1.15 + Vector((0, 0, .5)), at + Vector((0, 0, .35)), lens)
            shift = 0.0
        cam.location, aim.location, cam.data.lens, cam.data.shift_x = loc, at, lens, shift
        cam.keyframe_insert('location', frame=f)
        aim.keyframe_insert('location', frame=f)
        cam.data.keyframe_insert('lens', frame=f)
        cam.data.keyframe_insert('shift_x', frame=f)

    sc.frame_set(0)
    bpy.context.view_layer.update()
    mw = screen.matrix_world
    vs = [mw @ v.co for v in screen.data.vertices]
    c = sum(vs, Vector()) / len(vs)
    nrm = (mw.to_3x3() @ screen.data.polygons[0].normal).normalized()
    if nrm.y > 0:                                    # the screen faces the user (−Y side of the desk)
        nrm = -nrm
    wdt = max((vs[i] - vs[j]).length for i in range(4) for j in range(4)) * .82
    hfov = 2 * math.atan(18 / 50)
    full = (wdt * .5) / math.tan(hfov / 2) * .7      # the photo at bleed (cover)
    gen = b(ws['cameras']['desktop16x9']['position'])
    gen_t = b(ws['cameras']['desktop16x9']['target'])
    desk = b(ws['anchors']['DESK_center'])
    gdir = (b(ws['cameras']['mobile9x16']['position']) - b(ws['cameras']['mobile9x16']['target'])).normalized()
    gen_m = (desk + Vector((0, 0, .5)) + gdir * 4.8, desk + Vector((0, 0, .55)), 45)
    up = Vector((0, 0, 1))
    side = nrm.cross(up).normalized()
    # P09: photo at bleed → dolly-out to an over-the-shoulder at 50 mm (hands, screen frame, mug) → arc to the 3/4
    key(0, c + nrm * full, c, 50, (c + nrm * full * 1.0, c, 50))
    key(10, c + nrm * full * 1.03, c, 50, (c + nrm * full * 1.03, c, 50))
    # rise in front of the screen above her head, then back over it (never through her)
    key(18, c + nrm * .16 + up * .75, c, 50, (c + nrm * .16 + up * .8, c, 50))
    key(30, c + nrm * 1.0 + up * 2.3 - side * 1.25, c + up * .02 + side * .12, 50, (c + nrm * 1.35 + up * 1.3 + side * .3, c, 50))
    ots = c + nrm * 1.9 + up * 1.1 + side * .7      # high over her right shoulder: hands, screen frame, desk
    key(44, ots, c + up * .05, 50, (c + nrm * 2.5 + up * 1.5 + side * .5, c + up * .1, 50))
    key(P09 - 1, gen, gen_t, 45, gen_m)
    key(A11 - 1, gen, gen_t, 45, gen_m)                                         # P10: fixed general
    # P11: lateral travel right at constant distance from Mara, then on across the void to the closing island
    p12_t = b(cl['anchors']['MARA_under_arch']) + O + Vector((0, 0, 1.05))      # Mara's chest
    p12_c = b(cl['cameras']['desktop16x9']['position']) + O
    p12_c = p12_t + (p12_c - p12_t).normalized() * P12_DIST                     # 40 mm: Mara ~32 % of the height
    p12_m = (p12_t + (b(cl['cameras']['mobile9x16']['position']) + O - p12_t).normalized() * P12_DIST_M,
             p12_t + Vector((0, 0, 1.3)), 40)   # Mara ~25 %, arch + lantern in the lower half, sky above for text   # arch + Mara in the lower half, sky above for the text
    for f in (A11 + 30, A11 + 64, A11 + 105):
        sc.frame_set(f)
        bpy.context.view_layer.update()
        m = focus.matrix_world.translation.copy()
        k = (f - A11) / P11
        loc = m + Vector((1.5, -7.6, 2.4)) + HEAD * (1.5 * k)
        key(f, loc, m + Vector((.6, 0, .2)), 45, (m + Vector((.8, -5.4, 2.3)), m + Vector((.2, 0, .9)), 40))
    # the crossing, seen from the front-left side of her line: the plank, the gap and both islands; then the
    # camera glides to the P12 framing as she walks in through the arch
    perp = Vector((-HEAD.y, HEAD.x, 0))
    if perp.y > 0:
        perp = -perp
    pm = (PLANK[0] + PLANK[1]) / 2
    key(A11 + 135, pm + perp * 8.5 + Vector((0, 0, 2.4)), PLANK[0] + Vector((0, 0, .9)), 40,
        (pm + perp * 7.5 + Vector((0, 0, 3.0)), PLANK[0] + Vector((0, 0, 1.4)), 40))
    key(A11 + 215, pm + perp * 8.5 + HEAD * 2.2 + Vector((0, 0, 2.4)), PLANK[1] + HEAD * .8 + Vector((0, 0, .9)), 40,
        (pm + perp * 7.5 + HEAD * 2.2 + Vector((0, 0, 3.0)), PLANK[1] + HEAD * .8 + Vector((0, 0, 1.4)), 40))
    key(A12 - 1, p12_c + Vector((0, 0, .1)) + (p12_c - p12_t) * .04, p12_t, 40, p12_m, P12_SHIFT)
    # P12: settles with a 4 % dolly-in, then rests
    key(A12 + 40, p12_c, p12_t, 40, (p12_t + (p12_m[0] - p12_t) * .96, p12_m[1], 40), P12_SHIFT)
    key(N_FRAMES, p12_c, p12_t, 40, (p12_t + (p12_m[0] - p12_t) * .96, p12_m[1], 40), P12_SHIFT)
    cam.data.dof.use_dof = True
    cam.data.dof.aperture_fstop = 4.0
    for f in range(0, N_FRAMES + 1, 6):
        sc.frame_set(f)
        bpy.context.view_layer.update()
        d = (focus.matrix_world.translation - cam.matrix_world.translation).length
        if f <= 20:
            d = (c - cam.matrix_world.translation).length
        cam.data.dof.focus_distance = d
        cam.data.dof.keyframe_insert('focus_distance', frame=f)
    cam.data.sensor_width = 36
    cam.data.sensor_fit = 'HORIZONTAL'
    sc.camera = cam
    # the moon in the closing arch, as seen from the P12 camera: a lit sphere with maria, limb darkening and a halo
    moon(p12_m[0] if MOBILE else p12_c, b(cl['anchors']['ARCH_center']) + O + Vector((0, 0, .35)))
    return cam


# ----------------------------------------------------------------------------- main
def main():
    res = tuple(int(x) for x in arg('--res', '720x1280' if MOBILE else '1440x810').split('x'))
    samples = int(arg('--samples', '12'))
    t0 = time.time()
    build()
    foc, screen = mara()
    camera_rig(foc, screen)
    sc = bpy.context.scene
    S.settings(res, samples)
    sc.view_settings.exposure = .12        # night mood, but the desk and her face must read
    sc.render.use_motion_blur = False
    sc.frame_start, sc.frame_end = 0, N_FRAMES
    sc.render.fps = FPS
    tag0 = f'{res[0]}' + ('m' if MOBILE else '')
    print(f'[shot3] built in {time.time() - t0:.0f}s, frames 0–{N_FRAMES}', flush=True)
    if arg('--stills'):
        for f in [int(x) for x in arg('--stills').split(',')]:
            sc.frame_set(f)
            sc.render.filepath = str(OUT / f'still-{tag0}-{f:04d}.png')
            t = time.time()
            bpy.ops.render.render(write_still=True)
            print(f'[still] {f} {time.time() - t:.1f}s', flush=True)
        return
    a, bb = [int(x) for x in arg('--frames', f'0-{N_FRAMES}').split('-')]
    step = int(arg('--step', '1'))
    sub = OUT / arg('--tag', tag0)
    sub.mkdir(exist_ok=True)
    for f in range(a, bb + 1, step):
        path = sub / f'{f // step:04d}.png'
        if path.exists() and '--force' not in ARGS:
            continue
        sc.frame_set(f)
        sc.render.filepath = str(path)
        t = time.time()
        bpy.ops.render.render(write_still=True)
        print(f'[frame] {f} {time.time() - t:.1f}s', flush=True)


if __name__ == '__main__':
    main()
