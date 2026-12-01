"""Shot 2 · P05 «La liana» + P06 «La foto» + P07 «Del arco a los bloques» (DIRECCION §3.3), one Blender take on the
Tesela island in the film look of shot 1, plus the tile sequence of P07 as a second, orthographic scene.

    /opt/bpy5/bin/python production/blender/film/shot2.py -- --stills 0,75,149,250,343,379 [--res 1440x810] [--samples 12]
    /opt/bpy5/bin/python production/blender/film/shot2.py -- --frames 0-379 [--step 1] [--tag 1440]   # resumable
    /opt/bpy5/bin/python production/blender/film/shot2.py -- --tiles --frames 0-59 [--tag tiles1440]    # P07 tiles
    add --mobile for the 9:16 camera (720×1280).

Inputs: $ARTE_SCRATCH/raw-diorama-tesela.glb and raw-liana.glb (written by build_tesela.py / build_props.py), the
Mara agent's clips production/anim/p05-liana.glb and p06-foto.glb (diorama world space, imported at 24 fps so they
keep their natural timing), and the comparator's photo assets/tesela-compare/mara-foto/original.webp (shown on the
camera's screen and split into tiles, so P07 ends on exactly the comparator's image).
Timeline (24 fps): P05 0–149 (clip 150 f), P06 150–343 (clip 194 f), P07 push 344–379; P07 tiles 0–59 (--tiles).
"""
import math
import random
import sys
import time
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
sys.path.insert(0, str(HERE.parent / 'aventura'))
import bpy  # noqa: E402
import bmesh  # noqa: E402
from mathutils import Vector  # noqa: E402
import numpy as np  # noqa: E402
import shot1 as S  # noqa: E402  (film materials, Mara look, clip import, settings)
import posters as P  # noqa: E402
import world as W  # noqa: E402
from world import K  # noqa: E402

ARGS = S.ARGS
arg = S.arg
MOBILE = S.MOBILE
FPS = 24
P05, P06, PUSH = 150, 194, 36
A06 = P05                    # P06 starts
A07 = P05 + P06              # the push into the camera screen starts (344)
N_FRAMES = A07 + PUSH - 1    # 379
TILES = 60                   # P07 after the push: still, split, settle
OUT = W.SCRATCH / 'shot2'
OUT.mkdir(parents=True, exist_ok=True)
ANIM = W.ROOT / 'production/anim'
PHOTO = W.ROOT / 'assets/tesela-compare/mara-foto/original.webp'


def b(v3):
    """three.js (dioramas.json) → Blender."""
    return Vector((v3[0], -v3[2], v3[1]))


def manifest():
    import json
    return json.loads((W.OUT_MODELS / 'dioramas.json').read_text())['tesela']


# ----------------------------------------------------------------------------- scene
def film_glaze():
    m = bpy.data.materials.new('F_Glaze')
    m.use_nodes = True
    n, l = m.node_tree.nodes, m.node_tree.links
    bb = n['Principled BSDF']
    vc = n.new('ShaderNodeVertexColor'); vc.layer_name = 'Col'
    l.new(vc.outputs['Color'], bb.inputs['Base Color'])
    bb.inputs['Roughness'].default_value = .28
    bb.inputs['Coat Weight'].default_value = .9
    bb.inputs['Coat Roughness'].default_value = .08
    W._out(m, bb.outputs[0])
    return m


def film_water():
    m = bpy.data.materials.new('F_Water')
    m.use_nodes = True
    bb = m.node_tree.nodes['Principled BSDF']
    bb.inputs['Base Color'].default_value = (*W.lin('#082a32'), 1)
    bb.inputs['Roughness'].default_value = .12
    bb.inputs['Specular IOR Level'].default_value = .35   # no blown-out sky at grazing angles
    W._out(m, bb.outputs[0])
    return m


def photo_mat(name='F_Photo', strength=1.0):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    n, l = m.node_tree.nodes, m.node_tree.links
    n.remove(n['Principled BSDF'])
    tex = n.new('ShaderNodeTexImage')
    tex.image = bpy.data.images.load(str(PHOTO))
    em = n.new('ShaderNodeEmission'); em.inputs['Strength'].default_value = strength
    l.new(tex.outputs['Color'], em.inputs['Color'])
    l.new(em.outputs[0], n['Material Output'].inputs['Surface'])
    return m


