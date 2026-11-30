"""Diorama 5 · Cierre / contacto. A calm, smaller island where the hero's arch returns alone — the same
silhouette, now backlit by the moon — with a flagstone path leading under it and one warm lantern by the
path (the light of "let's talk"). Closes the circle opened by the hero.

    /opt/bpy5/bin/python production/blender/aventura/build_closing.py [-- --posters] [--draft]
"""
import math
import random
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import bpy  # noqa: E402
from mathutils import Vector  # noqa: E402
import world as W  # noqa: E402
from world import K  # noqa: E402

ARGS = sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else []
DRAFT = '--draft' in ARGS
W.reset()
rnd = random.Random(41)

HX, HY = 3.6, 2.4
isl = W.island('cierre', HX, HY, depth=3.2, seed=21, wall=.6, courses=2)
AY = .75
arch, arch_m = W.import_glb('ruin_arch', (0, AY, -.02), .0, .655)   # same scale as the hero's arch
flora = [W.import_glb('fern', (-2.5, .4, -.02), .3, .62), W.import_glb('fern', (2.45, .9, -.02), 2.0, .55),
         W.import_glb('heliconia', (-2.9, 1.25, -.02), .7, .6), W.import_glb('monstera', (2.85, 1.35, -.02), 4.1, .5),
         W.import_glb('rock_mossy_a', (1.9, -1.35, -.03), 2.0, .42), W.import_glb('fern', (-1.6, -1.35, -.02), 1.1, .45)]
vines = [W.import_glb('vine_hang', (x, AY - .2, z), r, s) for x, z, r, s in ((-1.1, 3.35, .4, .5), (1.3, 3.2, 1.7, .42))]

path = []
pts = [(.05, -1.95), (-.15, -1.45), (.1, -.95), (-.05, -.45), (.05, .05), (0, .6)]
for i, (x, y) in enumerate(pts):
    w = rnd.uniform(.5, .66)
    path.append(K.box(f'flag{i}', (w, w * rnd.uniform(.7, .9), .07), loc=(x, y, .0), tag='stone_clean', bevel=.03, segs=1,
                      rot=(0, 0, rnd.uniform(-.5, .5)), res=.3, pv=rnd.random()))
pathob = K.join(path, 'path')

# lantern post by the path (the warm "contact" light)
LP = Vector((.85, -.85, 0))
post = K.tube('lpost', [(LP.x, LP.y, -.02), (LP.x + .02, LP.y, .9), (LP.x, LP.y, 1.75)], [.06, .052, .045], sides=8,
              tag='bark')
arm_ = K.tube('larm', [(LP.x, LP.y, 1.68), (LP.x - .18, LP.y - .02, 1.74), (LP.x - .34, LP.y - .04, 1.7)], .025,
              sides=6, tag='bark')
LANT = Vector((LP.x - .34, LP.y - .04, 1.42))
chain = K.tube('chain', [LANT + Vector((0, 0, .28)), LANT + Vector((0, 0, .16))], .006, sides=4, tag='stone')
import props as PR  # noqa: E402
cage_parts, glow = PR.build_lantern('lantern', tuple(LANT))
cage = K.join(cage_parts, 'lantern')
W.solid(chain, '#c9a066')


def tuft_area(r):
    x, y = r.uniform(-HX, HX), r.uniform(-HY, HY)
    if max(abs(x) / HX, abs(y) / HY) > .93 or abs(x) < .55:
        return None
    return x, y


tuf = W.tufts('tufts', 75, tuft_area, seed=21)
roots = W.hanging_roots('roots', 8, HX, HY, seed=6, z0=-.6)
new = [isl['keel'], isl['wall'], isl['cap'], pathob, post, arm_, tuf, roots]
ctx = K.Ctx(height=1.2, grime=.5, seed=21.0, depth=3.2)
for o in new:
    K.paint(o, ctx, W.RULES_X)
K.bake_ao(new + [chain, cage], dist=.7, samples=6 if DRAFT else 14, ground=False)
for o in new + [chain, cage]:
    K.finalize(o, ctx, ao_strength=.65)
for o in (isl['keel'], isl['wall'], pathob):
    W.assign(o, W.M('stone'))
for o in (isl['cap'], tuf, roots):
    W.assign(o, W.M('foliage'))
