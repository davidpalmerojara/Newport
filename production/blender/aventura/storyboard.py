"""Previs storyboard: 16 frames of the adventure + a contact sheet.

    /opt/bpy5/bin/python production/blender/aventura/storyboard.py [-- --only 1,5,9] [--samples 16]

Uses the raw (uncompressed) GLBs that the diorama/prop builders leave in $ARTE_SCRATCH (run them first;
Blender cannot import meshopt), the game's models, and the photo rendered by build_tesela.py --photo.
Writes assets/posters/storyboard/NN-slug.webp (960x540) and contact-sheet.webp.
"""
import math
import random
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import bpy  # noqa: E402
import numpy as np  # noqa: E402
from mathutils import Vector  # noqa: E402
import posters as P  # noqa: E402
import world as W  # noqa: E402
from world import K  # noqa: E402

ARGS = sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else []
ONLY = set(int(x) for x in ARGS[ARGS.index('--only') + 1].split(',')) if '--only' in ARGS else None
SAMPLES = int(ARGS[ARGS.index('--samples') + 1]) if '--samples' in ARGS else 16
OUT = W.OUT_POSTERS / 'storyboard'
OUT.mkdir(parents=True, exist_ok=True)
PHOTO = W.SCRATCH / 'tesela-photo.png'
MATMAP = {'M_Stone': 'stone', 'M_Foliage': 'foliage', 'M_Wood': 'wood', 'M_Glaze': 'glaze', 'M_Metal': 'metal',
          'M_Cloth': 'cloth', 'M_Glow': 'glow', 'M_Water': 'water', 'M_LampGlow': 'lamp', 'M_Screen': 'screen'}


def imp(name, loc=(0, 0, 0), rot=0.0, scale=1.0):
    """Import a raw GLB written by our builders and give it render materials by material name."""
    before = set(bpy.data.objects)
    bpy.ops.import_scene.gltf(filepath=str(W.SCRATCH / f'raw-{name}.glb'))
    new = [o for o in bpy.data.objects if o not in before]
    root = W.empty(name, loc, (0, 0, rot))
    root.scale = (scale,) * 3
    for o in new:
        if o.parent is None:
            o.parent = root
        if o.type != 'MESH':
            continue
        if o.data.color_attributes:
            o.data.color_attributes[0].name = 'Col'
        mname = o.data.materials[0].name.split('.')[0] if o.data.materials else 'M_Stone'
        if mname in MATMAP:
            W.assign(o, W.M(MATMAP[mname]))
        elif mname == 'M_Keys':
            W.assign(o, W.vc_mat('M_Keys', rough=.6, bump=0))
        elif mname == 'M_Lens':
            W.assign(o, W.flat_mat('M_Lens', '#0c1418', rough=.05, coat=1.0))
        else:
            W.assign(o, W.M('stone'))
    return root, {o.name.split('.')[0]: o for o in new}


def photo_mat(name='M_PhotoScreen', pixel=None, strength=1.2):
    src = PHOTO
    if pixel:
        import subprocess
        src = W.SCRATCH / f'photo-{pixel[0]}x{pixel[1]}.png'
        subprocess.run(['convert', str(PHOTO), '-resize', f'{pixel[0]}x{pixel[1]}!', '-filter', 'point', '-resize',
                        '1200x800!', str(src)], check=True)
    return W.image_mat(name, src, emission=strength)


def screen_centre(ob):
    bpy.context.view_layer.update()
    vs = [ob.matrix_world @ v.co for v in ob.data.vertices]
    return sum(vs, Vector()) / len(vs)


def photo_grid(nx, ny):
    img = bpy.data.images.load(str(PHOTO))
    w, h = img.size
    px = np.array(img.pixels[:]).reshape(h, w, 4)
    out = np.zeros((ny, nx, 3))
    for j in range(ny):
        for i in range(nx):
            blk = px[int(j * h / ny):int((j + 1) * h / ny), int(i * w / nx):int((i + 1) * w / nx), :3]
            out[j, i] = blk.reshape(-1, 3).mean(0)
    return out  # linear