def import_raw(name):
    before = set(bpy.data.objects)
    bpy.ops.import_scene.gltf(filepath=str(W.SCRATCH / f'raw-{name}.glb'))
    return [o for o in bpy.data.objects if o not in before]


def build():
    W.reset()
    sc = bpy.context.scene
    sc.render.fps = FPS
    stone, fol, wood, glaze, water = S.film_stone(), S.film_foliage(), None, film_glaze(), film_water()
    wood = S.film_stone('F_Wood')
    for o in import_raw('diorama-tesela'):
        if o.type != 'MESH':
            continue
        if o.data.color_attributes:
            o.data.color_attributes[0].name = 'Col'
        mn = o.data.materials[0].name.split('.')[0] if o.data.materials else ''
        mat = {'M_Stone': stone, 'M_Foliage': fol, 'M_Wood': wood, 'M_Glaze': glaze, 'M_WaterBaked': water}.get(mn, stone)
        W.assign(o, mat)
    m = manifest()
    anchor = b(m['anchors']['LIANA_anchor'])
    for o in import_raw('liana'):
        if o.parent is None:
            o.location += anchor          # ANCHOR_top is the liana's origin
        if o.type == 'MESH':
            o.data.color_attributes[0].name = 'Col'
            W.assign(o, fol if o.name.startswith(('LEAVES', 'LEAF')) else wood)
            if o.name.startswith('LEAF') and not o.name.startswith('LEAVES'):
                o.hide_render = True
    far = P.distant_islands([(26, 40, -5, 1.6), (40, 70, 9, 2.6)], seed=5, palms=False)
    fm = S.far_material()
    for o in far:
        W.assign(o, fm)
    lighting()


def lighting():
    """P05/P06 colour script (DIRECCION §5.2): low sun #ffc58a from the left, lilac fill #c9a8ff, peach rim
    #ffb08a; sky #2a2547 → #e59c78 with the #a8789a horizon. Five minutes later in P06: sun lower and warmer."""
    key = W.sun('KEY', (-.8, -.3, .38), '#ffc58a', 3.4, angle=1.6)
    W.area('FILL', (9, -7, 4), (0, 0, 1.2), 12, '#c9a8ff', 650)
    W.area('RIM', (3, 9, 4), (0, .8, 1.4), 7, '#ffb08a', 2200)
    lit = W.area('MARA_LIGHT', (1.0, -5.0, 2.6), (-1.0, -2.0, 1.2), 1.4, '#ffcf98', 26)
    lit.data.spread = math.radians(45)
    for f, col, e, d in ((0, '#ffc58a', 3.4, (-.8, -.3, .38)), (N_FRAMES, '#ffb27a', 3.0, (-.85, -.3, .3))):
        key.data.color, key.data.energy = W.srgb(col), e
        key.data.keyframe_insert('color', frame=f)
        key.data.keyframe_insert('energy', frame=f)
    w = S.film_world()
    w.animation_data_clear()
    if w.node_tree.animation_data:
        w.node_tree.animation_data_clear()
    nt = w.node_tree
    ramp = nt.nodes['SKY']
    for el, c in zip(sorted(ramp.color_ramp.elements, key=lambda x: x.position),
                     ('#9a6a64', '#e59c78', '#ffd8ae', '#e3a38f', '#a8789a', '#2a2547')):
        el.color = (*W.lin(c), 1)
    nt.nodes['GLOW'].inputs['B'].default_value = (*W.lin('#ffd2a6'), 1)
    W.set_fog('#b98597', 18, .03, .7)
    for o in bpy.data.objects:          # big soft lights must not show up as white patches in the pond
        if o.type == 'LIGHT' and o.data.type == 'AREA':
            o.visible_glossy = False
    g = bpy.data.node_groups['DepthFog']
    if g.animation_data:
        g.animation_data_clear()


