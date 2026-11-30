"""Shared toolkit for the «Una aventura a través de mis proyectos» dioramas.

Blender 5 as a Python module (/opt/bpy5/bin/python). Everything here is reproducible from the repo:
  * game meshes: production/blender/game-models/*.glb (copied from plataformgame @9d73d6c)
  * modelling + vertex painting helpers: production/blender/maravey_kit/kit_core.py (vendored, same revision)

Conventions (binding for every diorama, see ART_DIRECTION.md):
  * 1 Blender unit = 1 metre. Mara is 1.70 m (hero.glb is 1.758 m tall -> MARA_SCALE).
  * Blender Z-up, the diorama "front" looks at -Y. glTF export uses +Y up, so front becomes +Z (three.js default).
  * Origin of every diorama = centre of its walkable top surface at floor height (y = 0 in three.js).
  * Colour lives in vertex colours (COLOR_0, linear). Materials only say how the surface reacts (stone, glaze...).
"""
import math
import os
import random
import subprocess
import sys
from pathlib import Path

import bpy
import bmesh
from mathutils import Matrix, Quaternion, Vector, noise

HERE = Path(__file__).resolve().parent
BLENDER_DIR = HERE.parent
ROOT = BLENDER_DIR.parents[1]
MODELS = BLENDER_DIR / 'game-models'
KIT = BLENDER_DIR / 'maravey_kit'
sys.path.insert(0, str(KIT))
import kit_core as K  # noqa: E402  (vendored Mara Vey kit)

OUT_MODELS = ROOT / 'assets/models'
OUT_POSTERS = ROOT / 'assets/posters'
SCRATCH = Path(os.environ.get('ARTE_SCRATCH', '/tmp/arte-renders'))
SCRATCH.mkdir(parents=True, exist_ok=True)

MARA_HEIGHT = 1.70
MARA_SCALE = MARA_HEIGHT / 1.758


def srgb(hexstr):
    h = hexstr.lstrip('#')
    return tuple(int(h[i:i + 2], 16) / 255 for i in (0, 2, 4))


def lin(hexstr):
    return K.to_lin(srgb(hexstr))


# Shared palette (sRGB hex). Scene palettes are documented in ART_DIRECTION.md.
PAL = {
    'night': '#101316', 'ink': '#15191c', 'paper': '#f1ede4', 'amber': '#e7a54f',
    'peach': '#ec9673', 'peach_lt': '#f6c3a6', 'lilac': '#a081ef', 'lilac_lt': '#cbb8f6',
    'jade': '#3fbf7f', 'teal': '#14927e', 'fog_jade': '#7fc6a6',
}


# ----------------------------------------------------------------------------- scene
def reset():
    MATS.clear()
    bpy.ops.wm.read_factory_settings(use_empty=True)
    sc = bpy.context.scene
    sc.render.engine = 'CYCLES'
    sc.cycles.device = 'CPU'
    sc.cycles.samples = 32
    sc.cycles.use_denoising = True
    sc.cycles.denoiser = 'OPENIMAGEDENOISE'
    sc.cycles.max_bounces = 6
    sc.cycles.diffuse_bounces = 3
    sc.cycles.glossy_bounces = 3
    sc.cycles.transmission_bounces = 2
    sc.cycles.volume_bounces = 0
    sc.cycles.caustics_reflective = False
    sc.cycles.caustics_refractive = False
    sc.render.film_transparent = False
    sc.view_settings.view_transform = 'AgX'
    sc.view_settings.look = 'AgX - Base Contrast'
    sc.render.image_settings.file_format = 'PNG'
    sc.render.image_settings.color_mode = 'RGB'
    sc.render.use_persistent_data = True
    sc.view_settings.exposure = -.15
    random.seed(7)
    return sc


def link(ob, coll=None):
    (coll or bpy.context.scene.collection).objects.link(ob)
    return ob


def empty(name, loc=(0, 0, 0), rot=(0, 0, 0), parent=None, size=.25, kind='PLAIN_AXES'):
    ob = bpy.data.objects.new(name, None)
    ob.empty_display_type = kind
    ob.empty_display_size = size
    ob.location = loc
    ob.rotation_euler = rot
    link(ob)
    if parent:
        ob.parent = parent
    return ob


# ----------------------------------------------------------------------------- fog + materials
def _fog_group():
    g = bpy.data.node_groups.get('DepthFog')
    if g:
        return g
    g = bpy.data.node_groups.new('DepthFog', 'ShaderNodeTree')
    g.interface.new_socket('Shader', in_out='INPUT', socket_type='NodeSocketShader')
    g.interface.new_socket('Shader', in_out='OUTPUT', socket_type='NodeSocketShader')
    n, l = g.nodes, g.links
    gi = n.new('NodeGroupInput')
    go = n.new('NodeGroupOutput')
    cam = n.new('ShaderNodeCameraData')
    sub = n.new('ShaderNodeMath'); sub.operation = 'SUBTRACT'; sub.name = 'start'
    mx = n.new('ShaderNodeMath'); mx.operation = 'MAXIMUM'; mx.inputs[1].default_value = 0
    mul = n.new('ShaderNodeMath'); mul.operation = 'MULTIPLY'; mul.name = 'density'
    ex = n.new('ShaderNodeMath'); ex.operation = 'EXPONENT'
    neg = n.new('ShaderNodeMath'); neg.operation = 'MULTIPLY'; neg.inputs[1].default_value = -1
    one = n.new('ShaderNodeMath'); one.operation = 'SUBTRACT'; one.inputs[0].default_value = 1
    cap = n.new('ShaderNodeMath'); cap.operation = 'MULTIPLY'; cap.name = 'max'
    em = n.new('ShaderNodeEmission'); em.name = 'color'
    lp = n.new('ShaderNodeLightPath')
    gate = n.new('ShaderNodeMath'); gate.operation = 'MULTIPLY'
    mix = n.new('ShaderNodeMixShader')
    l.new(cam.outputs['View Distance'], sub.inputs[0])
    l.new(sub.outputs[0], mx.inputs[0])
    l.new(mx.outputs[0], mul.inputs[0])
    l.new(mul.outputs[0], neg.inputs[0])
    l.new(neg.outputs[0], ex.inputs[0])
    l.new(ex.outputs[0], one.inputs[1])
    l.new(one.outputs[0], cap.inputs[0])
    l.new(cap.outputs[0], gate.inputs[0])
    l.new(lp.outputs['Is Camera Ray'], gate.inputs[1])
    l.new(gate.outputs[0], mix.inputs[0])
    l.new(gi.outputs[0], mix.inputs[1])
    l.new(em.outputs[0], mix.inputs[2])
    l.new(mix.outputs[0], go.inputs[0])
    set_fog('#20262a', 30, 0.0)
    return g


def set_fog(color, start, density, maximum=0.85):
    g = _fog_group()
    g.nodes['start'].inputs[1].default_value = start
    g.nodes['density'].inputs[1].default_value = density
    g.nodes['max'].inputs[1].default_value = maximum
    g.nodes['color'].inputs['Color'].default_value = (*lin(color), 1)
    g.nodes['color'].inputs['Strength'].default_value = 1.0


def _out(mat, shader):
    nt = mat.node_tree
    fog = nt.nodes.new('ShaderNodeGroup')
    fog.node_tree = _fog_group()
    nt.links.new(shader, fog.inputs[0])
    out = nt.nodes.get('Material Output') or nt.nodes.new('ShaderNodeOutputMaterial')
    out.target = 'CYCLES'
    nt.links.new(fog.outputs[0], out.inputs['Surface'])
    # glTF output (the exporter reads the Principled BSDF wired to an 'ALL'/'EEVEE' output)
    out2 = nt.nodes.new('ShaderNodeOutputMaterial')
    out2.target = 'EEVEE'
    bsdf = nt.nodes.get('Principled BSDF')
    if bsdf:
        nt.links.new(bsdf.outputs[0], out2.inputs['Surface'])


MATS = {}
STONE_TINT = (.8, .82, .76)  # render-only: the game's limestone reads too pale under a physical key