for o in (post, arm_):
    W.assign(o, W.M('wood'))
for o in (chain, cage):
    W.assign(o, W.M('metal'))
W.assign(glow, W.M('lamp'))

fire = [(rnd.uniform(-2.8, 2.8), rnd.uniform(-1.8, 1.6), rnd.uniform(.4, 2.6)) for _ in range(10)]
anchors = {'MARA_arrive': (.05, -1.95, .035), 'MARA_under_arch': (0, AY - .1, .02), 'LANTERN': tuple(LANT),
           'ARCH_center': (0, AY, 2.0)}
anc_obs = [W.empty(k, v) for k, v in anchors.items()]
cam_d = W.camera_t('CAM_desktop', (4.6, -16.5, 4.8), (-1.9, .3, 1.35), 50)
cam_m = W.camera_t('CAM_mobile', (3.2, -18.5, 4.6), (0, .2, 3.4), 50)

geo = [o for o in bpy.context.scene.objects if o.type == 'MESH']
tris = W.tri_count(geo)
merged = W.merge_by_material(geo)
root = W.empty('diorama_closing')
for o in list(merged.values()) + anc_obs:
    o.parent = root
size = W.export_glb(W.OUT_MODELS / 'diorama-closing.glb', [root, *merged.values(), *anc_obs], simplify=.0008)
print(f'[closing] {tris} tris, {size / 1024:.0f} KB')
W.write_manifest('closing', {
    'file': 'assets/models/diorama-closing.glb', 'tris': tris, 'bytes': size,
    'origin': 'centre of the walkable top at floor level; front faces +Z',
    'extent': {'x': [-HX, HX], 'z': [-HY, HY], 'keelDepth': 3.2},
    'anchors': {k: W.to_three(v) for k, v in anchors.items()},
    'fireflies': [W.to_three(p) for p in fire],
    'cameras': {'desktop16x9': W.cam_record(cam_d, 16 / 9), 'mobile9x16': W.cam_record(cam_m, 9 / 16)},
    'light': {'moon': {'type': 'directional', 'color': '#b8c8ff', 'intensity': 1.6, 'from': W.to_three((.15, .95, .35))},
              'lantern': {'type': 'point', 'color': '#ffb867', 'intensity': '~8 cd, decay 2', 'at': 'LANTERN'},
              'fill': {'type': 'hemisphere', 'sky': '#5a6fa8', 'ground': '#141820', 'intensity': .45}},
    'background': {'top': '#070b16', 'bottom': '#1f2b48', 'horizon': '#2a3558', 'moon': '#c8d4ff', 'fog': '#18213a',
                   'fogNear': 16, 'fogFar': 60},
})


# ---------------------------------------------------------------- backdrop: the poster's far islands, exported
import posters as P  # noqa: E402
BD = P.backdrop('closing', [(-28, 44, 2, 2.2), (30, 50, -4, 2.6)], 12, cam_d, ('#18213a', 16, .04, .8), (.15, .95, .35),
                ambient=0.45, extra=W.moon_and_halo(cam_d.location, (0, AY, 2.25)))
W.update_manifest('closing', backdrop=BD)
W.update_manifest('closing', light={
    'fill': {'type': 'hemisphere', 'sky': '#5a6fa8', 'ground': '#141820', 'intensity': .75},
    'front': {'type': 'directional', 'color': '#7f93cc', 'intensity': 1.1, 'from': W.to_three((-.65, -.6, .45))}})

if '--posters' not in ARGS:
    sys.exit(0)

import posters as P  # noqa: E402

for i, p in enumerate(fire):
    f = K.ico(f'firefly{i}', .018, loc=p, sub=1, tag='stone')
    W.assign(f, W.flat_mat('M_Firefly', '#ffd77a', emission='#ffc85a', strength=25))
W.mara((-.3, AY - .45, .035), math.radians(-8), dict(W.POSES['wave']))
P.closing_lighting()
W.point('LANTERN_LIGHT', tuple(LANT), '#ffb867', 120, .05)
P.render_posters('closing', cam_d, cam_m, draft=DRAFT,
                 extra=lambda tag: P.moon(cam_d if tag == '16x9' else cam_m, (0, AY, 2.25)))