# ----------------------------------------------------------------------------- Mara (P05 then P06 on one rig)
def mara():
    sc = bpy.context.scene
    r1, o1 = S._import_clip(ANIM / 'p05-liana.glb', [(0, 0, P05, False)])
    before = set(bpy.data.objects)
    bpy.ops.import_scene.gltf(filepath=str(ANIM / 'p06-foto.glb'))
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
        st = tr.strips.new(f'{act.name}.p06', A06, act)
        if slot is not None:
            st.action_slot = slot
        st.action_frame_start, st.action_frame_end = 0, P06
        st.frame_start, st.frame_end = A06, A06 + P06
        st.blend_in = 2
        st.extrapolation = 'HOLD'
    mat = S.film_mara()
    for o in o1:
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
        elif o.name.startswith('SCREEN'):
            W.assign(o, photo_mat('F_LCD', 1.0))
        elif o.data.materials:
            mn = o.data.materials[0].name.split('.')[0]
            W.assign(o, {'M_Metal': W.M('metal'), 'M_Cloth': W.M('cloth')}.get(mn, W.flat_mat('M_Lens', '#0c1418', rough=.05, coat=1.0)))
    lit = bpy.data.collections.new('MaraLit')
    sc.collection.children.link(lit)
    for o in o1:
        if o.type == 'MESH' and o.name.startswith('Hero'):
            lit.objects.link(o)
    bpy.data.objects['MARA_LIGHT'].light_linking.receiver_collection = lit
    foc = W.empty('FOCUS', (0, 0, 1.0))
    c = foc.constraints.new('COPY_LOCATION'); c.target = r1; c.use_offset = True
    screen = next(o for o in o1 if o.name.startswith('SCREEN'))
    return foc, screen


# ----------------------------------------------------------------------------- camera
def screen_frame(screen, f):
    sc = bpy.context.scene
    sc.frame_set(f)
    bpy.context.view_layer.update()
    mw = screen.matrix_world
    vs = [mw @ v.co for v in screen.data.vertices]
    c = sum(vs, Vector()) / len(vs)
    nrm = (mw.to_3x3() @ screen.data.polygons[0].normal).normalized()
    width = max((vs[i] - vs[j]).length for i in range(4) for j in range(4))
    return c, nrm, width


def camera_rig(focus, screen):
    sc = bpy.context.scene
    m = manifest()
    anchor = b(m['anchors']['LIANA_anchor'])
    tgt_photo = b(m['anchors']['PHOTO_target'])
    cam = W.camera('SHOT2', (0, -10, 5), (0, 0, 1), 28)
    cam.data.clip_start = .004
    aim = W.empty('SHOT2_aim', (0, 0, 1))
    con = cam.constraints.new('TRACK_TO'); con.target = aim
    con.track_axis, con.up_axis = 'TRACK_NEGATIVE_Z', 'UP_Y'

    def key(f, loc, at, lens):
        loc, at = Vector(loc), Vector(at)
        if MOBILE and f < A06:      # P05 vertical: close on Mara and the rope (the rope is the frame's axis)
            loc = at + (loc - at) * .5 + Vector((0, 0, .3))
        elif MOBILE and f < A07:    # P06: a little higher and further, Mara in the lower third, arch above
            loc = at + (loc - at) * 1.12 + Vector((0, 0, .4))
        # the push (>= A07) is identical to desktop: horizontal sensor fit, so the screen fills the width
        cam.location, aim.location, cam.data.lens = loc, at, lens
        cam.keyframe_insert('location', frame=f)
        aim.keyframe_insert('location', frame=f)
        cam.data.keyframe_insert('lens', frame=f)

    def mara_at(f):
        sc.frame_set(f)
        bpy.context.view_layer.update()
        return focus.matrix_world.translation.copy()

    # P05: look up at the anchor island and the rope, then tilt down with her while descending (pedestal): the
    # Tesela island rises into the lower 45 % (28 mm)
    key(0, (2.6, -9.6, 6.4), anchor + Vector((.3, .1, -.6)), 28)
    key(40, (2.8, -10.2, 5.6), (mara_at(40) + anchor) / 2, 28)
    key(95, (3.6, -11.6, 4.2), mara_at(95) + Vector((.4, .4, .2)), 28)
    key(P05 - 1, (4.4, -12.6, 3.3), (-1.4, -.6, 1.0), 28)
    # P06: crane down and 50° arc to the right, ending over her right shoulder at 35 mm on the camera prop
    mp = b(m['anchors']['MARA_photo'])
    fwd = (tgt_photo - mp); fwd.z = 0; fwd.normalize()
    right = Vector((fwd.y, -fwd.x, 0))
    ots = mp + Vector((0, 0, 2.05)) - fwd * 2.3 + right * 1.0    # medium over-the-shoulder, ~2.3 m (§5.5)
    # the review pose (p06-foto, clip frames 223–241): the prop's LCD tilts up toward an over-the-right-shoulder
    # viewer, so the push runs straight down the screen's normal and never crosses her body
    c, nrm, wdt = screen_frame(screen, A07 - 1)
    if nrm.z < 0:
        nrm = -nrm
    side = (nrm.cross(Vector((0, 0, 1)))).normalized()
    if side.dot(right) < 0:
        side = -side
    view = (nrm + side * .22 + Vector((0, 0, .22))).normalized()      # right and higher: shoulder and face off the prop
    ots2 = c + view * 1.7                                             # medium: behind and above her right shoulder
    key(A06 + 60, (3.2, -10.4, 2.6), mara_at(A06 + 60) + Vector((0, 0, .4)), 30)
    key(A06 + 120, mp + Vector((0, 0, 1.9)) - fwd * 2.6 + right * 1.6, mp + Vector((0, 0, 1.3)) + fwd * 1.5, 33)
    key(A06 + 165, ots, mp + Vector((0, 0, 1.2)) + fwd * .9, 38)
    key(A07 - 1, ots2, c, 35)
    # P07 push: along the line of sight onto the LCD until the photo fills the frame (3:2 cover); Mara stays (out of
    # frame by the end: the screen fills it)
    hfov = 2 * math.atan(18 / 35)
    dist = (wdt * .55) / math.tan(hfov / 2) * .62
    key(A07 + 18, c + view * .6, c, 35)
    key(N_FRAMES, c + nrm * dist, c, 35)
    cam.data.dof.use_dof = True
    cam.data.dof.aperture_fstop = 4.0
    for f in range(0, N_FRAMES + 1, 6):
        sc.frame_set(f)
        bpy.context.view_layer.update()
        cam.data.dof.focus_distance = (focus.matrix_world.translation - cam.matrix_world.translation).length
        if f >= A07 - 6:
            cam.data.dof.focus_distance = (c - cam.matrix_world.translation).length
        cam.data.dof.keyframe_insert('focus_distance', frame=f)
    cam.data.sensor_width = 36
    cam.data.sensor_fit = 'HORIZONTAL'
    sc.camera = cam
    return cam