def vc_mat(name, rough=.82, bump=.12, coat=0.0, coat_rough=.25, spec=.35, sheen=0.0, tint=(1, 1, 1),
           attr='Col', emission=None, emit_strength=0.0, alpha_from=None):
    """Vertex-colour material. `name` is exported to glTF; integration keys behaviour off it (see docs/ASSETS.md)."""
    key = (name, attr)
    if key in MATS:
        return MATS[key]
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    nt, n, l = m.node_tree, m.node_tree.nodes, m.node_tree.links
    b = n.get('Principled BSDF')
    vc = n.new('ShaderNodeVertexColor')
    vc.layer_name = attr
    if tint != (1, 1, 1):
        mul = n.new('ShaderNodeMix'); mul.data_type = 'RGBA'; mul.blend_type = 'MULTIPLY'
        mul.inputs['Factor'].default_value = 1
        l.new(vc.outputs['Color'], mul.inputs['A'])
        mul.inputs['B'].default_value = (*tint, 1)
        l.new(mul.outputs['Result'], b.inputs['Base Color'])
    else:
        l.new(vc.outputs['Color'], b.inputs['Base Color'])
    b.inputs['Roughness'].default_value = rough
    b.inputs['Specular IOR Level'].default_value = spec
    if coat:
        b.inputs['Coat Weight'].default_value = coat
        b.inputs['Coat Roughness'].default_value = coat_rough
    if sheen:
        b.inputs['Sheen Weight'].default_value = sheen
    if emission:
        b.inputs['Emission Color'].default_value = (*lin(emission), 1)
        b.inputs['Emission Strength'].default_value = emit_strength
    if bump:
        tc = n.new('ShaderNodeTexCoord')
        nz = n.new('ShaderNodeTexNoise')
        nz.inputs['Scale'].default_value = 7.0
        nz.inputs['Detail'].default_value = 6
        l.new(tc.outputs['Object'], nz.inputs['Vector'])
        bp = n.new('ShaderNodeBump')
        bp.inputs['Strength'].default_value = bump
        bp.inputs['Distance'].default_value = .03
        l.new(nz.outputs['Fac'], bp.inputs['Height'])
        l.new(bp.outputs['Normal'], b.inputs['Normal'])
    _out(m, b.outputs[0])
    MATS[key] = m
    return m


def flat_mat(name, color, rough=.5, emission=None, strength=0.0, metallic=0.0, coat=0.0, transmission=0.0):
    if name in MATS:
        return MATS[name]
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    b = m.node_tree.nodes.get('Principled BSDF')
    b.inputs['Base Color'].default_value = (*lin(color), 1)
    b.inputs['Roughness'].default_value = rough
    b.inputs['Metallic'].default_value = metallic
    if coat:
        b.inputs['Coat Weight'].default_value = coat
    if transmission:
        b.inputs['Transmission Weight'].default_value = transmission
    if emission:
        b.inputs['Emission Color'].default_value = (*lin(emission), 1)
        b.inputs['Emission Strength'].default_value = strength
    _out(m, b.outputs[0])
    MATS[name] = m
    return m


def image_mat(name, path, emission=1.0, rough=.3):
    """Screen/viewfinder material showing a picture (posters only; the web swaps in a live texture)."""
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    n, l = m.node_tree.nodes, m.node_tree.links
    b = n.get('Principled BSDF')
    tex = n.new('ShaderNodeTexImage')
    tex.image = bpy.data.images.load(str(path))
    tex.interpolation = 'Closest' if 'mosaic' in str(path) else 'Linear'
    l.new(tex.outputs['Color'], b.inputs['Base Color'])
    l.new(tex.outputs['Color'], b.inputs['Emission Color'])
    b.inputs['Emission Strength'].default_value = emission
    b.inputs['Roughness'].default_value = rough
    _out(m, b.outputs[0])
    return m


def assign(ob, mat):
    ob.data.materials.clear()
    ob.data.materials.append(mat)
    return ob


# Standard surface vocabulary (names are the glTF material names).
def M(kind):
    return {
        'stone': lambda: vc_mat('M_Stone', rough=.86, bump=.16, tint=STONE_TINT),
        'foliage': lambda: vc_mat('M_Foliage', rough=.62, bump=0, sheen=.25),
        'wood': lambda: vc_mat('M_Wood', rough=.7, bump=.06),
        'glaze': lambda: vc_mat('M_Glaze', rough=.32, bump=.03, coat=.9, coat_rough=.12, spec=.5),
        'cloth': lambda: vc_mat('M_Cloth', rough=.9, bump=0, sheen=.5),
        'metal': lambda: vc_mat('M_Metal', rough=.38, bump=0, spec=.7),
        'char': lambda: vc_mat('M_Mara', rough=.6, bump=0, sheen=.15),
        'game': lambda: vc_mat('M_Stone', rough=.86, bump=.16, tint=STONE_TINT),
        'glow': lambda: vc_mat('M_Glow', rough=.4, bump=0, emission='#3dffc8', emit_strength=.6),
        'water': lambda: flat_mat('M_Water', '#0d5a63', rough=.04, coat=0.0),
        'lamp': lambda: flat_mat('M_LampGlow', '#ffd9a0', rough=.4, emission='#ffcf8a', strength=18),
        'screen': lambda: flat_mat('M_Screen', '#1c2b33', rough=.18, emission='#9fd4ff', strength=.6),
        'glass': lambda: flat_mat('M_Glass', '#16202a', rough=.08, coat=1.0),
    }[kind]()


# ----------------------------------------------------------------------------- game assets
def import_glb(name, loc=(0, 0, 0), rot=0.0, scale=1.0, kind=None, parent=None, label=None):
    """Import a game GLB (Blender Z-up after import, front -Y). Returns (root_empty, [meshes])."""
    before = set(bpy.data.objects)
    bpy.ops.import_scene.gltf(filepath=str(MODELS / f'{name}.glb'))
    new = [o for o in bpy.data.objects if o not in before]
    root = empty(label or name, loc, (0, 0, rot), parent)
    root.scale = (scale,) * 3
    meshes = []
    for o in new:
        if o.type == 'MESH' and not o.data.color_attributes:
            bpy.data.objects.remove(o, do_unlink=True)
            continue
        if o.parent is None:
            o.parent = root
        if o.type == 'MESH':
            meshes.append(o)
            o.data.color_attributes[0].name = 'Col'
            attr = 'Col'
            if 'Glow' in o.name:
                assign(o, vc_mat('M_Glow', rough=.4, bump=0, emission='#3dffc8', emit_strength=.6, attr=attr))
            elif name == 'hero':
                assign(o, vc_mat('M_Mara', rough=.6, bump=0, attr=attr, sheen=.15))
            elif kind == 'foliage' or name in ('fern', 'monstera', 'heliconia', 'bush_jungle', 'palm_tree', 'vine_hang'):
                assign(o, vc_mat('M_Foliage', rough=.62, bump=0, sheen=.25, attr=attr))
            elif kind == 'glaze':
                assign(o, vc_mat('M_Glaze', rough=.32, bump=.03, coat=.9, coat_rough=.12, spec=.5, attr=attr))
            else:
                assign(o, vc_mat('M_Stone', rough=.86, bump=.16, attr=attr, tint=STONE_TINT))
    return root, meshes