def tiles_from_photo(nx, ny, size, origin, lift=None, gap=.08, name='tiles'):
    grid = photo_grid(nx, ny)
    rnd = random.Random(3)
    parts = []
    for j in range(ny):
        for i in range(nx):
            z = lift(i, j, rnd) if lift else 0
            b = K.box(f'{name}{i}_{j}', (size * (1 - gap), size * (1 - gap), size * .35), loc=(0, 0, 0), tag='stone',
                      bevel=size * .06, segs=1, res=0)
            col = tuple(grid[j, i])
            me = b.data
            ca = me.color_attributes.new('Col', 'FLOAT_COLOR', 'CORNER')
            for d in ca.data:
                d.color = (*col, 1)
            b.rotation_euler.x = math.pi / 2
            b.location = (origin[0] + i * size, origin[1] + z, origin[2] + j * size)
            parts.append(b)
    ob = K.join(parts, name)
    W.assign(ob, W.vc_mat('M_TileFrame', rough=.35, bump=0, coat=.6))
    return ob


def mara(loc, rot, pose, **over):
    p = dict(W.POSES[pose])
    p.update(over)
    return W.mara(loc, rot, p)


def cam(loc, target, focal=50):
    c = W.camera('SB', loc, target, focal)
    W.frame(c, 960, 540, 'HORIZONTAL')
    return c


def jungle_day():
    P.rig((-.5, -.5, .75), '#ffe0a8', 3.6, (8, -8, 5), '#9fdccb', 900, (3, 9, 6), '#ffcf86', 1500, (0, 0, 1.5))
    W.world('#5fb4ee', '#d6f2d2', ambient='#9fdccb', strength=.7, horizon='#bfe6d8', glow='#fff3cf',
            glow_pos=(.25, .8), glow_size=.5)
    W.set_fog('#7fc6a6', 18, .04, .7)


def level_ground(x0, x1, z=0, y=0, seed=1, name='g'):
    """Grey-box of the game's terrain: a run of mossy stone blocks with a grass cap (1 tile = 1 m here)."""
    rnd = random.Random(seed)
    parts = []
    x = x0
    while x < x1:
        w = min(rnd.choice((1.0, 1.0, 2.0)), x1 - x)
        parts.append(K.box(f'{name}b{x}', (w - .04, 2.0, 1.0), loc=(x + w / 2, y, z - .5), tag='stone_old', bevel=.06,
                           segs=1, res=.4, pv=rnd.random()))
        parts.append(K.box(f'{name}d{x}', (w - .04, 2.0, 1.0), loc=(x + w / 2, y, z - 1.5), tag='stone_old', bevel=.06,
                           segs=1, res=.5, pv=rnd.random()))
        x += w
    cap = K.box(f'{name}cap', (x1 - x0 + .1, 2.1, .12), loc=((x0 + x1) / 2, y, z + .03), tag='grass', bevel=.05, segs=2,
                res=.4)
    objs = parts + [cap]
    for o in objs:
        K.paint(o, K.Ctx(height=1, seed=seed, depth=3), W.RULES_X)
        K.finalize(o, K.Ctx(height=1), ao_strength=0)
        W.assign(o, W.M('foliage' if o is cap else 'stone'))
    return objs


def coin(loc):
    c = K.lathe('coin', [(.0, -.03), (.22, -.03), (.24, 0), (.22, .03), (0, .03)], segs=20, tag='gold', loc=(0, 0, 0))
    c.rotation_euler = (math.pi / 2, 0, 0)
    c.location = loc
    K.paint(c, K.Ctx())
    K.finalize(c, K.Ctx(), ao_strength=0)
    W.assign(c, W.vc_mat('M_Gold', rough=.3, bump=0, emission='#ffc21a', emit_strength=.25))
    return c


