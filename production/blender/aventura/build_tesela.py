"""Diorama 3 · La plataforma de Tesela. A small glazed shrine arch over a reflecting pool, on a floating
island in the same world; the paving is a quadtree of ceramic tiles (Tesela's adaptive image blocks).

    /opt/bpy5/bin/python production/blender/aventura/build_tesela.py [-- --posters] [--draft] [--photo]

Writes assets/models/diorama-tesela.glb (+ dioramas.json entry); --posters: assets/posters/tesela-*.webp;
--photo: the photo Mara takes (CAM_photo) as assets/posters/tesela-photo.webp + a lossless PNG in $ARTE_SCRATCH.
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
rnd = random.Random(21)

HX, HY = 3.7, 3.0
isl = W.island('tesela', HX, HY, depth=3.4, seed=9, wall=.7, courses=2)

# ---------------------------------------------------------------- the shrine arch (glazed)
AY = 1.15            # arch plane (y)
SPRING = 1.85        # springing height
R1, R2, DEP = .92, 1.42, .52
arch_parts = []
for i, sx in enumerate((-1, 1)):
    x = sx * (R1 + R2) / 2
    z = .0
    for k, h in enumerate((.62, .6, .63)):
        w = (R2 - R1) * (1.02 - .03 * k)
        b = K.box(f'pier{i}{k}', (w, DEP * (1 - .02 * k), h - .025), loc=(x + rnd.uniform(-.02, .02), AY, z + h / 2),
                  tag='stone', bevel=.045, segs=2, res=0, rot=(0, 0, rnd.uniform(-.03, .03)))
        arch_parts.append(b)
        z += h
NV = 9
for k in range(NV):
    gap = .012
    a0 = math.pi * k / NV + gap
    a1 = math.pi * (k + 1) / NV - gap
    out = R2 + (.1 if k == NV // 2 else 0)
    cs = []
    for yy in (AY - DEP / 2 - (.04 if k == NV // 2 else 0), AY + DEP / 2):
        for (r, a) in ((R1, a0), (out, a0), (out, a1), (R1, a1)):
            cs.append((math.cos(a) * r, yy, SPRING + math.sin(a) * r))
    arch_parts.append(K.hull_box(f'vous{k}', cs, tag='stone', bevel=.025, segs=1, res=0))
import time  # noqa: E402
_t = time.time()
# adaptive blocks: big calm tiles on the piers, small detailed tiles on the voussoirs (like Tesela's encoder)
for o in arch_parts:
    small = o.name.startswith('vous')
    W.glaze_tiles(o, cell=.1 if small else .2, inset=.006, depth=.004, grout='#7a6270', lo=-1.5, hi=1.5, axis=0,
                  seed=3)
arch = K.join(arch_parts, 'arch')
print(f'[tesela] glaze {time.time() - _t:.1f}s')
# plinths in the game's mossy limestone
plinths = [K.box(f'plinth{i}', (.82, .74, .22), loc=(sx * (R1 + R2) / 2, AY, -.06), tag='stone', bevel=.04, segs=2,
                 res=.3) for i, sx in enumerate((-1, 1))]
plinth = K.join(plinths, 'plinth')

# ---------------------------------------------------------------- reflecting pool (raised basin)
PX, PY, PW, PD = .0, -.35, 2.5, 1.25
curb = []
for (cx, cy, w, d) in ((PX, PY - PD / 2, PW + .3, .15), (PX, PY + PD / 2, PW + .3, .15),
                       (PX - PW / 2, PY, .15, PD), (PX + PW / 2, PY, .15, PD)):
    curb.append(K.box('curb', (w, d, .26), loc=(cx, cy, .08), tag='stone_clean', bevel=.03, segs=2, res=.3))
curbob = K.join(curb, 'curb')
basin = K.box('basin', (PW, PD, .05), loc=(PX, PY, -.02), tag='stone', bevel=0, res=0)
W.solid(basin, '#123c40')
water = W.link(bpy.data.objects.new('WATER', bpy.data.meshes.new('WATER')))
hw, hd = PW / 2 - .07, PD / 2 - .07
water.data.from_pydata([(PX - hw, PY - hd, .17), (PX + hw, PY - hd, .17), (PX + hw, PY + hd, .17),
                        (PX - hw, PY + hd, .17)], [], [(0, 1, 2, 3)])
W.solid(water, '#0d5a63')
pads = []
for i, (x, y, r) in enumerate(((-.7, -.55, .16), (-.45, -.2, .11), (.75, -.05, .14), (.95, -.5, .1))):
    pad = W.props_disc = K.lathe(f'pad{i}', [(.0, 0), (r, 0), (r, .012), (0, .012)], segs=18, tag='leaf',
                                  loc=(x, y, .168))
    pads.append(pad)
lotus = K.ico('lotus', .06, loc=(-.68, -.53, .2), sub=1, tag='flower_white', scale=(1, 1, .6))
padob = K.join(pads + [lotus], 'pads')

# ---------------------------------------------------------------- quadtree paving (Tesela blocks)
def blocked(x0, y0, x1, y1):
    rects = [(PX - PW / 2 - .2, PY - PD / 2 - .2, PX + PW / 2 + .2, PY + PD / 2 + .2),
             (-R2 - .05, AY - .5, -R1 + .05, AY + .5), (R1 - .05, AY - .5, R2 + .05, AY + .5)]
    for (a, b, c, d) in rects:
        if x0 < c and x1 > a and y0 < d and y1 > b:
            return True
    return False


def inside(x, y):
    return max(abs(x) / (HX - .35), abs(y) / (HY - .35)) < 1 and (x * x) / (HX - .3) ** 2 + (y * y) / (HY - .3) ** 2 < 1.25


def near_detail(cx, cy, s):
    d_pool = max(abs(cx - PX) - PW / 2, abs(cy - PY) - PD / 2)
    d_arch = math.hypot(cx, cy - AY) - 1.0
    return min(d_pool, d_arch) < s * 1.2


tiles = []


def quad(x0, y0, s, depth=0):
    cx, cy = x0 + s / 2, y0 + s / 2
    corners = [(x0, y0), (x0 + s, y0), (x0, y0 + s), (x0 + s, y0 + s)]
    full_in = all(inside(*c) for c in corners)
    any_in = any(inside(*c) for c in corners) or inside(cx, cy)
    if not any_in:
        return
    blk = blocked(x0, y0, x0 + s, y0 + s)
    if s > .2 and (blk or not full_in or near_detail(cx, cy, s) or rnd.random() < .22 * (s > .45)):
        h = s / 2
        for dx in (0, h):
            for dy in (0, h):
                quad(x0 + dx, y0 + dy, h, depth + 1)
        return
    if blk or not full_in:
        return
    tiles.append((cx, cy, s))


S0 = .8
for i in range(-5, 5):
    for j in range(-4, 4):
        quad(i * S0, j * S0, S0)
peach, lilac, cream = W.srgb(W.PAL['peach']), W.srgb(W.PAL['lilac']), W.srgb('#c9b08c')
pav = []
for k, (cx, cy, s) in enumerate(tiles):
    t = K.clamp01((cx + 3) / 6 + rnd.uniform(-.12, .12))
    sat = {0.8: .08, 0.4: .3, 0.2: .62, 0.1: .9}.get(round(s, 2), .5)
    col = K.mixc(cream, K.mixc(peach, lilac, round(t * 5) / 5), sat * rnd.uniform(.7, 1.1))
    g = .022 if s > .15 else .016
    b = K.box(f'tile{k}', (s - g, s - g, .05), loc=(cx, cy, .0), tag='stone', bevel=min(.018, s * .08), segs=1,
              res=0, pv=rnd.random())
    W.custom_paint(b, lambda co, n, p, c=col: K.mulc(c, .97 + .06 * K.fbm(co * 6, 1, 3)) if n.z > .5 else K.mulc(c, .8))
    pav.append(b)
paving = K.join(pav, 'paving')
bed_pts = []
bed = K.box('bed', (2 * HX - .6, 2 * HY - .6, .03), loc=(0, 0, -.02), tag='stone', bevel=0, res=0)
W.solid(bed, '#4b3f4a')
print(f'[tesela] {len(tiles)} paving tiles')

# ---------------------------------------------------------------- vegetation + moss on the arch
flora = [W.import_glb('monstera', (-2.55, 1.45, -.02), .5, .62), W.import_glb('heliconia', (2.65, 1.25, -.02), 2.6, .78),
         W.import_glb('fern', (-1.55, .2, .02), .6, .55), W.import_glb('fern', (1.75, -1.3, .02), 2.2, .5),
         W.import_glb('fern', (2.4, .1, .02), 1.2, .6), W.import_glb('palm_tree', (2.7, 2.2, -.02), 3.6, .52),
         W.import_glb('bush_jungle', (-2.9, -.2, -.02), 1.0, .5), W.import_glb('rock_mossy_a', (-2.2, 2.3, -.02), .4, .5)]
vines = [W.import_glb('vine_hang', (x, AY - .1, z), r, s) for x, z, r, s in
         ((-.75, 3.05, .3, .32), (.55, 3.2, 1.4, .26), (1.15, 2.75, 2.1, .22))]
moss = []
for k in range(7):
    a = math.radians(35 + k * 18 + rnd.uniform(-6, 6))
    r = R2 + .02
    c = K.ico(f'moss{k}', rnd.uniform(.12, .2), loc=(math.cos(a) * r * .97, AY + rnd.uniform(-.15, .15),
                                                    SPRING + math.sin(a) * r * .97), sub=2, tag='moss',
              scale=(1.4, 1.2, .6))
    K.displace(c, .03, 8, seed=k)
    moss.append(c)
moss += K.moss_strands('mstr', [(math.cos(math.radians(a)) * 1.2, AY - .28, SPRING + math.sin(math.radians(a)) * 1.2 - .1)
                                for a in (58, 70, 112, 125, 133)], lengths=(.25, .6), seed=4)
mossob = K.join(moss, 'moss')


def tuft_area(r):
    x, y = r.uniform(-HX, HX), r.uniform(-HY, HY)
    m = max(abs(x) / HX, abs(y) / HY)
    if .78 < m < .95:
        return x, y
    return None


tuf = W.tufts('tufts', 55, tuft_area, seed=9)
roots = W.hanging_roots('roots', 8, HX, HY, seed=3, z0=-.7)

new = [isl['keel'], isl['wall'], isl['cap'], plinth, curbob, tuf, roots, mossob, padob]
ctx = K.Ctx(height=1.5, grime=.5, seed=9.0, depth=3.4)
for o in new:
    K.paint(o, ctx, W.RULES_X)
painted = [arch, paving, bed, basin, water]
K.bake_ao(new + painted[:-1], dist=.7, samples=6 if DRAFT else 14, ground=False)
for o in new + painted[:-1]:
    K.finalize(o, ctx, ao_strength=.65)
W.assign(water, W.M('water'))
for o in (isl['keel'], isl['wall'], plinth, curbob, bed, basin):
    W.assign(o, W.M('stone'))
for o in (isl['cap'], tuf, roots, mossob, padob):
    W.assign(o, W.M('foliage'))
W.assign(arch, W.M('glaze'))
W.assign(paving, W.M('stone'))

# ---------------------------------------------------------------- anchors + cameras
MARA = Vector((-1.05, -2.35, .025))
TARGET = Vector((.0, AY, 1.35))
face = math.atan2(TARGET.x - MARA.x, -(TARGET.y - MARA.y))
anchors = {
    'MARA_photo': tuple(MARA), 'LIANA_land': (-2.55, -.9, .0), 'LIANA_anchor': (-2.55, -.9, 9.5),
    'PHOTO_target': tuple(TARGET), 'ARCH_center': (0, AY, SPRING), 'POOL_center': (PX, PY, .17),
}
anc_obs = [W.empty(k, v) for k, v in anchors.items()]
eye = MARA + Vector((math.sin(face) * -.08, math.cos(face) * .08, 1.56))
cam_photo = W.camera_t('CAM_photo', tuple(eye), tuple(TARGET + Vector((0, 0, -.05))), 20)
cam_d = W.camera_t('CAM_desktop', (5.6, -15.8, 5.6), (-1.9, .2, .9), 50)
cam_m = W.camera_t('CAM_mobile', (4.4, -17.5, 5.4), (.1, -.2, 3.0), 50)

geo = [o for o in bpy.context.scene.objects if o.type == 'MESH']
tris = W.tri_count(geo)
merged = W.merge_by_material(geo)
root = W.empty('diorama_tesela')
for o in list(merged.values()) + anc_obs:
    o.parent = root
size = W.export_glb(W.OUT_MODELS / 'diorama-tesela.glb', [root, *merged.values(), *anc_obs], simplify=.0012)
print(f'[tesela] {tris} tris, {size / 1024:.0f} KB')
W.write_manifest('tesela', {
    'file': 'assets/models/diorama-tesela.glb', 'tris': tris, 'bytes': size,
    'origin': 'centre of the walkable top at floor level; front faces +Z',
    'extent': {'x': [-HX, HX], 'z': [-HY, HY], 'keelDepth': 3.4},
    'anchors': {k: W.to_three(v) for k, v in anchors.items()},
    'maraFacingYawRad': round(face, 3),
    'cameras': {'desktop16x9': W.cam_record(cam_d, 16 / 9), 'mobile9x16': W.cam_record(cam_m, 9 / 16),
                'photo3x2': W.cam_record(cam_photo, 3 / 2)},
    'light': {'key': {'type': 'directional', 'color': '#ffc58a', 'intensity': 3.0, 'from': W.to_three((-.75, -.35, .45))},
              'fill': {'type': 'hemisphere', 'sky': '#c9a8ff', 'ground': '#3a2e2a', 'intensity': .6},
              'rim': {'type': 'directional', 'color': '#ffb08a', 'intensity': 1.4, 'from': W.to_three((.5, .9, .35))}},
    'background': {'top': '#2a2547', 'bottom': '#e59c78', 'horizon': '#a8789a', 'fog': '#b98597', 'fogNear': 16,
                   'fogFar': 70},
    'materials': {'M_Glaze': 'glazed ceramic: roughness .3, add clearcoat 1 / clearcoatRoughness .1 if using '
                             'MeshPhysicalMaterial', 'M_Water': 'replace with a reflective water (Reflector or '
                             'env-mapped glossy); base #0d5a63'},
})

if '--posters' not in ARGS and '--photo' not in ARGS:
    sys.exit(0)

# ---------------------------------------------------------------- poster dressing
import posters as P  # noqa: E402
import props as PR  # noqa: E402

m_root, arm = W.mara(tuple(MARA), face, dict(W.POSES['aim']))
hr, hl = W.bone_world(arm, 'Hand.R', 'tail'), W.bone_world(arm, 'Hand.L', 'tail')
head = W.bone_world(arm, 'Head', 'head')
cam_root, _, _ = PR.build_camera('pcam')
fwd = Vector((math.sin(face), -math.cos(face), 0)) * -1
fwd = (TARGET - head).normalized()
mid = (hr + hl) / 2
cam_root.location = head + fwd * .17 + Vector((0, 0, .02))
cam_root.rotation_euler = (0, 0, math.atan2(fwd.x, -fwd.y))
P.tesela_lighting()
P.distant_islands([(-34, 50, -6, 2.3), (26, 40, -5, 2.0), (40, 70, 9, 3.2)], seed=5)
hidden = [m_root, cam_root] + list(m_root.children_recursive) + list(cam_root.children_recursive)
if '--photo' in ARGS:
    for o in hidden:
        o.hide_render = True
    W.frame(cam_photo, 1500, 1000, 'HORIZONTAL')
    png = W.render(W.SCRATCH / 'tesela-photo.png', samples=24 if DRAFT else 96)
    if not DRAFT:
        kb, q = W.to_webp(png, W.OUT_POSTERS / 'tesela-photo.webp', 200)
        print(f'[photo] tesela-photo.webp {kb:.0f} KB q{q}')
    for o in hidden:
        o.hide_render = False
if '--posters' in ARGS:
    P.render_posters('tesela', cam_d, cam_m, draft=DRAFT)