def glaze_vertex_colors(meshes, axis=0, lo=-2.0, hi=2.0, amount=.92, seed=3):
    """Tesela glaze: repaint stone vertex colours toward a peach->lilac ramp, keeping the carved AO."""
    peach, lilac = srgb(PAL['peach']), srgb(PAL['lilac'])
    pk, lk = srgb(PAL['peach_lt']), srgb(PAL['lilac_lt'])
    for o in meshes:
        me = o.data
        ca = me.color_attributes[0]
        mw = o.matrix_world
        for i, c in enumerate(ca.data):
            vi = me.loops[i].vertex_index if ca.domain == 'CORNER' else i
            p = mw @ me.vertices[vi].co
            t = K.clamp01((p[axis] - lo) / (hi - lo))
            # quantise along the ramp into tiles (image blocks), like Tesela's block grid
            q = math.floor(t * 7 + .5 * noise.noise(p * 2.2 + Vector((seed, 0, 0)))) / 7
            base = K.mixc(peach, lilac, K.clamp01(q))
            hi_c = K.mixc(pk, lk, K.clamp01(q))
            old = c.color
            lum = (old[0] * .3 + old[1] * .59 + old[2] * .11)
            shade = K.clamp01(lum / .32) ** .55
            col = K.mixc(base, hi_c, K.sstep(.6, 1.0, shade) * .5)
            col = K.to_lin(K.mulc(col, .55 + .5 * shade))
            c.color = tuple(old[k] * (1 - amount) + col[k] * amount for k in range(3)) + (1,)


# ----------------------------------------------------------------------------- Mara
def mara(loc=(0, 0, 0), rot=0.0, pose=None, label='Mara'):
    root, meshes = import_glb('hero', loc, rot, MARA_SCALE, label=label)
    arm = next(o for o in bpy.data.objects if o.type == 'ARMATURE' and o.parent == root)
    if pose:
        apply_pose(arm, pose)
    return root, arm


def _aim(arm, name, d, twist=0.0):
    pb = arm.pose.bones[name]
    bpy.context.view_layer.update()
    cur = (pb.tail - pb.head)
    if cur.length < 1e-6:
        return
    q = cur.normalized().rotation_difference(Vector(d).normalized())
    if twist:
        q = Quaternion(Vector(d).normalized(), twist) @ q
    T = Matrix.Translation(pb.head)
    pb.matrix = T @ q.to_matrix().to_4x4() @ T.inverted() @ pb.matrix
    bpy.context.view_layer.update()


ORDER = ['Hips', 'Spine', 'Chest', 'Neck', 'Head', 'Shoulder.L', 'UpperArm.L', 'LowerArm.L', 'Hand.L',
         'Shoulder.R', 'UpperArm.R', 'LowerArm.R', 'Hand.R', 'UpperLeg.L', 'LowerLeg.L', 'Foot.L', 'Toe.L',
         'UpperLeg.R', 'LowerLeg.R', 'Foot.R', 'Toe.R', 'Pony.1', 'Pony.2', 'Pony.3', 'Pony.4',
         'ScarfA.1', 'ScarfA.2', 'ScarfA.3', 'ScarfA.4', 'ScarfA.5', 'ScarfB.1', 'ScarfB.2', 'ScarfB.3', 'ScarfB.4']


def apply_pose(arm, pose):
    """pose = {bone: direction (x,y,z) in character space [+X = her left, -Y = her front, +Z up]
               or (direction, twist_radians)}, plus optional 'hips': (dx,dy,dz) offset of the root bone
               and 'ground': True to drop the rig so the lowest foot touches z=0."""
    for b in arm.pose.bones:
        b.rotation_mode = 'QUATERNION'
    if 'hips' in pose:
        arm.pose.bones['Hips'].location = Vector(pose['hips'])  # bone-local, small offsets only
    for name in ORDER:
        if name in pose:
            v = pose[name]
            if isinstance(v[0], (tuple, list, Vector)):
                _aim(arm, name, v[0], v[1])
            else:
                _aim(arm, name, v)
    bpy.context.view_layer.update()
    if pose.get('ground'):
        low = min((arm.matrix_world @ arm.pose.bones[b].tail).z for b in ('Toe.L', 'Toe.R', 'Foot.L', 'Foot.R'))
        low = min(low, min((arm.matrix_world @ arm.pose.bones[b].head).z for b in ('Foot.L', 'Foot.R')))
        arm.parent.location.z -= (low - arm.parent.location.z) - .035 * MARA_SCALE
    return arm


def bone_world(arm, name, where='head'):
    bpy.context.view_layer.update()
    pb = arm.pose.bones[name]
    return arm.matrix_world @ (pb.head if where == 'head' else pb.tail)


def V(x, y, z):
    return Vector((x, y, z))


# A small pose library (directions in character space). Previs-grade; the web rig is procedural.
POSES = {
    'stand': {'UpperArm.L': V(.18, .02, -1), 'LowerArm.L': V(.08, -.12, -1), 'UpperArm.R': V(-.18, .02, -1),
              'LowerArm.R': V(-.08, -.12, -1), 'ground': True},
    'crouch': {'Spine': V(0, -.35, 1), 'Chest': V(0, -.5, 1), 'Neck': V(0, -.1, 1), 'Head': V(0, .05, 1),
               'UpperLeg.L': V(.15, -1, -.25), 'LowerLeg.L': V(.03, .5, -1), 'Foot.L': V(0, -1, -.6),
               'UpperLeg.R': V(-.15, -1, -.1), 'LowerLeg.R': V(-.03, .7, -1), 'Foot.R': V(0, -1, -.4),
               'UpperArm.L': V(.4, .5, -1), 'LowerArm.L': V(.2, .3, -1), 'UpperArm.R': V(-.4, .5, -1),
               'LowerArm.R': V(-.2, .3, -1), 'ground': True},
    'leap': {'Spine': V(0, -.2, 1), 'Chest': V(0, -.25, 1), 'Head': V(0, .1, 1),
             'UpperLeg.L': V(.1, -1, -.2), 'LowerLeg.L': V(0, .4, -1), 'UpperLeg.R': V(-.08, .5, -1),
             'LowerLeg.R': V(0, 1, -.3), 'UpperArm.L': V(.6, -.3, .8), 'LowerArm.L': V(.3, -.3, 1),
             'UpperArm.R': V(-.7, .5, .3), 'LowerArm.R': V(-.4, .1, .6)},
    'fall': {'Spine': V(0, .1, 1), 'Head': V(0, -.2, 1), 'UpperArm.L': V(1, 0, .55), 'LowerArm.L': V(.7, 0, 1),
             'UpperArm.R': V(-1, 0, .55), 'LowerArm.R': V(-.7, 0, 1), 'UpperLeg.L': V(.15, -.4, -1),
             'LowerLeg.L': V(.05, .4, -1), 'UpperLeg.R': V(-.12, .1, -1), 'LowerLeg.R': V(-.05, .5, -1)},
    'land': {'Spine': V(0, -.3, 1), 'Chest': V(0, -.3, 1), 'UpperLeg.L': V(.2, -1, -.6), 'LowerLeg.L': V(.05, .5, -1),
             'UpperLeg.R': V(-.2, -.6, -1), 'LowerLeg.R': V(-.05, .6, -1), 'UpperArm.L': V(.8, -.2, -.3),
             'LowerArm.L': V(.5, -.5, -.2), 'UpperArm.R': V(-.8, -.2, -.3), 'LowerArm.R': V(-.5, -.5, -.2),
             'ground': True},
    'run': {'Spine': V(0, -.25, 1), 'Chest': V(0, -.2, 1), 'UpperLeg.L': V(.05, -1, -.5), 'LowerLeg.L': V(0, .2, -1),
            'UpperLeg.R': V(-.05, .6, -1), 'LowerLeg.R': V(0, 1, -.5), 'UpperArm.L': V(.2, .7, -1),
            'LowerArm.L': V(.1, -.6, -.6), 'UpperArm.R': V(-.2, -.7, -.8), 'LowerArm.R': V(-.1, -1, .2),
            'ground': True},
    'walk': {'UpperLeg.L': V(.05, -.4, -1), 'LowerLeg.L': V(0, .05, -1), 'UpperLeg.R': V(-.05, .35, -1),
             'LowerLeg.R': V(0, .6, -1), 'UpperArm.L': V(.18, .35, -1), 'LowerArm.L': V(.1, .1, -1),
             'UpperArm.R': V(-.18, -.35, -1), 'LowerArm.R': V(-.1, -.5, -1), 'ground': True},
    'hang': {'UpperArm.R': V(-.12, -.08, 1), 'LowerArm.R': V(-.02, -.06, 1), 'UpperArm.L': V(.15, -.1, 1),
             'LowerArm.L': V(.05, -.08, 1), 'Spine': V(0, .05, 1), 'Head': V(0, -.15, 1),
             'UpperLeg.L': V(.1, -.6, -1), 'LowerLeg.L': V(0, .3, -1), 'UpperLeg.R': V(-.12, -.1, -1),
             'LowerLeg.R': V(0, .5, -1)},
    'aim': {'Spine': V(0, -.08, 1), 'Neck': V(0, -.15, 1), 'Head': V(0, -.1, 1),
            'UpperArm.R': V(-.45, -.7, -.35), 'LowerArm.R': V(.55, -.55, .45),
            'UpperArm.L': V(.45, -.7, -.35), 'LowerArm.L': V(-.55, -.55, .45),
            'UpperLeg.L': V(.12, -.15, -1), 'UpperLeg.R': V(-.14, .2, -1), 'LowerLeg.R': V(0, .1, -1),
            'ground': True},
    'sit': {'UpperLeg.L': V(.1, -1, -.05), 'LowerLeg.L': V(.02, -.12, -1), 'Foot.L': V(0, -1, -.3),
            'UpperLeg.R': V(-.12, -1, .02), 'LowerLeg.R': V(-.04, -.25, -1), 'Foot.R': V(0, -1, -.3),
            'Spine': V(0, -.12, 1), 'Chest': V(0, -.18, 1), 'Neck': V(0, -.2, 1), 'Head': V(0, -.25, 1),
            'UpperArm.L': V(.12, -.4, -1), 'LowerArm.L': V(-.12, -1, .05), 'UpperArm.R': V(-.12, -.4, -1),
            'LowerArm.R': V(.12, -1, .05)},
    'wave': {'UpperArm.R': V(-.7, -.15, .7), 'LowerArm.R': V(-.15, -.2, 1), 'UpperArm.L': V(.18, .02, -1),
             'LowerArm.L': V(.08, -.12, -1), 'Head': V(0, -.15, 1), 'ground': True},
}