# ----------------------------------------------------------------------------------------------- frames
def f01():
    imp('diorama-hero'); P.hero_lighting()
    mara((.3, .7, .525), -.25, 'stand', Head=(W.V(0, -.25, 1), -.5))
    cam((5.2, -12.5, 4.4), (.1, .6, 1.6), 50)


def f02():
    imp('diorama-hero'); P.hero_lighting()
    mara((.15, -.45, 1.15), -.1, 'leap')
    cam((6.5, -9.0, 2.2), (.1, -.2, 1.2), 45)


def f03():
    imp('diorama-hero'); P.hero_lighting()
    W.set_fog('#172025', 14, .05, .8)
    mara((.4, -5.6, -3.2), .3, 'fall')
    cam((4.5, -15.0, -6.0), (.2, -2.5, -1.6), 30)


def f04():
    jungle_day()
    level_ground(-6, 12)
    W.import_glb('ruin_arch', (-1.5, 1.2, 0), 0, .62)
    for x in (-3.5, 2.4, 5.5):
        W.import_glb('fern', (x, .4, 0), x, .6)
    W.import_glb('jungle_tree_giant', (9, 9, -1), .4, .55)
    W.import_glb('palm_tree', (-6, 6, 0), 1, .7)
    mara((-1.4, 0, 0), -math.pi / 2 + .5, 'land')
    cam((-.5, -12.5, 2.6), (.6, 0, 1.7), 45)


def f05():
    jungle_day()
    level_ground(-8, -1)
    level_ground(1.5, 5, z=1.0, seed=2, name='h')
    level_ground(7, 14, z=.0, seed=3, name='i')
    for x, z in ((-2.5, 1.0), (-1.5, 1.0), (0, 2.6), (.75, 2.9), (2.6, 2.3), (3.4, 2.3), (6, 2.0)):
        coin((x, -.2, z))
    W.import_glb('monstera', (-5, .6, 0), 1, .7)
    W.import_glb('fern', (9, .4, 0), 2, .7)
    W.import_glb('jungle_tree_giant', (-12, 12, -1), 2, .5)
    mara((.25, 0, 2.0), -math.pi / 2, 'leap')
    cam((.5, -13.5, 2.6), (.6, 0, 1.4), 40)


def f06():
    jungle_day()
    level_ground(-6, 8)
    W.import_glb('ruin_pillar_a', (2.6, .8, 0), .2, .5)
    totem, ms = W.import_glb('relic_block', (2.6, .0, 0), 0, 1.2)
    for x, z in ((-1.5, 1.2), (-.6, 1.6)):
        coin((x, -.2, z))
    mara((.4, -.1, 0), -math.pi / 2 + .7, 'wave', **{'UpperArm.L': W.V(.7, -.15, .7), 'LowerArm.L': W.V(.15, -.2, 1)})
    W.point('glow', (2.6, -.9, 1.0), '#3dffc8', 120, .3)
    cam((0, -9.5, 1.9), (.9, 0, 1.3), 40)


def f07():
    P.tesela_lighting()
    imp('diorama-tesela', (0, 0, -6.0))
    imp('liana', (-2.55, -.9, 3.5))
    hand_z = 3.5 - 7.5 * .42
    mara((-2.55 + .05, -.9 + .03, hand_z - 2.06), .4, 'hang')
    cam((4.6, -13.5, 1.0), (-1.7, -.5, -.9), 22)


def f08():
    P.tesela_lighting()
    imp('diorama-tesela')
    imp('liana', (-2.55, -.9, 9.5))   # LIANA_anchor: tied to the root of the floating fragment above
    mara((-2.3, -1.05, 0), .9, 'stand', Head=(W.V(0, -.2, 1), .5))
    cam((3.4, -12.5, 3.6), (-1.5, -.2, 4.2), 30)


def _photo_scene():
    P.tesela_lighting()
    imp('diorama-tesela')
    face = math.atan2(1.05, -3.5)
    root, arm = mara((-1.05, -2.35, .025), face, 'aim')
    head = W.bone_world(arm, 'Head', 'head')
    tgt = Vector((0, 1.15, 1.35))
    fwd = (tgt - head).normalized()
    c, parts = imp('camera')
    c.location = head + fwd * .17 + Vector((0, 0, .02))
    c.rotation_euler = (0, 0, math.atan2(fwd.x, -fwd.y))
    return c, parts, head, fwd