# ----------------------------------------------------------------------------- P07 tiles (second scene)
def quadtree(img, x0, y0, w, h, out, depth=0, thr=.0045, min_px=24):
    blk = img[y0:y0 + h, x0:x0 + w]
    if (w > min_px and blk.var(axis=(0, 1)).mean() > thr) or w > 240:
        hw, hh = w // 2, h // 2
        for dx, dy, ww, hhh in ((0, 0, hw, hh), (hw, 0, w - hw, hh), (0, hh, hw, h - hh), (hw, hh, w - hw, h - hh)):
            quadtree(img, x0 + dx, y0 + dy, ww, hhh, out, depth + 1, thr, min_px)
    else:
        out.append((x0, y0, w, h))


def border_tiles(w, ph, fh, rnd, cell=.25):
    """9:16 only: glazed peach→lilac tiles without image above and below the photo band (DIRECCION P07 móvil);
    they lift and settle with the photo tiles."""
    m = W.vc_mat('M_GlazeBorder', rough=.3, bump=0, coat=.5, coat_rough=.2)
    # fade in from the dark camera body that frames the push's last frame (no cut at the P07 join)
    nt = m.node_tree
    out = next(nd for nd in nt.nodes if nd.type == 'OUTPUT_MATERIAL' and nd.target == 'CYCLES')
    lit = out.inputs['Surface'].links[0].from_socket
    body = nt.nodes.new('ShaderNodeEmission')
    body.inputs['Color'].default_value = (*W.lin('#2b1d17'), 1)
    mx = nt.nodes.new('ShaderNodeMixShader')
    nt.links.new(body.outputs[0], mx.inputs[1]); nt.links.new(lit, mx.inputs[2])
    nt.links.new(mx.outputs[0], out.inputs['Surface'])
    for f, v in ((0, 0.0), (10, 1.0)):
        mx.inputs[0].default_value = v
        mx.inputs[0].keyframe_insert('default_value', frame=f)
    # joints: a backing plane fading from the body's dark to the lilac of the glaze joints
    for side in (1, -1):
        pl = W.link(bpy.data.objects.new(f'border_back{side}', bpy.data.meshes.new(f'border_back{side}')))
        y0, y1 = side * ph / 2, side * (fh / 2 + cell)
        pl.data.from_pydata([(-w / 2, y0, -.05), (w / 2, y0, -.05), (w / 2, y1, -.05), (-w / 2, y1, -.05)], [], [(0, 1, 2, 3)])
        bm_ = bpy.data.materials.get('F_BorderBack')
        if bm_ is None:
            bm_ = bpy.data.materials.new('F_BorderBack'); bm_.use_nodes = True
            nn = bm_.node_tree.nodes
            nn.remove(nn['Principled BSDF'])
            e = nn.new('ShaderNodeEmission')
            bm_.node_tree.links.new(e.outputs[0], nn['Material Output'].inputs['Surface'])
            for f, c in ((0, '#2b1d17'), (10, '#6d5a72')):
                e.inputs['Color'].default_value = (*W.lin(c), 1)
                e.inputs['Color'].keyframe_insert('default_value', frame=f)
        pl.data.materials.append(bm_)
    k = 0
    for side in (1, -1):
        y = ph / 2
        while y < fh / 2 + cell:
            x = -w / 2
            while x < w / 2:
                cx, cy = x + cell / 2, side * (y + cell / 2)
                bx = K.box(f'border{k}', (cell * .97, cell * .97, .04), loc=(cx, cy, -.02), tag='stone',
                           bevel=cell * .03, segs=2, res=0)
                col = W.glaze_color(Vector((cx, 0, cy)), Vector((0, 1, 0)), cell=cell, lo=-w / 2, hi=w / 2, axis=0,
                                    seed=k % 7, grout=0)
                W.solid(bx, '#%02x%02x%02x' % tuple(int(min(1, c) * 255) for c in col), .04, k)
                bx.data.materials.clear()
                bx.data.materials.append(m)
                lift = .02 + .06 * rnd.random()
                start = 12 + int(14 * rnd.random())
                for f, z in ((0, 0), (start, 0), (start + 10, lift), (46, lift * .9), (56, 0)):
                    bx.location.z = z - .0
                    bx.keyframe_insert('location', index=2, frame=f)
                k += 1
                x += cell
            y += cell