# ----------------------------------------------------------------------------- floating islands
def _outline(hx, hy, seed, wobble=.05, e=4.0):
    def f(t, s=1.0):
        c, sn = math.cos(t), math.sin(t)
        r = 1 / ((abs(c) ** e + abs(sn) ** e) ** (1 / e))
        w = 1 + wobble * noise.noise(Vector((c * 1.7, sn * 1.7, seed * .37)))
        return Vector((c * r * hx * s * w, sn * r * hy * s * w, 0))
    return f


def rule_keel(co, n, a, ctx):
    """Underside of a floating island: the game's rock, darkening and cooling with depth (value anchor)."""
    base = K.rule_rock(co, n, a, ctx)
    d = K.clamp01(-co.z / ctx.depth)
    earth = K.mixc(K.C('earth'), K.C('stoneShadow'), .55)
    base = K.mixc(base, earth, .25 + .5 * K.sstep(.15, .9, d))
    return K.mulc(base, 1.0 - .45 * d)


def rule_grass(co, n, a, ctx):
    f = K.fbm(co * .55, 3, ctx.seed + 1)
    f2 = K.fbm(co * 2.4, 2, ctx.seed + 5)
    c = K.mixc(K.C('grassDeep'), K.C('grassMid'), .55 + .35 * f)
    c = K.mixc(c, K.C('mossJade'), K.sstep(.1, .6, f2) * .35)
    c = K.mixc(c, K.C('grassTop'), K.sstep(.3, .9, f) * .35)
    side = 1 - K.sstep(.4, .9, n.z)
    c = K.mixc(c, K.mixc(K.C('leafDark'), K.C('grassDeep'), .5), side * .8)
    return K.mulc(c, .82)


def rule_tuft(co, n, a, ctx):
    g = a['g']
    c = K.mixc(K.mixc(K.C('leafDark'), K.C('grassDeep'), .6), K.C('grassMid'), K.sstep(0, .7, g))
    return K.mixc(c, K.C('grassTip'), K.sstep(.7, 1, g) * .55)


RULES_X = {'keel': rule_keel, 'grass': rule_grass, 'tuft': rule_tuft}


def island(name, hx, hy, depth=3.2, seed=1, wall=.75, courses=2, block=.85, grass=True, wobble=.05,
           keep_front_open=None):
    """Floating terrace island in the game's language: a grass cap, a ring of bevelled limestone blocks
    (retaining wall) and a rocky keel that tapers into the void with hanging roots.
    Walkable top at z=0. Returns dict of objects (not yet baked)."""
    rnd = random.Random(seed)
    f = _outline(hx, hy, seed, wobble)
    segs = 44
    # --- keel (below the wall)
    bm = bmesh.new()
    gl = bm.verts.layers.float.new('g')
    prof = [(1.0, -wall + .05), (.97, -wall - .2), (.86, -wall - depth * .2), (.68, -depth * .5),
            (.46, -depth * .72), (.24, -depth * .9)]
    rows = []
    for k, (s, z) in enumerate(prof):
        row = []
        for i in range(segs):
            t = 2 * math.pi * i / segs
            p = f(t, s * (.97 if k == 0 else 1))
            if k >= 1:
                p *= 1 + .14 * noise.noise(Vector((math.cos(t) * 2.3, math.sin(t) * 2.3, z * .8 + seed)))
                z2 = z + .3 * noise.noise(Vector((math.cos(t) * 3, math.sin(t) * 3, seed + 4)))
            else:
                z2 = z
            v = bm.verts.new((p.x, p.y, z2))
            v[gl] = -z / depth
            row.append(v)
        rows.append(row)
    for k in range(len(rows) - 1):
        for i in range(segs):
            bm.faces.new((rows[k][i], rows[k + 1][i], rows[k + 1][(i + 1) % segs], rows[k][(i + 1) % segs]))
    tip = bm.verts.new((rnd.uniform(-.3, .3) * hx * .2, rnd.uniform(-.2, .2), -depth * 1.05))
    for i in range(segs):
        bm.faces.new((rows[-1][i], tip, rows[-1][(i + 1) % segs]))
    bm.faces.new(list(reversed(rows[0])))
    bm.normal_update()
    keel = K.obj_from_bm(bm, name + '_keel', 'keel', rnd.random())
    K.subsurf(keel, 1)
    K.displace(keel, .09, 2.2, seed=seed, fn=lambda co: K.clamp01(-co.z - wall - .1))
    K.displace(keel, .22, .8, seed=seed + 3, fn=lambda co: K.clamp01((-co.z - wall) / 1.2))
    K.smooth(keel, 50)

    # --- retaining wall of blocks, following the outline
    blocks = []
    per = sum((f(2 * math.pi * (i + 1) / 200) - f(2 * math.pi * i / 200)).length for i in range(200))
    ch = wall / courses
    for c in range(courses):
        n = max(8, int(per / (block * (1 + .15 * rnd.random()))))
        off = (.5 if c % 2 else 0) / n
        for i in range(n):
            t0 = 2 * math.pi * (i / n + off)
            t1 = 2 * math.pi * ((i + 1) / n + off)
            a, b = f(t0), f(t1)
            mid = (a + b) * .5
            tang = (b - a)
            L = tang.length
            ang = math.atan2(tang.y, tang.x)
            nrm = Vector((tang.y, -tang.x, 0)).normalized()
            if keep_front_open and keep_front_open(mid):
                continue
            th = .42 + .08 * rnd.random()
            z = -ch * (c + .5) - .02
            jitter = Vector((rnd.uniform(-.03, .03), rnd.uniform(-.03, .03), rnd.uniform(-.025, .025)))
            loc = mid - nrm * (th * .5 - .06) + jitter + Vector((0, 0, z))
            bx = K.box(f'{name}_blk{c}_{i}', (L * .97, th, ch * (.9 + .08 * rnd.random())), loc=tuple(loc),
                       tag='stone_old', bevel=.045, segs=1, rot=(rnd.uniform(-.03, .03), rnd.uniform(-.03, .03), ang),
                       pv=rnd.random(), res=.45)
            blocks.append(bx)
    wallob = K.join(blocks, name + '_wall')

    # --- grass cap: flat walkable disc + a soft rounded lip that rolls over the wall top
    N = 72
    bm = bmesh.new()
    gl = bm.verts.layers.float.new('g')
    rings = []
    for sc, dz, out in ((1.0, 0.0, 0.0), (1.0, -.05, .045), (1.0, -.13, .06), (1.0, -.2, .02)):
        ring = []
        for i in range(N):
            t = 2 * math.pi * i / N
            p = f(t, 1.0)
            nrm = Vector((p.x / hx ** 2, p.y / hy ** 2, 0)).normalized()
            q = p + nrm * out
            drip = .08 * max(0, noise.noise(Vector((math.cos(t) * 4, math.sin(t) * 4, seed + 9)))) if dz < -.1 else 0
            v = bm.verts.new((q.x, q.y, dz - drip))
            v[gl] = 1 - len(rings) / 3
            ring.append(v)
        rings.append(ring)
    bm.faces.new(rings[0])
    for k in range(len(rings) - 1):
        for i in range(N):
            bm.faces.new((rings[k][i], rings[k + 1][i], rings[k + 1][(i + 1) % N], rings[k][(i + 1) % N]))
    bm.normal_update()
    bmesh.ops.triangulate(bm, faces=[f_ for f_ in bm.faces if len(f_.verts) > 4])
    K.densify(bm, .38)
    for v in bm.verts:
        if v.co.z > -.01:
            v.co.z = .015 * noise.noise(v.co * 1.7 + Vector((seed, 0, 0)))
    cap = K.obj_from_bm(bm, name + '_cap', 'grass' if grass else 'moss', rnd.random())
    K.smooth(cap, 60)
    return {'keel': keel, 'wall': wallob, 'cap': cap}