def f09():
    c, parts, head, fwd = _photo_scene()
    cam(tuple(head + Vector((.95, -1.55, .22))), tuple(head + (Vector((0, 1.15, 1.2)) - head) * .5 + Vector((0, 0, -.25))), 35)


def f10():
    c, parts, head, fwd = _photo_scene()
    if PHOTO.exists():
        W.assign(parts['SCREEN'], photo_mat())
    scr = screen_centre(parts['SCREEN'])
    cam(tuple(scr - fwd * .13), tuple(scr + fwd * .3), 40)


def f11():
    W.world('#2a2547', '#e59c78', ambient='#8a7290', strength=.6, horizon='#a8789a')
    P.rig((-.5, -.8, .6), '#ffd8b0', 3.0, (6, -6, 3), '#c9a8ff', 400)
    W.set_fog('#b98597', 30, .0)
    tiles_from_photo(30, 20, .2, (-3, 0, .2), lift=lambda i, j, r: -r.random() * 1.4 * (i / 30) ** 1.5)
    cam((2.8, -8.5, 2.6), (-.1, -.3, 2.1), 45)


def f12():
    W.world('#f1ede4', '#f1ede4', ambient='#ffffff', strength=1.0)
    W.set_fog('#f1ede4', 50, 0)
    W.area('soft', (0, -6, 4), (0, 0, 1), 8, '#ffffff', 600)
    left = W.link(bpy.data.objects.new('L', bpy.data.meshes.new('L')))
    import subprocess
    half = W.SCRATCH / 'compare.png'
    if PHOTO.exists():
        subprocess.run(['convert', str(PHOTO), '-resize', '1500x1000!', '(', str(PHOTO), '-resize', '60x40!', '-filter',
                        'point', '-resize', '1500x1000!', '-crop', '750x1000+750+0', ')', '-geometry', '+750+0',
                        '-composite', '-fill', '#15191c', '-draw', 'rectangle 746,0 754,1000', str(half)], check=True)
    me = left.data
    me.from_pydata([(-3, 0, 0), (3, 0, 0), (3, 0, 4), (-3, 0, 4)], [], [(0, 1, 2, 3)])
    uv = me.uv_layers.new()
    for i, (u, v) in enumerate(((0, 0), (1, 0), (1, 1), (0, 1))):
        uv.data[i].uv = (u, v)
    W.assign(left, W.image_mat('M_Compare', half, emission=.9))
    knob = K.ico('knob', .18, loc=(0, -.05, 2.0), sub=2, tag='stone', scale=(1, .4, 1))
    W.assign(knob, W.flat_mat('M_Knob', '#15191c', rough=.4))
    cam((0, -11.5, 2.0), (0, 0, 2.0), 50)


def _workspace(lid=-.35, screen=True):
    P.workspace_lighting(Vector((-.9, .87, .74)), Vector((-1.15, .95, 2.05)))
    imp('diorama-workspace')
    lap, parts = imp('laptop', (-.33, .65, .74))
    parts['Lid'].rotation_euler.x = lid
    imp('stool', (-.33, -.03, .03))
    imp('lamp', (-.9, .87, .74), math.radians(200))
    if screen and PHOTO.exists():
        W.assign(parts['SCREEN'], photo_mat('M_ScreenMosaic', pixel=(48, 32), strength=1.4))
    return parts


