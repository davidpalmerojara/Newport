"""Diorama 1 · El umbral (hero). The game's arch, stepped temple and pillars on a floating terrace.

    /opt/bpy5/bin/python production/blender/aventura/build_hero.py [-- --posters] [--draft]

Writes assets/models/diorama-hero.glb (+ dioramas.json entry) and, with --posters,
assets/posters/hero-16x9.webp / hero-9x16.webp.
"""
import math
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import bpy  # noqa: E402
import world as W  # noqa: E402
from world import K  # noqa: E402

ARGS = sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else []
DRAFT = '--draft' in ARGS
W.reset()

# Metric re-layout of the original plate (old plate had Mara at 1.24x -> F = .78), shifted so the
# terrace centre is the origin (old y * F - DY).
F, DY = .78, 1.0
HX, HY = 4.3, 3.1


def P(x, y, z=0.0):
    return (x * F, y * F - DY, z)


isl = W.island('hero', HX, HY, depth=3.8, seed=4, wall=.8, courses=2)
temple, temple_m = W.import_glb('temple_stepped', P(.45, 3.80, -.06), -.18, .22 * F)
arch, arch_m = W.import_glb('ruin_arch', P(0, .05, -.02), .08, .84 * F)
pa, pa_m = W.import_glb('ruin_pillar_a', P(-3.65, 1.12, -.04), .37, .60 * F)
pb, pb_m = W.import_glb('ruin_pillar_b', P(3.85, 1.45, -.05), .55, .65 * F)
flora = []
for x, y, s, a in [(-3.08, -.68, 1.36, .65), (-2.7, 1.2, 1.1, 1.4), (3.05, -.52, 1.6, 0), (3.65, 1.1, 1.53, 1.9),
                   (.9, 1.45, .85, 1.25)]:
    flora.append(W.import_glb('fern', P(x, y, -.02), a, s * F))
flora.append(W.import_glb('heliconia', P(-4.6, .9, -.02), .4, .72))
flora.append(W.import_glb('monstera', P(4.7, .3, -.02), 2.4, .6))
flora.append(W.import_glb('bush_jungle', P(-3.6, 3.3, -.02), .3, .6))
flora.append(W.import_glb('bush_jungle', P(4.2, 3.6, -.02), 2.1, .5))
flora.append(W.import_glb('rock_mossy_a', P(2.6, -2.75, -.03), 1.1, .42))
flora.append(W.import_glb('rock_mossy_b', P(-4.3, -2.2, -.03), 2.6, .38))
vines = [W.import_glb('vine_hang', P(x, y, z), r, s) for x, y, z, r, s in
         [(-1.6, -.3, 3.35, .2, .55), (1.75, -.25, 3.25, 1.1, .45), (.35, -.35, 3.9, 2.0, .38)]]

# flagstone path from the arch to the front lip (where Mara leaps into the void)
path = []
import random  # noqa: E402
rnd = random.Random(12)
for i, (x, y) in enumerate([(.0, -1.55), (.4, -2.05), (-.05, -2.5), (.35, -2.95)]):
    w = rnd.uniform(.55, .75)
    path.append(K.box(f'flag{i}', (w, w * rnd.uniform(.75, .95), .08), loc=(x, y, .0), tag='stone_clean', bevel=.03,
                      segs=1, rot=(0, 0, rnd.uniform(-.4, .4)), res=.3, pv=rnd.random()))
pathob = K.join(path, 'path')


def tuft_area(r):
    x, y = r.uniform(-HX * .9, HX * .9), r.uniform(-HY * .9, HY * .9)
    if max(abs(x) / HX, abs(y) / HY) > .93:
        return None
    if abs(x) < 2.6 and y > -1.4:  # under the arch / temple
        return None
    if abs(x - .15) < .6 and y < -1.2:  # path
        return None
    return x, y


tuf = W.tufts('tufts', 70, tuft_area, seed=5)
roots = W.hanging_roots('roots', 9, HX, HY, seed=8, z0=-.8)
new = [isl['keel'], isl['wall'], isl['cap'], pathob, tuf, roots]
W.bake_and_finish(new, ctx=K.Ctx(height=1.5, grime=.5, seed=4.0, depth=3.6), samples=6 if DRAFT else 16)
W.assign(isl['keel'], W.M('stone'))
W.assign(isl['wall'], W.M('stone'))
W.assign(pathob, W.M('stone'))
W.assign(isl['cap'], W.M('foliage'))
W.assign(tuf, W.M('foliage'))
W.assign(roots, W.M('foliage'))