def tufts(prefix, n, area_fn, seed=3, h=(.18, .38)):
    """Grass tufts (3-5 bent blades) scattered by area_fn(rnd) -> (x, y) or None."""
    rnd = random.Random(seed)
    parts = []
    k = 0
    while len(parts) < n and k < n * 20:
        k += 1
        p = area_fn(rnd)
        if p is None:
            continue
        x, y = p
        blades = []
        for b in range(rnd.randint(3, 5)):
            a = rnd.uniform(0, 2 * math.pi)
            lean = rnd.uniform(.15, .45)
            H = rnd.uniform(*h)
            base = Vector((x + math.cos(a) * .03, y + math.sin(a) * .03, -.01))
            d = Vector((math.cos(a) * lean, math.sin(a) * lean, 1)).normalized()
            pts = [base + d * H * t + Vector((0, 0, -H * .25 * t * t)) * lean for t in (0, .35, .7, 1)]
            blades.append(K.tube(f'{prefix}{k}_{b}', pts, [.022, .018, .011, .002], sides=3, tag='tuft',
                                 cap_start=False, cap_end=False, pv=rnd.random()))
            K.set_g(blades[-1], lambda co, z0=base.z, H=H: K.clamp01((co.z - z0) / H))
        parts.append(K.join(blades, f'{prefix}{k}'))
    return K.join(parts, prefix) if parts else None


def hanging_roots(prefix, n, hx, hy, seed=5, depth=(1.0, 2.6), z0=-.7):
    rnd = random.Random(seed)
    out = []
    for k in range(n):
        t = rnd.uniform(0, 2 * math.pi)
        a = Vector((math.cos(t) * hx * .8, math.sin(t) * hy * .8, z0))
        L = rnd.uniform(*depth)
        pts = [a + Vector((math.sin(i * .9 + k) * .07, math.cos(i * .7 + k) * .07, -L * i / 9)) for i in range(10)]
        rad = [.05 * (1 - .8 * i / 9) for i in range(10)]
        out.append(K.tube(f'{prefix}{k}', pts, rad, sides=5, tag='moss_strand', cap_start=False, pv=rnd.random()))
        K.set_g(out[-1], lambda co, z=z0, L=L: K.clamp01((z - co.z) / L))
    return K.join(out, prefix) if out else None


def bake_and_finish(objs, ctx=None, ao_dist=.8, samples=16, ao_strength=.7):
    """Paint with the game's rules (if not yet painted), bake Cycles AO into vertex colours, finalize."""
    ctx = ctx or K.Ctx(height=2.0, grime=.6, seed=2.0, depth=3.0)
    objs = [o for o in objs if o is not None]
    for o in objs:
        if 'Col' not in o.data.color_attributes:
            K.paint(o, ctx, RULES_X)
    K.bake_ao(objs, dist=ao_dist, samples=samples, ground=False)
    for o in objs:
        K.finalize(o, ctx, ao_strength=ao_strength)
    return objs


def custom_paint(ob, fn):
    """Paint 'Col' with fn(world_co, normal) -> sRGB tuple (used for tiles, desk, props)."""
    me = ob.data
    if 'Col' in me.color_attributes:
        me.color_attributes.remove(me.color_attributes['Col'])
    col = me.color_attributes.new('Col', 'FLOAT_COLOR', 'CORNER')
    cn = me.corner_normals
    mw = ob.matrix_world
    nm = mw.to_3x3()
    for poly in me.polygons:
        for li in poly.loop_indices:
            vi = me.loops[li].vertex_index
            co = mw @ me.vertices[vi].co
            nrm = (nm @ cn[li].vector).normalized()
            col.data[li].color = (*K.to_lin(fn(co, nrm, poly)), 1.0)
    return ob


def solid(ob, color, var=.0, seed=0):
    c = srgb(color) if isinstance(color, str) else color
    return custom_paint(ob, lambda co, n, p: K.mulc(c, 1 + var * K.fbm(co * 3.0, 2, seed)))


# ----------------------------------------------------------------------------- light + world + camera
def aim_at(ob, target):
    ob.rotation_euler = (Vector(target) - ob.location).to_track_quat('-Z', 'Y').to_euler()


def area(name, loc, target, size, color, power):
    ld = bpy.data.lights.new(name, 'AREA')
    ld.size = size
    ld.color = srgb(color) if isinstance(color, str) else color
    ld.energy = power
    ob = link(bpy.data.objects.new(name, ld))
    ob.location = loc
    aim_at(ob, target)
    return ob


def sun(name, direction_from, color, strength, angle=3.0):
    ld = bpy.data.lights.new(name, 'SUN')
    ld.color = srgb(color)
    ld.energy = strength
    ld.angle = math.radians(angle)
    ob = link(bpy.data.objects.new(name, ld))
    ob.location = Vector(direction_from) * 10
    aim_at(ob, (0, 0, 0))
    return ob


def point(name, loc, color, power, radius=.05):
    ld = bpy.data.lights.new(name, 'POINT')
    ld.color = srgb(color)
    ld.energy = power
    ld.shadow_soft_size = radius
    ob = link(bpy.data.objects.new(name, ld))
    ob.location = loc
    return ob