def build_tiles():
    """The photo as glazed ceramic tiles: adaptive blocks (big where calm, small in detail — an illustration of
    Tesela's partition), lift 2–12 cm and turn ≤ 15° while the sunset light sweeps the bevels, then settle; at rest
    the tops are pure emission of the photo with planar UVs, so the first/last frames equal the photo exactly."""
    W.reset()
    sc = bpy.context.scene
    sc.render.fps = FPS
    sc.view_settings.view_transform = 'Standard'
    sc.view_settings.look = 'None'
    sc.view_settings.exposure = 0
    im = bpy.data.images.load(str(PHOTO))
    iw, ih = im.size
    px = np.array(im.pixels[:]).reshape(ih, iw, 4)[::-1, :, :3]     # top row first
    tiles = []
    for gy in range(0, ih, 250):
        for gx in range(0, iw, 250):
            quadtree(px, gx, gy, min(250, iw - gx), min(250, ih - gy), tiles)
    Wd = 3.0
    sx = Wd / iw
    m = bpy.data.materials.new('F_Tile')
    m.use_nodes = True
    n, l = m.node_tree.nodes, m.node_tree.links
    bb = n['Principled BSDF']
    tc = n.new('ShaderNodeTexCoord')
    mp = n.new('ShaderNodeMapping')
    mp.inputs['Scale'].default_value = (1 / Wd, 1 / (ih * sx), 1)
    mp.inputs['Location'].default_value = (.5, .5, 0)
    tex = n.new('ShaderNodeTexImage'); tex.image = im; tex.extension = 'EXTEND'
    attr = n.new('ShaderNodeAttribute'); attr.attribute_type = 'OBJECT'; attr.attribute_name = 'rest_uv'
    l.new(attr.outputs['Vector'], mp.inputs['Vector'])
    l.new(mp.outputs['Vector'], tex.inputs['Vector'])
    l.new(tex.outputs['Color'], bb.inputs['Base Color'])
    bb.inputs['Roughness'].default_value = .22
    bb.inputs['Coat Weight'].default_value = .25
    bb.inputs['Coat Roughness'].default_value = .25
    em = n.new('ShaderNodeEmission'); l.new(tex.outputs['Color'], em.inputs['Color'])
    mix = n.new('ShaderNodeMixShader'); mix.name = 'LIT'
    l.new(em.outputs[0], mix.inputs[1]); l.new(bb.outputs[0], mix.inputs[2])
    l.new(mix.outputs[0], n['Material Output'].inputs['Surface'])
    # the blend between pure photo (0) and lit ceramic (1) is animated on the node
    fac = mix.inputs[0]
    for f, v in ((0, 0.0), (11, 0.0), (20, .4), (46, .4), (56, 0.0), (TILES - 1, 0.0)):
        fac.default_value = v
        fac.keyframe_insert('default_value', frame=f)
    rnd = random.Random(3)
    for k, (x0, y0, w, h) in enumerate(tiles):
        cx = (x0 + w / 2 - iw / 2) * sx
        cy = (ih / 2 - (y0 + h / 2)) * sx
        bm = bmesh.new()
        bmesh.ops.create_cube(bm, size=1.0)
        bmesh.ops.scale(bm, vec=Vector((w * sx, h * sx, .04)), verts=bm.verts)
        bmesh.ops.translate(bm, vec=Vector((0, 0, -.02)), verts=bm.verts)
        K.bevel_sharp(bm, min(w, h) * sx * .02, 2)   # thin glaze bevel, tinted by the tile, not a grout line
        me = bpy.data.meshes.new(f'tile{k}')
        bm.to_mesh(me); bm.free()
        ob = W.link(bpy.data.objects.new(f'tile{k}', me))
        ob.location = (cx, cy, 0)
        ob['rest_uv'] = (0, 0, 0)
        ob.data.materials.append(m)
        # the texture is projected from the REST position: object attribute = world coords at rest, per vertex via
        # a geometry-node-free trick: store the rest offset in the mesh (vertex positions are local, add centre)
        ob['rest_uv'] = (cx, cy, 0)
        big = (w * h) / (250 * 250)
        lift = .02 + .10 * rnd.random() * (1 - .6 * big)
        rot = math.radians(15) * (1 - .7 * big)
        start = 12 + int(14 * ((cx / Wd + .5) * .6 + rnd.random() * .4))
        for f, z, rx, ry, s_ in ((0, 0, 0, 0, 1), (start, 0, 0, 0, 1), (start + 10, lift, rnd.uniform(-rot, rot),
                                 rnd.uniform(-rot, rot), .985), (46, lift * .9, 0, 0, .99), (56, 0, 0, 0, 1),
                                (TILES - 1, 0, 0, 0, 1)):
            ob.location.z, ob.rotation_euler = z, (rx, ry, 0)
            ob.scale = (s_, s_, 1)
            ob.keyframe_insert('location', index=2, frame=f)
            ob.keyframe_insert('rotation_euler', frame=f)
            ob.keyframe_insert('scale', frame=f)
    # planar projection that follows each tile: Texture Coordinate 'Object' of the tile + its rest centre
    vec_add = n.new('ShaderNodeVectorMath'); vec_add.operation = 'ADD'
    l.new(tc.outputs['Object'], vec_add.inputs[0])
    l.new(attr.outputs['Vector'], vec_add.inputs[1])
    l.new(vec_add.outputs['Vector'], mp.inputs['Vector'])
    # backing photo under the tiles: the bevelled corners leave pin-holes at four-tile junctions; they show the photo
    back = W.link(bpy.data.objects.new('BACK', bpy.data.meshes.new('BACK')))
    hw_, hh_ = Wd / 2, ih * sx / 2
    back.data.from_pydata([(-hw_, -hh_, -.045), (hw_, -hh_, -.045), (hw_, hh_, -.045), (-hw_, hh_, -.045)], [], [(0, 1, 2, 3)])
    uvb = back.data.uv_layers.new(name='UVMap')
    for i, (u, v) in enumerate(((0, 0), (1, 0), (1, 1), (0, 1))):
        uvb.data[i].uv = (u, v)
    bm_ = bpy.data.materials.new('F_Back'); bm_.use_nodes = True
    nb = bm_.node_tree.nodes
    nb.remove(nb['Principled BSDF'])
    tb = nb.new('ShaderNodeTexImage'); tb.image = im
    eb = nb.new('ShaderNodeEmission')
    bm_.node_tree.links.new(tb.outputs['Color'], eb.inputs['Color'])
    bm_.node_tree.links.new(eb.outputs[0], nb['Material Output'].inputs['Surface'])
    back.data.materials.append(bm_)
    # light sweep across the bevels (sunset key from the left, lilac reflections)
    key = W.sun('KEY', (-.9, .2, .45), '#ffc58a', 3.0, angle=2)
    W.area('LILAC', (4, -3, 3), (0, 0, 0), 6, '#c9a8ff', 600)
    for f, d in ((12, (-.95, .3, .25)), (48, (-.3, -.2, .6))):
        key.location = Vector(d) * 10
        W.aim_at(key, (0, 0, 0))
        key.keyframe_insert('rotation_euler', frame=f)
    w = bpy.data.worlds.new('Paper'); w.use_nodes = True
    w.node_tree.nodes['Background'].inputs['Color'].default_value = (*W.lin('#8a7aa6'), 1)   # lilac sky in the glaze
    w.node_tree.nodes['Background'].inputs['Strength'].default_value = .4
    sc.world = w
    cam = W.camera('TILES', (0, 0, 8), (0, 0, 0), 50)
    cam.data.type = 'ORTHO'
    cam.data.ortho_scale = Wd                # horizontal fit: the photo fills the width (16:9 cover / 9:16 band)
    if MOBILE:
        border_tiles(Wd, ih * sx, Wd * 16 / 9, rnd)
    cam.data.sensor_fit = 'HORIZONTAL'
    cam.rotation_euler = (0, 0, 0)
    sc.camera = cam
    print(f'[tiles] {len(tiles)} tiles')