# ---------------------------------------------------------------- anchors (Blender coords; manifest gives three.js)
stairs = (.22, 1.70 - DY, .525)   # a tread of the temple's central stair, Mara's start
anchors = {
    'MARA_stairs': stairs,
    'MARA_terrace': (.15, -1.5, 0),
    'LOOK_pillarL': (-2.2, -.6, 0), 'LOOK_pillarR': (2.1, -.5, 0), 'LOOK_temple': (.25, .0, 0),
    'LEDGE_front': (.3, -3.0, 0),
}
anc_obs = [W.empty(k, v) for k, v in anchors.items()]
cam_d = W.camera_t('CAM_desktop', (6.0, -18.5, 6.6), (-2.2, .2, 1.0), 50)
cam_m = W.camera_t('CAM_mobile', (5.0, -22.5, 6.6), (.3, -.3, 3.6), 50)

# ---------------------------------------------------------------- export
geo = [o for o in bpy.context.scene.objects if o.type == 'MESH']
tris = W.tri_count(geo)
merged = W.merge_by_material(geo, prefix='')
root = W.empty('diorama_hero')
for o in list(merged.values()) + anc_obs:
    o.parent = root
size = W.export_glb(W.OUT_MODELS / 'diorama-hero.glb', [root, *merged.values(), *anc_obs], simplify=.0008)
print(f'[hero] {tris} tris, {size / 1024:.0f} KB')

LIGHT = {
    'key': {'type': 'directional', 'color': '#ffd3a1', 'intensity': 3.2, 'from': W.to_three((-.55, -.62, .62))},
    'fill': {'type': 'hemisphere', 'sky': '#8fb6e8', 'ground': '#2a3a2c', 'intensity': .55},
    'rim': {'type': 'directional', 'color': '#9cc7ff', 'intensity': 1.1, 'from': W.to_three((.7, .8, .5))},
}
BG = {'top': '#0e1316', 'bottom': '#1b2226', 'glow': '#6b4a2a', 'fog': '#182025', 'fogNear': 18, 'fogFar': 60}
W.write_manifest('hero', {
    'file': 'assets/models/diorama-hero.glb', 'tris': tris, 'bytes': size,
    'origin': 'centre of the walkable terrace at floor level; front faces +Z',
    'extent': {'x': [-HX, HX], 'z': [-HY, HY], 'keelDepth': 3.6},
    'anchors': {k: W.to_three(v) for k, v in anchors.items()},
    'cameras': {'desktop16x9': W.cam_record(cam_d, 16 / 9), 'mobile9x16': W.cam_record(cam_m, 9 / 16)},
    'light': LIGHT, 'background': BG,
})


# ---------------------------------------------------------------- backdrop: the poster's far islands, exported
import posters as P  # noqa: E402
BD = P.backdrop('hero', [(-34, 52, -2, 2.2), (24, 34, -4, 2.0), (36, 60, 7, 3.0), (-8, 70, -9, 2.6)], 2, cam_d, ('#172025', 21, .045, .8), (-.55, -.62, .62),
                ambient=0.45, extra=())
W.update_manifest('hero', backdrop=BD)
W.update_manifest('hero', background={'glow': W.glow_record(*('#5a3f26', (.66, .58), .55))})

if '--posters' not in ARGS:
    sys.exit(0)

# ---------------------------------------------------------------- poster dressing (not exported)
import posters as P  # noqa: E402

mroot, arm = W.mara((.3, stairs[1], stairs[2]), -.25, dict(W.POSES['stand'], **{'Head': (W.V(0, -.25, 1), -.5), 'Neck': W.V(.05, -.1, 1),
                                                         'UpperArm.R': W.V(-.25, -.1, -1),
                                                         'LowerArm.R': W.V(-.05, -.5, -.8)}))
P.hero_lighting()
P.render_posters('hero', cam_d, cam_m, draft=DRAFT)