def world(top, bottom, ambient='#3a4650', strength=.35, horizon=None, glow=None, glow_pos=(.7, .65), glow_size=.5):
    """Camera sees a screen-space vertical gradient (+ optional soft glow); lighting sees a dim ambient."""
    w = bpy.data.worlds.new('Sky')
    w.use_nodes = True
    nt = w.node_tree
    n, l = nt.nodes, nt.links
    bg = n.get('Background')
    tc = n.new('ShaderNodeTexCoord')
    sep = n.new('ShaderNodeSeparateXYZ')
    l.new(tc.outputs['Window'], sep.inputs[0])
    ramp = n.new('ShaderNodeValToRGB')
    ramp.color_ramp.interpolation = 'EASE'
    ramp.color_ramp.elements[0].color = (*lin(bottom), 1)
    ramp.color_ramp.elements[1].color = (*lin(top), 1)
    if horizon:
        e = ramp.color_ramp.elements.new(.42)
        e.color = (*lin(horizon), 1)
    l.new(sep.outputs['Y'], ramp.inputs[0])
    col_out = ramp.outputs[0]
    if glow:
        # soft radial glow (sun haze / moon) in window space; aspect corrected roughly
        mapx = n.new('ShaderNodeMath'); mapx.operation = 'SUBTRACT'; mapx.inputs[1].default_value = glow_pos[0]
        mapy = n.new('ShaderNodeMath'); mapy.operation = 'SUBTRACT'; mapy.inputs[1].default_value = glow_pos[1]
        l.new(sep.outputs['X'], mapx.inputs[0]); l.new(sep.outputs['Y'], mapy.inputs[0])
        comb = n.new('ShaderNodeCombineXYZ')
        asp = n.new('ShaderNodeMath'); asp.operation = 'MULTIPLY'; asp.name = 'aspect'
        asp.inputs[1].default_value = bpy.context.scene.render.resolution_x / bpy.context.scene.render.resolution_y
        l.new(mapx.outputs[0], asp.inputs[0])
        l.new(asp.outputs[0], comb.inputs[0]); l.new(mapy.outputs[0], comb.inputs[1])
        ln = n.new('ShaderNodeVectorMath'); ln.operation = 'LENGTH'
        l.new(comb.outputs[0], ln.inputs[0])
        rr = n.new('ShaderNodeMapRange')
        rr.inputs['From Min'].default_value = 0
        rr.inputs['From Max'].default_value = glow_size
        rr.inputs['To Min'].default_value = 1
        rr.inputs['To Max'].default_value = 0
        l.new(ln.outputs['Value'], rr.inputs['Value'])
        pw = n.new('ShaderNodeMath'); pw.operation = 'POWER'; pw.inputs[1].default_value = 2.2
        l.new(rr.outputs['Result'], pw.inputs[0])
        mx = n.new('ShaderNodeMix'); mx.data_type = 'RGBA'; mx.blend_type = 'SCREEN'
        l.new(pw.outputs[0], mx.inputs['Factor'])
        l.new(col_out, mx.inputs['A'])
        mx.inputs['B'].default_value = (*lin(glow), 1)
        col_out = mx.outputs['Result']
    amb = n.new('ShaderNodeBackground')
    amb.inputs['Color'].default_value = (*lin(ambient), 1)
    amb.inputs['Strength'].default_value = strength
    lp = n.new('ShaderNodeLightPath')
    mix = n.new('ShaderNodeMixShader')
    l.new(col_out, bg.inputs['Color'])
    bg.inputs['Strength'].default_value = 1.0
    l.new(lp.outputs['Is Camera Ray'], mix.inputs[0])
    l.new(amb.outputs[0], mix.inputs[1])
    l.new(bg.outputs[0], mix.inputs[2])
    l.new(mix.outputs[0], n.get('World Output').inputs['Surface'])
    bpy.context.scene.world = w
    return w


def set_aspect_glow():
    w = bpy.context.scene.world
    if w and 'aspect' in w.node_tree.nodes:
        r = bpy.context.scene.render
        w.node_tree.nodes['aspect'].inputs[1].default_value = r.resolution_x / r.resolution_y


def camera(name, loc, target, focal=50, shift=(0, 0), sensor=36):
    cd = bpy.data.cameras.new(name)
    cd.lens = focal
    cd.sensor_width = sensor
    cd.sensor_fit = 'HORIZONTAL'
    cd.shift_x, cd.shift_y = shift
    cd.clip_start = .1
    cd.clip_end = 400
    ob = link(bpy.data.objects.new(name, cd))
    ob.location = loc
    aim_at(ob, target)
    return ob


def frame(cam_ob, w, h, fit='AUTO'):
    sc = bpy.context.scene
    sc.camera = cam_ob
    sc.render.resolution_x = w
    sc.render.resolution_y = h
    sc.render.resolution_percentage = 100
    cam_ob.data.sensor_fit = fit
    cam_ob.data.sensor_height = cam_ob.data.sensor_width  # VERTICAL fit uses sensor_height
    set_aspect_glow()


# ----------------------------------------------------------------------------- output
def render(path_png, samples=32):
    sc = bpy.context.scene
    sc.cycles.samples = samples
    sc.render.filepath = str(path_png)
    bpy.ops.render.render(write_still=True)
    return path_png


def to_webp(png, webp, max_kb=250, q0=86, resize=None):
    q = q0
    while True:
        args = ['convert', str(png)]
        if resize:
            args += ['-resize', resize]
        args += ['-quality', str(q), '-define', 'webp:method=6', '-define', 'webp:sns-strength=60', str(webp)]
        subprocess.run(args, check=True)
        kb = os.path.getsize(webp) / 1024
        if kb <= max_kb or q <= 40:
            return kb, q
        q -= 6