# ----------------------------------------------------------------------------- main
def main():
    res = tuple(int(x) for x in arg('--res', '720x1280' if MOBILE else '1440x810').split('x'))
    samples = int(arg('--samples', '12'))
    t0 = time.time()
    tiles = '--tiles' in ARGS
    if tiles:
        build_tiles()
        last = TILES - 1
    else:
        build()
        foc, screen = mara()
        camera_rig(foc, screen)
        last = N_FRAMES
    sc = bpy.context.scene
    view = (sc.view_settings.view_transform, sc.view_settings.look, sc.view_settings.exposure)
    S.settings(res, samples)
    if tiles:
        sc.view_settings.view_transform, sc.view_settings.look, sc.view_settings.exposure = view
        sc.cycles.use_denoising = False if samples >= 24 else True
    sc.frame_start, sc.frame_end = 0, last
    sc.render.fps = FPS
    tag0 = ('tiles' if tiles else '') + f'{res[0]}' + ('m' if MOBILE else '')
    print(f'[shot2] built in {time.time() - t0:.0f}s, frames 0–{last}', flush=True)
    if arg('--stills'):
        for f in [int(x) for x in arg('--stills').split(',')]:
            sc.frame_set(f)
            sc.render.use_motion_blur = False
            sc.render.motion_blur_shutter = .8
            sc.render.filepath = str(OUT / f'still-{tag0}-{f:04d}.png')
            t = time.time()
            bpy.ops.render.render(write_still=True)
            print(f'[still] {f} {time.time() - t:.1f}s', flush=True)
        return
    a, bb = [int(x) for x in arg('--frames', f'0-{last}').split('-')]
    step = int(arg('--step', '1'))
    sub = OUT / arg('--tag', tag0)
    sub.mkdir(exist_ok=True)
    for f in range(a, bb + 1, step):
        path = sub / f'{f // step:04d}.png'
        if path.exists() and '--force' not in ARGS:
            continue
        sc.frame_set(f)
        sc.render.use_motion_blur = False
        sc.render.motion_blur_shutter = .8
        sc.render.filepath = str(path)
        t = time.time()
        bpy.ops.render.render(write_still=True)
        print(f'[frame] {f} {time.time() - t:.1f}s', flush=True)


if __name__ == '__main__':
    main()
