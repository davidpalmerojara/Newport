"""Diorama 4 · El taller. A warm personal corner on a floating platform of the same world: a plank deck,
a thick wooden desk resting on two of the game's stone blocks, the stool, the laptop, a brass lamp,
plants, a pergola with a hanging lantern and a few personal objects (maps, journals, a Tesela coaster,
a Mara Vey relic). Blue hour outside, lamplight inside.

    /opt/bpy5/bin/python production/blender/aventura/build_workspace.py [-- --posters] [--draft]

The desk props (laptop, stool, lamp) are NOT baked into diorama-workspace.glb: the scene loads
laptop.glb / stool.glb / lamp.glb and places them at the LAPTOP / STOOL / LAMP anchors, so the lid can
close and Mara can sit. Desk items (mug, books, map) are baked in.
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
rnd = random.Random(31)

HX, HY = 3.3, 2.6
isl = W.island('taller', HX, HY, depth=3.0, seed=14, wall=.7, courses=2)

# ---------------------------------------------------------------- plank deck
DX0, DX1, DY0, DY1 = -2.5, 1.9, -1.7, 1.75
planks = []
y = DY0
k = 0
while y < DY1 - .05:
    w = .19 + rnd.uniform(-.015, .015)
    x0 = DX0 + rnd.uniform(-.06, .06)
    x1 = DX1 + rnd.uniform(-.06, .06)
    planks.append(K.box(f'plank{k}', (x1 - x0, w - .018, .06), loc=((x0 + x1) / 2, y + w / 2, .0), tag='wood',
                        bevel=.012, segs=1, res=.5, pv=rnd.random(), rot=(0, 0, rnd.uniform(-.006, .006))))
    y += w
    k += 1
joists = [K.box(f'joist{i}', (.12, DY1 - DY0 + .1, .1), loc=(x, (DY0 + DY1) / 2, -.08), tag='wood_dark', bevel=.01,
                segs=1, res=.6) for i, x in enumerate((DX0 + .2, -.3, DX1 - .2))]
deck = K.join(planks + joists, 'deck')

# ---------------------------------------------------------------- desk: wooden slab on two game stone blocks
DESK = Vector((-.35, .75, 0))   # desk centre on the deck; Mara sits on its -Y side facing +Y
TOPZ = .74
top = K.box('desk_top', (1.5, .72, .075), loc=(DESK.x, DESK.y, TOPZ - .0375), tag='wood', bevel=.018, segs=2, res=.3)
desk_items = []
legs = [W.import_glb('stone_block', (DESK.x + sx * .52, DESK.y, .03), rnd.uniform(-.08, .08), 1.0)
        for sx in (-1, 1)]
for root, ms in legs:
    root.scale = (.55, .58, (TOPZ - .105) / 1.08)
shelf = K.box('desk_shelf', (1.2, .5, .04), loc=(DESK.x, DESK.y + .05, .24), tag='wood_dark', bevel=.01, segs=1, res=.4)

# personal objects on the desk (baked into the diorama)
import props as PR  # noqa: E402
items = PR.build_desk_items('desk')
it_root = W.empty('desk_items', (DESK.x + .05, DESK.y + .02, TOPZ))
for o in items:
    o.parent = it_root
it_root.rotation_euler.z = .05
# a stack of journals on the lower shelf + a rolled map leaning on the desk
rolls = [K.tube(f'roll{i}', [(DESK.x - .78, DESK.y - .3 + i * .09, .05), (DESK.x - .7, DESK.y - .22 + i * .09, .95)], .035,
                sides=10, tag='stone') for i in range(2)]
for r_ in rolls:
    W.custom_paint(r_, lambda co, n, p: K.mixc(W.srgb('#e8d9b5'), W.srgb('#b89a6a'), .3 + .3 * K.fbm(co * 20, 1, 2)))
books = []
for i in range(4):
    b = K.box(f'shelfbook{i}', (.05, .24, .3 - i * .03), loc=(DESK.x + .2 + i * .055, DESK.y + .05, .26 + (.3 - i * .03) / 2),
              tag='stone', bevel=.006, segs=1, res=0, rot=(0, rnd.uniform(-.05, .05), 0))
    W.solid(b, ('#7a4524', '#2f6f66', '#a3121f', '#26325e')[i], .08, i)
    books.append(b)

# woven rug under the desk (Mara's colours: scarf red, teal, jacket sand)
RUG_W, RUG_D = 1.9, 1.35
stripes = ('#5b321b', '#a3121f', '#e6c68a', '#2f6f66', '#e6c68a', '#2f6f66', '#e6c68a', '#a3121f', '#5b321b')
rug_parts = []
for i, c in enumerate(stripes):
    d = RUG_D / len(stripes)
    st = K.box(f'rug{i}', (RUG_W, d, .012), loc=(DESK.x, DESK.y - .45 - RUG_D / 2 + d * (i + .5), .035), tag='stone',
               bevel=0, res=0)
    W.solid(st, c, .05, i)
    rug_parts.append(st)
rug = K.join(rug_parts, 'rug')

# ---------------------------------------------------------------- pergola + hanging lantern
posts = []
for i, (x, y) in enumerate(((-2.2, 1.45), (1.6, 1.45))):
    posts.append(K.tube(f'post{i}', [(x, y, -.02), (x + .01, y, 1.4), (x, y + .01, 2.65)], [.075, .07, .065], sides=8,
                        tag='bark', pv=rnd.random()))
beam = K.tube('beam', [(-2.45, 1.45, 2.6), (-.3, 1.42, 2.66), (1.85, 1.45, 2.6)], .07, sides=8, tag='bark')
rafters = [K.box(f'rafter{i}', (.08, 1.3, .07), loc=(x, 1.0, 2.7), tag='wood_dark', bevel=.01, segs=1, res=.5,
                 rot=(math.radians(-8), 0, 0)) for i, x in enumerate((-1.8, -.8, .2, 1.2))]
LANT = Vector((-1.15, .95, 2.05))
chain = K.tube('chain', [LANT + Vector((0, 0, .62)), LANT + Vector((0, 0, .2))], .006, sides=4, tag='stone')
import props as PR  # noqa: E402
cage_parts, glow = PR.build_lantern('lantern', tuple(LANT))
cage = K.join(cage_parts, 'lantern')
W.solid(chain, '#c9a066')
W.assign(glow, W.M('lamp'))

# ---------------------------------------------------------------- plants, ruin fragment, relic
flora = [W.import_glb('monstera', (1.35, 1.25, .03), 3.6, .55), W.import_glb('fern', (-2.55, -1.2, .03), .4, .55),
         W.import_glb('heliconia', (2.55, .3, -.02), 2.2, .62), W.import_glb('bush_jungle', (2.45, 1.6, -.02), 1.0, .5),
         W.import_glb('fern', (2.6, -1.1, -.02), 1.9, .5), W.import_glb('palm_tree', (-2.75, 1.85, -.02), 1.2, .4)]
pots = []
for i, (x, y, r) in enumerate(((-1.75, -.95, .17), (1.05, -1.25, .13))):
    pot = K.lathe(f'pot{i}', [(r * .7, 0), (r, .02), (r * 1.05, r * 1.6), (r * 1.18, r * 1.75), (r * 1.1, r * 1.8),
                             (r * .9, r * 1.7)], segs=18, tag='stone', loc=(x, y, .03), cap_top=False)
    W.custom_paint(pot, lambda co, n, p: K.mixc(W.srgb('#b4643c'), W.srgb('#d08a5a'), .4 + .4 * K.fbm(co * 9, 2, 1)))
    pots.append(pot)
    W.import_glb('fern' if i == 0 else 'heliconia', (x, y, .03 + r * 1.55), rnd.uniform(0, 6), .42 if i == 0 else .32)
ruin = W.import_glb('ruin_pillar_b', (-2.6, .55, -.03), 2.4, .42)
relic = W.import_glb('relic_block', (1.55, -.35, .03), .5, .38)
crate = W.import_glb('crate', (1.6, .55, .03), .2, .5)

new = [isl['keel'], isl['wall'], isl['cap'], deck, top, shelf, beam] + posts + rafters
tuf = W.tufts('tufts', 40, lambda r: (lambda x, y: (x, y) if (not (DX0 - .1 < x < DX1 + .1 and DY0 - .1 < y < DY1 + .1)
                                                       and max(abs(x) / HX, abs(y) / HY) < .93) else None)(
    r.uniform(-HX, HX), r.uniform(-HY, HY)), seed=14)
roots = W.hanging_roots('roots', 7, HX, HY, seed=11, z0=-.7)
new += [tuf, roots]
ctx = K.Ctx(height=1.2, grime=.5, seed=14.0, depth=3.0)
for o in new:
    K.paint(o, ctx, W.RULES_X)
painted = items + rolls + books + pots + [chain, cage, rug]
K.bake_ao(new + painted, dist=.6, samples=6 if DRAFT else 14, ground=False)
for o in new + painted:
    K.finalize(o, ctx, ao_strength=.6)
for o in (isl['keel'], isl['wall']):
    W.assign(o, W.M('stone'))
for o in (isl['cap'], tuf, roots):
    W.assign(o, W.M('foliage'))
for o in [deck, top, shelf, beam] + posts + rafters + rolls:
    W.assign(o, W.M('wood'))
for o in items + books + pots + [rug]:
    W.assign(o, W.M('cloth'))
for o in (chain, cage):
    W.assign(o, W.M('metal'))
W.assign(glow, W.M('lamp'))

# ---------------------------------------------------------------- anchors + cameras
LAPTOP = Vector((DESK.x + .02, DESK.y - .1, TOPZ))
STOOL = Vector((DESK.x + .02, DESK.y - .78, .03))
LAMP = Vector((DESK.x - .55, DESK.y + .12, TOPZ))
anchors = {'LAPTOP': tuple(LAPTOP), 'STOOL': tuple(STOOL), 'LAMP': tuple(LAMP), 'LANTERN': tuple(LANT),
           'MARA_stand': (STOOL.x + .55, STOOL.y - .1, .03), 'WALK_exit': (2.4, -1.6, .0),
           'DESK_center': (DESK.x, DESK.y, TOPZ)}
anc_obs = [W.empty(k, v) for k, v in anchors.items()]
cam_d = W.camera_t('CAM_desktop', (4.4, -12.4, 4.6), (-1.55, .4, .95), 50)
cam_m = W.camera_t('CAM_mobile', (3.4, -13.8, 4.4), (-.1, .1, 2.65), 50)
# over-the-shoulder close-up that frames the laptop screen (start of the pull-back)
cam_screen = W.camera_t('CAM_screen', (LAPTOP.x + .05, LAPTOP.y - .62, TOPZ + .36),
                        (LAPTOP.x, LAPTOP.y + .12, TOPZ + .16), 50)

geo = [o for o in bpy.context.scene.objects if o.type == 'MESH']
tris = W.tri_count(geo)
merged = W.merge_by_material(geo)
root = W.empty('diorama_workspace')
for o in list(merged.values()) + anc_obs:
    o.parent = root
size = W.export_glb(W.OUT_MODELS / 'diorama-workspace.glb', [root, *merged.values(), *anc_obs], simplify=.0006)
print(f'[workspace] {tris} tris, {size / 1024:.0f} KB')
W.write_manifest('workspace', {
    'file': 'assets/models/diorama-workspace.glb', 'tris': tris, 'bytes': size,
    'origin': 'centre of the walkable top at floor level; front faces +Z',
    'extent': {'x': [-HX, HX], 'z': [-HY, HY], 'keelDepth': 3.0},
    'anchors': {k: W.to_three(v) for k, v in anchors.items()},
    'props': {'laptop.glb': 'at LAPTOP, yaw 0 (screen faces +Z, toward the camera side)',
              'stool.glb': 'at STOOL, yaw 0', 'lamp.glb': 'at LAMP, yaw 0',
              'mara': 'sits on stool SOCKET_Seat facing -Z (yaw PI): pelvis about 0.08 m above the seat'},
    'cameras': {'desktop16x9': W.cam_record(cam_d, 16 / 9), 'mobile9x16': W.cam_record(cam_m, 9 / 16),
                'screenCloseUp': W.cam_record(cam_screen, 16 / 9)},
    'light': {'key': {'type': 'point', 'color': '#ffc98a', 'intensity': 'lamp bulb + lantern, decay 2, ~6 cd',
                      'at': ['LAMP+0.4y', 'LANTERN']},
              'fill': {'type': 'hemisphere', 'sky': '#4a5f8f', 'ground': '#1c1a1a', 'intensity': .5},
              'moon': {'type': 'directional', 'color': '#9db4ff', 'intensity': .8, 'from': W.to_three((.6, .7, .6))}},
    'background': {'top': '#0f1526', 'bottom': '#33466b', 'horizon': '#5b5e83', 'fog': '#26304a', 'fogNear': 14,
                   'fogFar': 55},
})


# ---------------------------------------------------------------- backdrop: the poster's far islands, exported
import posters as P  # noqa: E402
BD = P.backdrop('workspace', [(-26, 40, 4, 2.0), (28, 46, -3, 2.4), (5, 75, 10, 3.0)], 8, cam_d, ('#26304a', 14, .035, .75), (.55, .75, .6),
                ambient=0.5, extra=())
W.update_manifest('workspace', backdrop=BD)
W.update_manifest('workspace', light={
    'fill': {'type': 'hemisphere', 'sky': '#5a6fa8', 'ground': '#2a2420', 'intensity': .9},
    'front': {'type': 'directional', 'color': '#8fa2d8', 'intensity': 1.0, 'from': W.to_three((-.6, -.7, .45))},
    'warm': {'type': 'directional', 'color': '#ffb877', 'intensity': .55, 'from': W.to_three((0, -.9, .45))}})
W.update_manifest('workspace', background={'glow': W.glow_record(*('#7a6aa0', (.75, .62), .5))})

if '--posters' not in ARGS:
    sys.exit(0)

# ---------------------------------------------------------------- poster dressing: props + Mara at work
import posters as P  # noqa: E402

lap, LID = PR.build_laptop('plap')
lap.location = LAPTOP
st, _ = PR.build_stool('pst')
st.location = STOOL
lamp, _ = PR.build_lamp('plamp')
lamp.location = LAMP
lamp.rotation_euler.z = math.radians(200)
screen = bpy.data.objects['SCREEN']
mosaic = W.SCRATCH / 'tesela-photo.png'
if mosaic.exists():
    import subprocess
    tex = W.SCRATCH / 'screen-mosaic.png'
    subprocess.run(['convert', str(mosaic), '-resize', '48x30!', '-filter', 'point', '-resize', '960x600!', str(tex)],
                   check=True)
    W.assign(screen, W.image_mat('M_ScreenImage', tex, emission=1.4))
m_root, arm = W.mara((STOOL.x, STOOL.y - .02, .03), math.pi, dict(W.POSES['sit']))
hip = W.bone_world(arm, 'Hips', 'head')
m_root.location.z += (STOOL.z + .46 + .09) - hip.z
P.workspace_lighting(LAMP, LANT)
P.render_posters('workspace', cam_d, cam_m, draft=DRAFT)
