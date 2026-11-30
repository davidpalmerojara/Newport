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
            W.import_glb('palm_tree', loc + Vector((rnd.uniform(-.4, .4) * hx, 0, 0)), rnd.uniform(0, 6),
                         rnd.uniform(.3, .42))
    return obs


def render_posters(name, cam_d, cam_m, draft=False, samples=56, extra=None):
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
        kb, q = W.to_webp(png, big, 250)
        kb2, q2 = W.to_webp(png, small, 110, resize='50%')
        print(f'[poster] {big.name} {kb:.0f} KB q{q} · {small.name} {kb2:.0f} KB q{q2}')
        out.append(big)
    return out
