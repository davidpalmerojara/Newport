"""Poster dressing shared by the diorama builders: lighting recipes, distant islands, poster output.

Every poster is rendered twice from purpose-built cameras (not cropped):
  * 16:9 1920x1080 — subject in the right ~60 %, calm negative space on the left for the HTML heading.
  * 9:16 1080x1920 — subject in the lower ~60 %, sky on top for the heading.
"""
import math
import random

import bpy
from mathutils import Vector

import world as W
from world import K


def rig(key_dir, key_col, key_pow, fill_loc, fill_col, fill_pow, rim_loc=None, rim_col='#9cc7ff', rim_pow=0,
        target=(0, 0, 1), key_angle=4.0):
    W.sun('KEY', key_dir, key_col, key_pow, angle=key_angle)
    W.area('FILL', fill_loc, target, 9, fill_col, fill_pow)
    if rim_loc:
        W.area('RIM', rim_loc, target, 5, rim_col, rim_pow)


def hero_lighting():
    # Late golden hour: warm key from upper-left front, cool sky fill right, cool rim behind.
    rig((-.55, -.62, .62), '#ffd3a1', 2.9, (11, -7, 5), '#8fb6e8', 800, (4, 9, 6), '#ffb877', 2600, (0, .5, 2.0))
    W.world('#0d1215', '#1d2529', ambient='#33414a', strength=.3, horizon='#161d21', glow='#5a3f26',
            glow_pos=(.66, .58), glow_size=.55)
    W.set_fog('#172025', 21, .045, .8)


def tesela_lighting():
    # Sunset: low warm key from the left, lilac sky fill, peach rim from behind; peach->lilac sky.
    rig((-.75, -.35, .45), '#ffc58a', 3.2, (9, -6, 4), '#c9a8ff', 900, (3, 9, 4), '#ffb08a', 2600, (0, .8, 1.5),
        key_angle=2.0)
    W.world('#2a2547', '#e59c78', ambient='#8a7290', strength=.45, horizon='#a8789a', glow='#ffd2a6',
            glow_pos=(.22, .4), glow_size=.6)
    W.set_fog('#b98597', 16, .03, .7)


def workspace_lighting(lamp, lantern):
    # Blue hour: cool moonlit sky key from behind-right, warm practicals (desk lamp + lantern) as the real key.
    W.sun('MOON', (.55, .75, .6), '#9db4ff', 1.1, angle=3.0)
    W.area('FILL', (-8, -9, 5), (0, 0, 1), 10, '#6f86c4', 500)
    W.point('LAMP_LIGHT', tuple(lamp + Vector((.02, .14, .33))), '#ffc07a', 260, .03)
    W.point('LANTERN_LIGHT', tuple(lantern + Vector((0, 0, -.05))), '#ffb867', 520, .05)
    W.area('WARM_BOUNCE', (0, -4, 3), (-.4, .6, .8), 4, '#ffb877', 220)
    W.world('#0f1526', '#33466b', ambient='#3a4a70', strength=.4, horizon='#5b5e83', glow='#7a6aa0',
            glow_pos=(.75, .62), glow_size=.5)
    W.set_fog('#26304a', 14, .035, .75)


def closing_lighting():
    # Night: moon behind the arch (backlight, cool rim), one warm lantern as the human key.
    W.sun('MOON', (.15, .95, .35), '#b8c8ff', 1.6, angle=1.5)
    W.area('FILL', (-9, -8, 6), (0, 0, 1), 10, '#5a6fa8', 520)
    W.area('RIM', (2, 9, 5), (0, 0, 1.5), 6, '#b8c8ff', 1600)
    W.world('#070b16', '#1f2b48', ambient='#2c3a5e', strength=.4, horizon='#2a3558')
    W.set_fog('#18213a', 16, .04, .8)


def distant_islands(spots, seed=2, palms=True):
    """Small far islands for depth: painted (no AO bake), fogged. spots = [(x, y, z, size)]. Poster-only."""
    rnd = random.Random(seed)
    obs = []
    for i, (x, y, z, hx) in enumerate(spots):
        isl = W.island(f'far{i}', hx, hx * rnd.uniform(.55, .7), depth=hx * 1.6, seed=seed * 10 + i, wall=.35,
                       courses=1, block=.9)
        loc = Vector((x, y, z))
        ctx = K.Ctx(height=1.0, grime=.5, seed=i, depth=hx * 1.6)
        for k, o in isl.items():
            K.paint(o, ctx, W.RULES_X)
            me = o.data
            me.color_attributes.active_color_name = 'Col'
            for a in ('pv', 'g'):
                if a in me.attributes:
                    me.attributes.remove(me.attributes[a])
            o.location += loc
            W.assign(o, W.M('foliage' if k == 'cap' else 'stone'))
            obs.append(o)
        if palms and rnd.random() < .75:
            _, ms = W.import_glb('palm_tree', loc + Vector((rnd.uniform(-.4, .4) * hx, 0, 0)), rnd.uniform(0, 6),
                                 rnd.uniform(.3, .42))
            obs += ms
    return obs