def contact_sheet(images, out, cols=4, cell=(480, 270), labels=None, bg='#101316', pad=12):
    """ImageMagick montage-free sheet (convert -append) with captions."""
    rows = []
    tmp = SCRATCH / 'sheet'
    tmp.mkdir(exist_ok=True)
    for r in range(0, len(images), cols):
        cells = []
        for k, img in enumerate(images[r:r + cols]):
            idx = r + k
            c = tmp / f'c{idx:02d}.png'
            lab = labels[idx] if labels else ''
            subprocess.run(['convert', str(img), '-resize', f'{cell[0]}x{cell[1]}^', '-gravity', 'center', '-extent',
                            f'{cell[0]}x{cell[1]}', '-background', bg, '-fill', '#e9e4d8', '-font', 'DejaVu-Sans',
                            '-pointsize', '15', 'label:' + lab, '-gravity', 'west', '-append', '-bordercolor', bg,
                            '-border', str(pad // 2), str(c)], check=True)
            cells.append(str(c))
        rp = tmp / f'r{r:02d}.png'
        subprocess.run(['convert', *cells, '+append', str(rp)], check=True)
        rows.append(str(rp))
    subprocess.run(['convert', *rows, '-append', '-bordercolor', bg, '-border', str(pad), str(out)], check=True)
    return out


def tri_count(objs):
    t = 0
    for o in objs:
        if o.type == 'MESH':
            o.data.calc_loop_triangles()
            t += len(o.data.loop_triangles)
    return t


def merge_by_material(objs, prefix=''):
    """Apply transforms and join meshes sharing a material -> few draw calls. Returns {mat_name: obj}."""
    groups = {}
    for o in objs:
        if o.type != 'MESH':
            continue
        key = o.data.materials[0].name if o.data.materials else 'M_Stone'
        groups.setdefault(key, []).append(o)
    out = {}
    for key, obs in groups.items():
        for o in obs:
            mw = o.matrix_world.copy()
            o.parent = None
            o.data = o.data.copy()
            o.data.transform(mw)
            o.matrix_world = Matrix.Identity(4)
            # normalise colour attribute name so joins keep a single layer
            ca = o.data.color_attributes
            if ca and ca[0].name != 'Col':
                if 'Col' in ca:
                    ca.remove(ca['Col'])
                ca[0].name = 'Col'
            for extra in [a.name for a in ca][1:]:
                ca.remove(ca[extra])
            if o.data.shape_keys:
                o.shape_key_clear()
            for mod in list(o.modifiers):
                o.modifiers.remove(mod)
            o.vertex_groups.clear()
        j = K.join(obs, (prefix + key.split('.')[0].replace('M_', '')).upper())
        out[key] = j
    return out


GLTF_TRANSFORM = ['npx', '--yes', '@gltf-transform/cli@4.5.1']

# glTF material contract (the exporter cannot read our Cycles fog/vertex-colour graphs, so we write it).
# baseColorFactor stays white: albedo is COLOR_0. Integration may swap by name (see docs/ASSETS.md).
GLTF_MATS = {
    'M_Stone': dict(roughnessFactor=.9, metallicFactor=0, doubleSided=False),
    'M_Foliage': dict(roughnessFactor=.68, metallicFactor=0, doubleSided=True),
    'M_Wood': dict(roughnessFactor=.72, metallicFactor=0, doubleSided=False),
    'M_Glaze': dict(roughnessFactor=.3, metallicFactor=0, doubleSided=False),
    'M_Cloth': dict(roughnessFactor=.95, metallicFactor=0, doubleSided=True),
    'M_Metal': dict(roughnessFactor=.42, metallicFactor=.7, doubleSided=False),
    'M_Rope': dict(roughnessFactor=.9, metallicFactor=0, doubleSided=False),
    'M_Glow': dict(roughnessFactor=.5, metallicFactor=0, emissive=[.24, 1, .78], doubleSided=False),
    'M_Water': dict(roughnessFactor=.06, metallicFactor=0, base=[.006, .1, .13, 1], doubleSided=False),
    'M_LampGlow': dict(roughnessFactor=.5, metallicFactor=0, base=[1, .7, .36, 1], emissive=[1, .62, .27],
                       doubleSided=False),
    'M_Screen': dict(roughnessFactor=.2, metallicFactor=0, base=[.012, .024, .033, 1], emissive=[.35, .62, .85],
                     doubleSided=False),
    'M_Lens': dict(roughnessFactor=.05, metallicFactor=0, base=[.01, .02, .03, 1], doubleSided=False),
}


UNLIT = {'M_Backdrop', 'M_Moon', 'M_Halo'}


def _patch_materials(glb_path):
    import json
    import struct
    d = bytearray(Path(glb_path).read_bytes())
    jl = struct.unpack('<I', d[12:16])[0]
    j = json.loads(d[20:20 + jl])
    rest = d[20 + jl:]
    for m in j.get('materials', []):
        if m.get('name', '').split('.')[0] in UNLIT:
            m.setdefault('extensions', {})['KHR_materials_unlit'] = {}
            pbr = m.setdefault('pbrMetallicRoughness', {})
            pbr['metallicFactor'], pbr['roughnessFactor'] = 0, 1
            m['doubleSided'] = True
            used = j.setdefault('extensionsUsed', [])
            if 'KHR_materials_unlit' not in used:
                used.append('KHR_materials_unlit')
            continue
        spec = GLTF_MATS.get(m.get('name', '').split('.')[0])
        if not spec:
            continue
        pbr = m.setdefault('pbrMetallicRoughness', {})
        pbr['roughnessFactor'] = spec['roughnessFactor']
        pbr['metallicFactor'] = spec['metallicFactor']
        if 'base' in spec:
            pbr['baseColorFactor'] = spec['base']
        if 'emissive' in spec:
            m['emissiveFactor'] = spec['emissive']
        m['doubleSided'] = spec['doubleSided']
    js = json.dumps(j, separators=(',', ':')).encode()
    js += b' ' * ((4 - len(js) % 4) % 4)
    out = bytearray(d[:12]) + struct.pack('<I', len(js)) + b'JSON' + js + rest
    out[8:12] = struct.pack('<I', len(out))
    Path(glb_path).write_bytes(bytes(out))


def export_glb(path, objs, cameras=False, simplify=0.0, palette=False):
    """Blender export (raw, to SCRATCH) -> gltf-transform optimize -> EXT_meshopt_compression + quantization.
    simplify > 0 runs meshoptimizer simplification with that error (fraction of the mesh radius).
    Nodes are kept as authored (no flatten/join/prune) so sockets, anchors and pivots survive.
    Draco is not available in the bpy wheel, so meshopt is the shipped compression (three: MeshoptDecoder)."""
    for o in bpy.context.scene.objects:
        o.select_set(False)
    for o in objs:
        o.select_set(True)
    raw = SCRATCH / ('raw-' + Path(path).name)
    bpy.ops.export_scene.gltf(filepath=str(raw), export_format='GLB', use_selection=True,
                              export_vertex_color='ACTIVE', export_all_vertex_colors=False,
                              export_materials='EXPORT', export_texcoords=True, export_normals=True,
                              export_yup=True, export_apply=True, export_extras=True, export_animations=False,
                              export_cameras=cameras, export_lights=False, export_image_format='JPEG',
                              export_jpeg_quality=86)
    _patch_materials(raw)
    cmd = GLTF_TRANSFORM + ['optimize', str(raw), str(path), '--compress', 'meshopt', '--texture-compress', 'false',
                            '--instance', 'false', '--join', 'false', '--flatten', 'false', '--prune', 'false',
                            '--palette', 'false', '--simplify', 'true' if simplify else 'false']
    if simplify:
        cmd += ['--simplify-error', str(simplify)]
    subprocess.run(cmd, check=True, cwd=str(SCRATCH), capture_output=True)
    return os.path.getsize(path)


# ----------------------------------------------------------------------------- scene manifest helpers
def to_three(v):
    """Blender (x, y, z) Z-up -> three.js (x, y, z) Y-up after glTF export."""
    return [round(v[0], 3), round(v[2], 3), round(-v[1], 3) + 0.0]


def cam_record(cam_ob, aspect):
    """Camera framing in three.js terms. For portrait the focal length is fitted vertically."""
    d = cam_ob.data
    sensor = d.sensor_width
    if aspect >= 1:
        hfov = 2 * math.atan(sensor / 2 / d.lens)
        vfov = 2 * math.atan(math.tan(hfov / 2) / aspect)
    else:
        vfov = 2 * math.atan(sensor / 2 / d.lens)
    bpy.context.view_layer.update()
    fwd = cam_ob.matrix_world.to_3x3() @ Vector((0, 0, -1))
    return {'position': to_three(cam_ob.matrix_world.translation),
            'target': to_three(cam_ob['target']) if 'target' in cam_ob else None,
            'forward': to_three(fwd), 'fovVerticalDeg': round(math.degrees(vfov), 2), 'focalMm': d.lens,
            'aspect': round(aspect, 4)}


def camera_t(name, loc, target, focal=50, shift=(0, 0), sensor=36):
    ob = camera(name, loc, target, focal, shift, sensor)
    ob['target'] = list(target)
    return ob


def write_manifest(key, data):
    import json
    path = OUT_MODELS / 'dioramas.json'
    allm = json.loads(path.read_text()) if path.exists() else {}
    allm[key] = data
    path.write_text(json.dumps(allm, indent=1, ensure_ascii=False) + '\n')


# ----------------------------------------------------------------------------- Tesela glaze
def _hash3(i, j, k, seed=0):
    h = (i * 73856093) ^ (j * 19349663) ^ (k * 83492791) ^ (seed * 2654435761)
    h &= 0xffffffff
    h = ((h >> 16) ^ h) * 0x45d9f3b & 0xffffffff
    return ((h >> 16) ^ h) / 0xffffffff


def glaze_color(co, n, cell=.11, lo=-1.6, hi=1.6, axis=0, seed=1, cream=.14, grout=.09, levels=6):
    """Glazed ceramic tile colour: a peach->lilac ramp quantised per tile (like image blocks), a few cream
    tiles, darker grout lines. co/n in world space. Returns sRGB."""
    a = [abs(n.x), abs(n.y), abs(n.z)]
    drop = a.index(max(a))
    axes = [i for i in range(3) if i != drop]
    cellid = [math.floor(co[i] / cell) for i in range(3)]
    cellid[drop] = 0
    r = _hash3(*cellid, seed=seed)
    t = K.clamp01((math.floor(co[axis] / cell) * cell - lo) / (hi - lo))
    t = round(K.clamp01(t + (r - .5) * .22) * levels) / levels
    peach, lilac = srgb(PAL['peach']), srgb(PAL['lilac'])
    c = K.mixc(peach, lilac, t)
    if r > 1 - cream:
        c = K.mixc(c, srgb('#f4e6d4'), .75)
    elif r < .12:
        c = K.mulc(c, .82)
    f = [co[i] / cell - math.floor(co[i] / cell) for i in axes]
    edge = min(min(x, 1 - x) for x in f)
    if edge < grout * .5:
        c = K.mixc(c, srgb('#6d5a66'), .65)
    return c


def glaze_paint(ob, **kw):
    return custom_paint(ob, lambda co, n, p: glaze_color(co, n, **kw))


def glaze_tiles(ob, cell=.13, inset=.01, depth=.006, grout='#5e4c5a', **kw):
    """Cut a mesh into world-aligned tiles (cell metres), inset each tile (grout joints) and paint each tile
    one flat glaze colour — Tesela's image blocks made ceramic. Object must have identity transform."""
    bm = bmesh.new()
    bm.from_mesh(ob.data)
    lo = [min(v.co[i] for v in bm.verts) for i in range(3)]
    hi = [max(v.co[i] for v in bm.verts) for i in range(3)]
    for ax in range(3):
        k0, k1 = math.ceil(lo[ax] / cell), math.floor(hi[ax] / cell)
        for k in range(k0, k1 + 1):
            co = Vector((0, 0, 0)); co[ax] = k * cell
            no = Vector((0, 0, 0)); no[ax] = 1
            bmesh.ops.bisect_plane(bm, geom=list(bm.verts) + list(bm.edges) + list(bm.faces), plane_co=co, plane_no=no)
    bm.normal_update()
    faces = list(bm.faces)
    tiles = set(faces)
    if inset:
        res = bmesh.ops.inset_individual(bm, faces=faces, thickness=inset, depth=depth, use_even_offset=True)
        rims = set(res['faces'])
    else:
        rims = set()
    bm.normal_update()
    bm.faces.index_update()
    colors = {}
    for f in bm.faces:
        if f in rims:
            colors[f.index] = srgb(grout)
        else:
            colors[f.index] = glaze_color(f.calc_center_median(), f.normal, cell=cell, **kw)
    bm.to_mesh(ob.data)
    bm.free()
    me = ob.data
    if 'Col' in me.color_attributes:
        me.color_attributes.remove(me.color_attributes['Col'])
    col = me.color_attributes.new('Col', 'FLOAT_COLOR', 'CORNER')
    for p in me.polygons:
        c = (*K.to_lin(colors.get(p.index, (1, 0, 1))), 1.0)
        for li in p.loop_indices:
            col.data[li].color = c
    me.shade_flat() if hasattr(me, 'shade_flat') else None
    return ob



# ----------------------------------------------------------------------------- backdrops (poster -> live parity)
def export_material(name, blend=False):
    """Plain vertex-colour material the glTF exporter understands (unlit is added by _patch_materials)."""
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    n = m.node_tree.nodes
    b = n['Principled BSDF']
    vc = n.new('ShaderNodeVertexColor')
    vc.layer_name = 'Col'
    m.node_tree.links.new(vc.outputs['Color'], b.inputs['Base Color'])
    if blend:
        m.node_tree.links.new(vc.outputs['Alpha'], b.inputs['Alpha'])
        m.surface_render_method = 'BLENDED'
    return m


def prefog_copy(objs, cam_loc, key_dir, fog_color, start, density, maxf, ambient=.45, gain=1.0, name='BACKDROP'):
    """Copies of `objs` joined into one mesh whose colours are what the poster shows: albedo x a simple
    key/ambient shade, mixed into the poster's exponential depth fog seen from `cam_loc`. Unlit in glTF."""
    import numpy as np  # noqa
    L = Vector(key_dir).normalized()
    fc = Vector(lin(fog_color))
    copies = []
    for o in objs:
        if o.type != 'MESH' or not o.data.color_attributes:
            continue
        me = o.data.copy()
        me.transform(o.matrix_world)
        c = link(bpy.data.objects.new(o.name + '_bd', me))
        ca = me.color_attributes[0]
        for extra in [a.name for a in me.color_attributes][1:]:
            me.color_attributes.remove(me.color_attributes[extra])
        ca = me.color_attributes[0]
        ca.name = 'Col'
        if ca.domain != 'CORNER' or ca.data_type != 'FLOAT_COLOR':
            vals = [tuple(d.color) for d in ca.data]
            dom = ca.domain
            me.color_attributes.remove(ca)
            ca = me.color_attributes.new('Col', 'FLOAT_COLOR', 'CORNER')
            if dom == 'POINT':
                for li, lp in enumerate(me.loops):
                    ca.data[li].color = vals[lp.vertex_index]
            else:
                for li in range(len(me.loops)):
                    ca.data[li].color = vals[li]
        cn = me.corner_normals
        for li, lp in enumerate(me.loops):
            p = me.vertices[lp.vertex_index].co
            nrm = cn[li].vector
            sh = (ambient + (1 - ambient) * max(0.0, nrm.dot(L))) * gain
            alb = Vector(ca.data[li].color[:3]) * sh
            d = (p - Vector(cam_loc)).length
            f = min(maxf, 1 - math.exp(-density * max(0.0, d - start)))
            col = alb.lerp(fc, f)
            ca.data[li].color = (*col, 1)
        me.materials.clear()
        copies.append(c)
    j = K.join(copies, name)
    j.data.materials.clear()
    j.data.materials.append(export_material('M_Backdrop'))
    return j


def moon_and_halo(cam_loc, through, dist=48, radius=1.7, halo=3.2, color='#eef2ff', halo_color='#9fb2e8',
                  halo_alpha=.55):
    """A camera-facing moon disc (unlit) and a soft halo ring (unlit, vertex alpha, BLEND) behind `through`."""
    cam_loc, through = Vector(cam_loc), Vector(through)
    d = (through - cam_loc).normalized()
    centre = cam_loc + d * dist
    rot = (-d).to_track_quat('Z', 'Y').to_matrix().to_4x4()
    out = []
    for name, r0, r1, rings, col, alpha in (('MOON', 0, radius, 2, color, None),
                                             ('MOON_HALO', radius * .92, radius * halo, 10, halo_color, halo_alpha)):
        bm = bmesh.new()
        segs = 48
        rows = []
        for k in range(rings + 1):
            r = r0 + (r1 - r0) * k / rings
            rows.append([bm.verts.new((math.cos(2 * math.pi * i / segs) * r, math.sin(2 * math.pi * i / segs) * r, 0))
                         for i in range(segs)])
        if r0 == 0:
            c = bm.verts.new((0, 0, 0))
            for i in range(segs):
                bm.faces.new((c, rows[0][(i + 1) % segs], rows[0][i]))
        for k in range(rings):
            for i in range(segs):
                bm.faces.new((rows[k][i], rows[k][(i + 1) % segs], rows[k + 1][(i + 1) % segs], rows[k + 1][i]))
        bm.normal_update()
        me = bpy.data.meshes.new(name)
        bm.to_mesh(me)
        bm.free()
        ob = link(bpy.data.objects.new(name, me))
        ca = me.color_attributes.new('Col', 'FLOAT_COLOR', 'CORNER')
        cl = lin(col)
        for li, lp in enumerate(me.loops):
            p = me.vertices[lp.vertex_index].co
            if alpha is None:
                a = 1.0
            else:
                t = min(1.0, max(0.0, (p.length - r0) / (r1 - r0)))
                a = alpha * (1 - t) ** 2.4
            ca.data[li].color = (*cl, a)
        me.transform(rot)
        ob.location = centre + d * (.05 if name == 'MOON_HALO' else 0)
        me.materials.append(export_material('M_Moon' if alpha is None else 'M_Halo', blend=alpha is not None))
        out.append(ob)
    return out


def update_manifest(key, **fields):
    import json
    path = OUT_MODELS / 'dioramas.json'
    allm = json.loads(path.read_text())
    for k, v in fields.items():
        if isinstance(v, dict) and isinstance(allm[key].get(k), dict):
            allm[key][k].update(v)
        else:
            allm[key][k] = v
    path.write_text(json.dumps(allm, indent=1, ensure_ascii=False) + '\n')


def glow_record(color, pos, size):
    """The poster sky's soft glow, for a CSS radial-gradient on the slot (screen-space, same in both aspects)."""
    return {'color': color, 'x': pos[0], 'yFromTop': round(1 - pos[1], 3), 'radiusOfHeight': size,
            'falloff': '(1 - d/r)^2.2, d measured in viewport heights', 'blend': 'screen'}