def f13():
    parts = _workspace()
    scr = screen_centre(parts['SCREEN'])
    grid = photo_grid(12, 8)
    rnd = random.Random(2)
    for j in range(8):
        for i in range(12):
            t = rnd.random()
            p = scr + Vector(((i - 6) * .022 * (1 + 2 * t), -.05 - 1.3 * t, (j - 4) * .02 * (1 + 2 * t) + .3 * t * t))
            b = K.box(f'fly{i}{j}', (.018 + .03 * t,) * 3, loc=(0, 0, 0), tag='stone', bevel=.003, segs=1, res=0)
            b.location = p
            b.rotation_euler = (t * 2, t * 3, t)
            ca = b.data.color_attributes.new('Col', 'FLOAT_COLOR', 'CORNER')
            for d in ca.data:
                d.color = (*grid[j, i], 1)
            W.assign(b, W.vc_mat('M_TileFrame', rough=.35, bump=0, coat=.6))
    cam(tuple(scr + Vector((-1.1, -1.9, .35))), tuple(scr + Vector((0, -.45, -.05))), 40)


def f14():
    parts = _workspace()
    mara((-.33, -.05, .03), math.pi, 'sit')
    arm = [o for o in bpy.data.objects if o.type == 'ARMATURE'][-1]
    arm.parent.location.z += (.03 + .46 + .09) - W.bone_world(arm, 'Hips', 'head').z
    cam((.5, -1.45, 1.55), (-.32, .6, .88), 40)


def f15():
    _workspace()
    mara((-.33, -.05, .03), math.pi, 'sit')
    arm = [o for o in bpy.data.objects if o.type == 'ARMATURE'][-1]
    arm.parent.location.z += (.03 + .46 + .09) - W.bone_world(arm, 'Hips', 'head').z
    cam((3.6, -8.6, 3.2), (-.4, .4, 1.0), 45)


def f16():
    P.closing_lighting()
    imp('diorama-closing')
    W.point('LANTERN_LIGHT', (.51, -.89, 1.42), '#ffb867', 120, .05)
    mara((-.05, -.6, .035), math.pi - .1, 'walk')
    c = cam((1.6, -9.5, 2.4), (0, .6, 1.7), 40)
    P.moon(c, (0, .75, 2.2))


FRAMES = [
    (f01, 'escalera', 'Mara en la escalera del templo'),
    (f02, 'explorar', 'Salta y explora la terraza'),
    (f03, 'vacio', 'Salto al vacío'),
    (f04, 'aterrizaje', 'Aterriza al inicio del nivel'),
    (f05, 'nivel', 'Nivel jugable'),
    (f06, 'meta', 'Meta: el tótem'),
    (f07, 'liana', 'Baja por la liana'),
    (f08, 'llegada', 'Llega a la isla de Tesela'),
    (f09, 'foto', 'Fotografía el arco'),
    (f10, 'visor', 'Entramos en el visor'),
    (f11, 'teselas', 'La foto se vuelve teselas'),
    (f12, 'comparador', 'Comparador Tesela / WebP'),
    (f13, 'pantalla', 'Las teselas vuelan a la pantalla'),
    (f14, 'portatil', 'Nos alejamos del portátil'),
    (f15, 'trabajo', 'Mara trabajando'),
    (f16, 'contacto', 'Cierra y camina al arco: contacto'),
]

done = []
for n, (fn, slug, label) in enumerate(FRAMES, 1):
    out = OUT / f'{n:02d}-{slug}.webp'
    if ONLY and n not in ONLY:
        if out.exists():
            done.append((out, f'{n:02d} · {label}'))
        continue
    W.reset()
    fn()
    png = W.SCRATCH / f'sb-{n:02d}.png'
    W.render(png, samples=SAMPLES)
    kb, q = W.to_webp(png, out, 200, q0=84)
    print(f'[storyboard] {out.name} {kb:.0f} KB')
    done.append((out, f'{n:02d} · {label}'))

if len(done) == len(FRAMES):
    sheet_png = W.SCRATCH / 'contact-sheet.png'
    W.contact_sheet([d[0] for d in done], sheet_png, cols=4, cell=(480, 270), labels=[d[1] for d in done])
    kb, q = W.to_webp(sheet_png, OUT / 'contact-sheet.webp', 250, q0=84)
    print(f'[storyboard] contact-sheet.webp {kb:.0f} KB')