def backdrop(name, spots, seed, cam, fog, key, ambient=.45, gain=1.0, extra=()):
    """Create the poster's distant islands (kept for the posters) and export the same islands, pre-fogged and
    unlit, as assets/models/<name>-backdrop.glb so the live scene matches the poster."""
    obs = distant_islands(spots, seed=seed)
    bpy.context.view_layer.update()
    bd = W.prefog_copy(obs, cam.location, key, *fog, ambient=ambient, gain=gain)
    objs = [bd] + list(extra)
    root = W.empty(f'{name}_backdrop')
    for o in objs:
        o.parent = root
    size = W.export_glb(W.OUT_MODELS / f'{name}-backdrop.glb', [root] + objs, simplify=.004)
    tris = W.tri_count(objs)
    for o in objs:
        bpy.data.objects.remove(o, do_unlink=True)
    bpy.data.objects.remove(root, do_unlink=True)
    print(f'[backdrop] {name}-backdrop.glb {tris} tris {size / 1024:.0f} KB')
    return {'file': f'assets/models/{name}-backdrop.glb', 'tris': tris, 'bytes': size,
            'note': 'unlit (KHR_materials_unlit), colours already include the poster fog: render with '
                    'material.fog = false; M_Halo is alpha-blended (depthWrite false)'}


def moon(cam, through, dist=90, radius=3.2, lift=(0, 0, 0)):
    """Place an emissive moon disc + halo far behind `through` as seen from `cam` (per poster)."""
    m = bpy.data.objects.get('MOON_DISC')
    if m is None:
        m = K.ico('MOON_DISC', radius, sub=3, tag='stone')
        mm = bpy.data.materials.new('M_Moon')
        mm.use_nodes = True
        e = mm.node_tree.nodes.new('ShaderNodeEmission')
        e.inputs['Color'].default_value = (*W.lin('#eef2ff'), 1)
        e.inputs['Strength'].default_value = 4.0
        mm.node_tree.links.new(e.outputs[0], mm.node_tree.nodes['Material Output'].inputs['Surface'])
        W.assign(m, mm)
        h = K.ico('MOON_HALO', radius * 3.2, sub=3, tag='stone')
        mat = bpy.data.materials.new('M_Halo')
        mat.use_nodes = True
        nt = mat.node_tree
        nt.nodes.remove(nt.nodes['Principled BSDF'])
        em = nt.nodes.new('ShaderNodeEmission')
        em.inputs['Color'].default_value = (*W.lin('#9fb2e8'), 1)
        lw = nt.nodes.new('ShaderNodeLayerWeight')
        lw.inputs['Blend'].default_value = .5
        tr = nt.nodes.new('ShaderNodeBsdfTransparent')
        mx = nt.nodes.new('ShaderNodeMixShader')
        pw = nt.nodes.new('ShaderNodeMath'); pw.operation = 'POWER'; pw.inputs[1].default_value = 3.0
        inv = nt.nodes.new('ShaderNodeMath'); inv.operation = 'SUBTRACT'; inv.inputs[0].default_value = 1
        nt.links.new(lw.outputs['Facing'], inv.inputs[1])
        nt.links.new(inv.outputs[0], pw.inputs[0])
        mul = nt.nodes.new('ShaderNodeMath'); mul.operation = 'MULTIPLY'; mul.inputs[1].default_value = .55
        nt.links.new(pw.outputs[0], mul.inputs[0])
        nt.links.new(mul.outputs[0], mx.inputs[0])
        nt.links.new(tr.outputs[0], mx.inputs[1])
        nt.links.new(em.outputs[0], mx.inputs[2])
        nt.links.new(mx.outputs[0], nt.nodes['Material Output'].inputs['Surface'])
        h.data.materials.clear()
        h.data.materials.append(mat)
        h.parent = m
    d = (Vector(through) - cam.location).normalized()
    m.location = cam.location + d * dist + Vector(lift)


def render_posters(name, cam_d, cam_m, draft=False, samples=40, extra=None):
    out = []
    for cam, (w, h), tag, fit in ((cam_d, (1920, 1080), '16x9', 'HORIZONTAL'),
                                  (cam_m, (1080, 1920), '9x16', 'VERTICAL')):
        if draft:
            w, h = w // 2, h // 2
        W.frame(cam, w, h, fit)
        if extra:
            extra(tag)
        png = W.SCRATCH / f'{name}-{tag}.png'
        W.render(png, samples=12 if draft else samples)
        if draft:
            out.append(png)
            continue
        big = W.OUT_POSTERS / f'{name}-{tag}.webp'
        small = W.OUT_POSTERS / f'{name}-{tag}-{"960" if tag == "16x9" else "540"}.webp'
        kb, q = W.to_webp(png, big, 250, q0=92)
        kb2, q2 = W.to_webp(png, small, 110, q0=90, resize='50%')
        print(f'[poster] {big.name} {kb:.0f} KB q{q} · {small.name} {kb2:.0f} KB q{q2}')
        out.append(big)
    return out
