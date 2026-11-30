"""Props for the adventure: photo camera, laptop, liana, stool, desk lamp and small personal objects.

Builders return Blender objects (metres, Blender Z-up). build_props.py exports them; the diorama builders
import the same functions to dress their posters, so the posters and the web share one source.
Axis contract after glTF export (three.js): +Y up, the "front" of a prop faces +Z.
"""
import math
import random

import bmesh
import bpy
from mathutils import Matrix, Vector

import world as W
from world import K

C = W.srgb
LEATHER = '#5b321b'
LEATHER_LT = '#7a4524'
BRASS = '#c9a066'
STEEL = '#b8bcbd'
DARK = '#23262a'


def _paint_solid(ob, col, var=.06, seed=1, edge=None):
    c = C(col) if isinstance(col, str) else col

    def fn(co, n, p):
        k = 1 + var * K.fbm(co * 40.0, 2, seed)
        out = K.mulc(c, k)
        if edge:
            out = K.mixc(out, C(edge), K.sstep(.6, 1, abs(n.z)) * .0)
        return out
    return W.custom_paint(ob, fn)


def _cyl(name, r, h, loc=(0, 0, 0), axis='Z', segs=24, bevel=.004, tag='stone'):
    bm = bmesh.new()
    bmesh.ops.create_cone(bm, cap_ends=True, segments=segs, radius1=r, radius2=r, depth=h)
    if bevel:
        K.bevel_sharp(bm, bevel, 1)
    rot = {'Z': Matrix.Identity(4), 'Y': Matrix.Rotation(math.pi / 2, 4, 'X'),
           'X': Matrix.Rotation(math.pi / 2, 4, 'Y')}[axis]
    bmesh.ops.transform(bm, matrix=Matrix.Translation(Vector(loc)) @ rot, verts=bm.verts)
    return K.obj_from_bm(bm, name, tag, .5, sharp_angle=35)


def _box(name, size, loc, bevel=.006, segs=2, rot=None):
    return K.box(name, size, loc=loc, tag='stone', bevel=bevel, segs=segs, rot=rot, res=0, pv=.5, sharp=35)


def _plane(name, w, h, loc, facing='-Y'):
    """Quad with UVs 0..1 (u to the right, v up, as seen from the side it faces)."""
    me = bpy.data.meshes.new(name)
    hw, hh = w / 2, h / 2
    if facing == '-Y':
        verts = [(-hw, 0, -hh), (hw, 0, -hh), (hw, 0, hh), (-hw, 0, hh)]
    elif facing == '+Y':
        verts = [(hw, 0, -hh), (-hw, 0, -hh), (-hw, 0, hh), (hw, 0, hh)]
    else:  # +Z (lying flat, facing up; v toward +Y)
        verts = [(-hw, -hh, 0), (hw, -hh, 0), (hw, hh, 0), (-hw, hh, 0)]
    me.from_pydata([Vector(v) + Vector(loc) for v in verts], [], [(0, 1, 2, 3)])
    uv = me.uv_layers.new(name='UVMap')
    for i, (u, v) in enumerate(((0, 0), (1, 0), (1, 1), (0, 1))):
        uv.data[i].uv = (u, v)
    ob = W.link(bpy.data.objects.new(name, me))
    return ob


def _bake(objs, samples=8, dist=.05, strength=.55):
    """Small-scale AO for props (colour must already be painted in 'Col')."""
    K.bake_ao(objs, dist=dist, samples=samples, ground=False)
    for o in objs:
        K.finalize(o, K.Ctx(height=.2), ao_strength=strength, ao_floor=.35, top_light=.06)


_C = Matrix(((1, 0, 0), (0, 0, 1), (0, -1, 0)))  # Blender -> glTF/three axes


def socket(name, pos3, x3=(1, 0, 0), y3=(0, 1, 0), z3=(0, 0, 1), parent=None, size=.02, **extras):
    """Empty whose exported node has origin pos3 and local axes x3/y3/z3, all in three.js coordinates
    (relative to the parent's frame). Socket convention (docs/MARA.md): origin = centre of the grip,
    local -Z = palm direction (into the object), +X = along the grip toward the thumb/index side."""
    Rg = Matrix((x3, y3, z3)).transposed()
    Rb = _C.inverted() @ Rg @ _C
    ob = W.empty(name, (pos3[0], -pos3[2], pos3[1]), parent=parent, size=size)
    ob.rotation_euler = Rb.to_euler()
    for k, v in extras.items():
        ob[k] = v
    return ob


def socket_pt(name, pos3, palm, thumb, parent=None, size=.02, **extras):
    """Same as src/mara/props/sockets.js makeSocket(name, pos, palm, thumb) (three.js coords)."""
    z = -Vector(palm).normalized()
    t = Vector(thumb)
    x = (t - z * t.dot(z)).normalized()
    y = z.cross(x)
    return socket(name, pos3, tuple(x), tuple(y), tuple(z), parent, size, **extras)


def _keep_uv_finalize(ob):
    """finalize() strips UVs; screens keep theirs, so they skip it."""
    return ob


# ----------------------------------------------------------------------------- photo camera
CAM_S = 1.12


def build_camera(prefix='cam'):
    """Compact retro rangefinder in Mara's kit colours (leather wrap, brass plates, jade accent).
    Body 12 x 4 x 7 cm. Root origin = body centre. Lens looks +Y (Blender) = -Z (three.js), like a
    THREE.Camera. Returns (root, parts, sockets)."""
    parts = []
    body = _box(f'{prefix}_body', (.12, .036, .062), (0, 0, 0), bevel=.008, segs=3)
    _paint_solid(body, LEATHER, .12, 3)
    # silver top/bottom plates and a chrome lens ring: light shapes against the dark leather read at 40 px
    top = _box(f'{prefix}_top', (.123, .038, .016), (0, 0, .036), bevel=.005)
    _paint_solid(top, '#dcd6c8', .05, 4)
    bot = _box(f'{prefix}_bottom', (.123, .038, .008), (0, 0, -.033), bevel=.003)
    _paint_solid(bot, '#cfc8b8', .05, 5)
    lens_ring = _cyl(f'{prefix}_lensring', .026, .014, (0, .024, -.002), 'Y', 28, .003)
    _paint_solid(lens_ring, '#e4e1da', .04, 6)
    hood = _cyl(f'{prefix}_hood', .0235, .01, (0, .053, -.002), 'Y', 28, .002)
    _paint_solid(hood, '#1d2124', .05, 15)
    flashwin = _box(f'{prefix}_flash', (.026, .004, .012), (-.036, .019, .018), bevel=.0015, segs=1)
    _paint_solid(flashwin, '#f4f1e8', 0, 16)
    bezel = _box(f'{prefix}_bezel', (.06, .003, .042), (.012, -.018, -.004), bevel=.003, segs=1)
    _paint_solid(bezel, '#2a2e33', .03, 17)
    lens = _cyl(f'{prefix}_lens', .02, .03, (0, .036, -.002), 'Y', 28, .004)
    _paint_solid(lens, DARK, .1, 7)
    grip_ridges = _cyl(f'{prefix}_focus', .0215, .008, (0, .046, -.002), 'Y', 20, .002)
    _paint_solid(grip_ridges, '#9a7a4c', .05, 8)
    finder = _box(f'{prefix}_finder', (.03, .006, .014), (-.036, .019, .032), bevel=.002, segs=1)
    _paint_solid(finder, '#2c3b40', .05, 9)
    shutter = _cyl(f'{prefix}_shutter', .0065, .007, (.04, 0, .047), 'Z', 14, .0015)
    _paint_solid(shutter, '#e41f2e', .05, 10)  # Mara's scarf red: the button to press
    dial = _cyl(f'{prefix}_dial', .009, .006, (.018, 0, .046), 'Z', 18, .0015)
    _paint_solid(dial, STEEL, .05, 11)
    jade = _cyl(f'{prefix}_jade', .004, .003, (-.012, .0185, .022), 'Y', 10, .001)
    _paint_solid(jade, '#2fe0a0', 0, 12)
    lugs = []
    for sx in (-1, 1):
        lug = _cyl(f'{prefix}_lug{sx}', .004, .008, (sx * .064, 0, .022), 'X', 10, .001)
        _paint_solid(lug, BRASS, .05, 13)
        lugs.append(lug)
    grip = _box(f'{prefix}_grip', (.022, .01, .052), (.044, .021, -.002), bevel=.006, segs=2)
    _paint_solid(grip, LEATHER_LT, .12, 14)
    parts = [body, top, bot, lens_ring, lens, grip_ridges, finder, shutter, dial, jade, grip, hood, flashwin,
             bezel] + lugs
    _bake(parts)
    for o in parts:
        W.assign(o, W.M('metal') if o in (top, bot, lens_ring, dial, grip_ridges) + tuple(lugs) else W.M('cloth'))
    # neck strap (its own mesh STRAP so a scene can hide or swing it): dark leather band hanging from the lugs
    spts = [Vector((-.068, 0, .022)), Vector((-.085, .0, -.04)), Vector((-.06, .004, -.15)), Vector((0, .006, -.2)),
            Vector((.06, .004, -.15)), Vector((.085, 0, -.04)), Vector((.068, 0, .022))]
    strap = K.tube('STRAP', spts, .0055, sides=6, tag='stone', cap_start=False, cap_end=False, flatten=(1, .35))
    _paint_solid(strap, '#3a2416', .1, 18)
    W.assign(strap, W.M('cloth'))
    W.assign(lens, W.flat_mat('M_Lens', '#0c1418', rough=.05, coat=1.0))
    # rear screen (UV 0..1) facing the photographer (-Y)
    screen = _plane('SCREEN', .054, .036, (.012, -.0198, -.004), '-Y')
    W.assign(screen, W.M('screen'))
    root = W.empty('camera', (0, 0, 0), size=.05)
    # modelled with the lens toward Blender +Y; turn it so the lens looks along three.js +Z (docs/MARA.md);
    # scaled 1.12 (stylised, like Mara's chunky kit) so the silhouette reads in the over-the-shoulder shot
    flip = Matrix.Scale(CAM_S, 4) @ Matrix.Rotation(math.pi, 4, 'Z')
    for o in parts + [screen, strap]:
        o.data.transform(flip)
        o.parent = root
    S = CAM_S
    sockets = {
        # three.js frame of the camera root: lens toward +Z, +Y up; the photographer stands at -Z, so her
        # right hand is on the -X end (the leather grip). Palm (-Z) into the body, thumb side (+X) up.
        'SOCKET_Grip': socket_pt('SOCKET_Grip', (-.066 * S, -.006 * S, .0), (1, 0, .15), (0, 1, -.75), root),
        # left hand under the lens, palm up into it, thumb side forward
        'SOCKET_Support': socket_pt('SOCKET_Support', (.0, -.04 * S, .03 * S), (0, 1, 0), (0, 0, 1), root),
        # LCD centre on the back (brought to the eye); looks along +Z like the lens
        'SOCKET_Eye': socket('SOCKET_Eye', (-.012 * S, -.004 * S, -.022 * S), parent=root),
        # front of the lens: flash / shutter origin, +Z forward
        'SOCKET_Lens': socket('SOCKET_Lens', (0, -.002 * S, .058 * S), parent=root),
        'STRAP_L': socket('STRAP_L', (.068 * S, .022 * S, 0), parent=root, size=.01),
        'STRAP_R': socket('STRAP_R', (-.068 * S, .022 * S, 0), parent=root, size=.01),
    }
    return root, parts + [screen, strap], sockets


# ----------------------------------------------------------------------------- laptop
def build_laptop(prefix='lap'):
    """Stylised 13" laptop, 30 x 21 x 1.6 cm closed. Root origin = centre of the base's underside.
    Front (user side) faces -Y in Blender (= +Z in three.js). `Lid` pivots on the hinge (back edge)."""
    W_, D_, T_ = .30, .21, .009
    base = _box(f'{prefix}_base', (W_, D_, T_), (0, 0, T_ / 2), bevel=.004, segs=2)
    _paint_solid(base, '#c9cdd0', .04, 21)
    deck = _box(f'{prefix}_deck', (W_ - .02, D_ - .02, .002), (0, 0, T_), bevel=.001, segs=1)
    _paint_solid(deck, '#aeb4b8', .03, 22)
    pad = _box(f'{prefix}_pad', (.1, .06, .0012), (0, -D_ / 2 + .045, T_ + .001), bevel=.0006, segs=1)
    _paint_solid(pad, '#9ea5aa', .02, 23)
    keys = []
    rnd = random.Random(2)
    for r in range(5):
        for c_ in range(13):
            kx = -.12 + c_ * .02
            ky = D_ / 2 - .03 - r * .019
            w = .017
            if r == 4 and 3 <= c_ <= 8:
                if c_ != 3:
                    continue
                w, kx = .117, -.12 + 5.5 * .02
            k = _box(f'{prefix}_k{r}_{c_}', (w, .016, .003), (kx, ky - .02, T_ + .0015), bevel=.0008, segs=1)
            keys.append(k)
    keyob = K.join(keys, f'{prefix}_keys')
    _paint_solid(keyob, '#2b2f33', .05, 24)
    feet = [_box(f'{prefix}_foot{i}', (.02, .008, .002), (sx * .12, sy * .085, -.001), bevel=.0005, segs=1)
            for i, (sx, sy) in enumerate(((-1, -1), (1, -1), (-1, 1), (1, 1)))]
    footob = K.join(feet, f'{prefix}_feet')
    _paint_solid(footob, '#3a3d40', .02, 25)
    # Lid (docs/MARA.md): pivots about its local X on the hinge; rotation 0 = upright, -0.35 rad = open
    # (exported), +PI/2 = closed onto the keys; the SCREEN is on its +Z face (toward the user).
    # Blender: the upright lid rises along +Z from the hinge; its screen faces -Y (= three +Z).
    LZ = T_ + .0035
    LT = .006
    lid = _box(f'{prefix}_lid', (W_, LT, D_), (0, LT / 2, D_ / 2), bevel=.003, segs=2)
    _paint_solid(lid, '#c9cdd0', .04, 26)
    bezel = _box(f'{prefix}_bezel', (W_ - .012, .001, D_ - .012), (0, -.0002, D_ / 2), bevel=.0004, segs=1)
    _paint_solid(bezel, '#1d2124', .03, 27)
    # stickers on the back of the lid (+Y): a Tesela tile and Mara Vey's sun glyph
    tile = []
    for i in range(3):
        for j in range(3):
            tile.append(_box(f'{prefix}_tile{i}{j}', (.0115, .0006, .0115),
                             (-.06 - i * .0125, LT + .0002, .13 + j * .0125), bevel=.0012, segs=1))
    tileob = K.join(tile, f'{prefix}_sticker_tesela')
    peach, lilac = C(W.PAL['peach']), C(W.PAL['lilac'])
    W.custom_paint(tileob, lambda co, n, p: K.mixc(peach, lilac, K.clamp01((-co.x - .06 + co.z - .13) / .05)))
    sun = _cyl(f'{prefix}_sticker_sun', .016, .0006, (.075, LT + .0002, .07), 'Y', 20, 0)
    _paint_solid(sun, '#ffc21a', 0, 28)
    lid_parts = [lid, bezel, tileob, sun]
    _bake([base, deck, pad, keyob, footob] + lid_parts, samples=6, dist=.02, strength=.4)
    for o in (base, deck, pad, footob, lid, sun, tileob):
        W.assign(o, W.M('metal') if o in (base, lid, deck, pad) else W.M('glaze'))
    W.assign(keyob, W.vc_mat('M_Keys', rough=.6, bump=0))
    W.assign(bezel, W.vc_mat('M_Keys', rough=.6, bump=0))
    # SCREEN: quad on the lid's user face, UV u = user's right, v = up
    sw, sh = W_ - .03, D_ - .03
    z0 = (D_ - sh) / 2
    me = bpy.data.meshes.new('SCREEN')
    me.from_pydata([Vector((-sw / 2, -.0008, z0)), Vector((sw / 2, -.0008, z0)), Vector((sw / 2, -.0008, z0 + sh)),
                    Vector((-sw / 2, -.0008, z0 + sh))], [], [(0, 1, 2, 3)])
    me.update()
    if me.polygons[0].normal.y > 0:
        me.flip_normals()
    uv = me.uv_layers.new(name='UVMap')
    for li, loop in enumerate(me.loops):
        co = me.vertices[loop.vertex_index].co
        uv.data[li].uv = ((co.x + sw / 2) / sw, (co.z - z0) / sh)
    screen = W.link(bpy.data.objects.new('SCREEN', me))
    W.assign(screen, W.M('screen'))
    root = W.empty('laptop', (0, 0, 0), size=.1)
    LID = W.empty('Lid', (0, D_ / 2, LZ), parent=root, size=.05)
    for o in lid_parts + [screen]:
        o.parent = LID
    # lid top edge: palm down onto the edge (slightly back), thumb toward the user's left (as src/mara/props/laptop.js)
    socket_pt('SOCKET_Lid', (0, D_, -LT / 2), (0, -1, -.35), (-1, 0, 0), LID)
    for o in (base, deck, pad, keyob, footob):
        o.parent = root
    LID.rotation_euler.x = -.35
    kz = -(D_ / 2 - .068)  # key field centre (three z), user on +Z
    key_size = {'x': .02, 'z': .019}  # key pitch (Mara picks keys around KEYS_L / KEYS_R)
    # typing zones: palm (-Z) down onto the keys, thumb side toward the middle of the keyboard
    socket('KEYS_L', (-.065, T_ + .004, kz), (1, 0, 0), (0, 0, -1), (0, 1, 0), root, keySize=key_size)
    socket('KEYS_R', (.065, T_ + .004, kz), (-1, 0, 0), (0, 0, 1), (0, 1, 0), root, keySize=key_size)
    root['keySize'] = key_size
    return root, LID


# ----------------------------------------------------------------------------- stool
def build_stool(prefix='stool', h=.46):
    """Three-legged explorer's stool: round wooden seat, rope lashing. SOCKET_Seat on top centre."""
    rnd = random.Random(4)
    seat = _cyl(f'{prefix}_seat', .19, .05, (0, 0, h - .025), 'Z', 28, .012, tag='wood')
    legs = []
    for i in range(3):
        a = math.radians(90 + i * 120)
        top = Vector((math.cos(a) * .11, math.sin(a) * .11, h - .05))
        bot = Vector((math.cos(a) * .2, math.sin(a) * .2, 0))
        legs.append(K.tube(f'{prefix}_leg{i}', [bot, bot.lerp(top, .5), top], [.024, .022, .02], sides=8,
                           tag='wood_dark', pv=rnd.random()))
    ring = K.tube(f'{prefix}_ring', [Vector((math.cos(math.radians(t)) * .155, math.sin(math.radians(t)) * .155, .2))
                                     for t in range(0, 361, 20)], .009, sides=6, tag='rope', cap_start=False,
                  cap_end=False)
    parts = [seat] + legs + [ring]
    ctx = K.Ctx(height=h, seed=3)
    for o in parts:
        K.paint(o, ctx)
    _bake(parts, samples=8, dist=.12, strength=.6)
    for o in parts:
        W.assign(o, W.M('wood'))
    root = W.empty('stool', size=.2)
    for o in parts:
        o.parent = root
    W.empty('SOCKET_Seat', (0, 0, h), parent=root, size=.05)
    return root, parts


# ----------------------------------------------------------------------------- liana
def liana_curve(length=7.5, sway=.35, seed=3, n=28):
    """Hanging vine centreline from the anchor (0,0,0) downwards (Blender Z-up)."""
    rnd = random.Random(seed)
    pts = []
    for i in range(n):
        t = i / (n - 1)
        x = sway * math.sin(t * 2.2 + .4) * t
        y = .12 * math.sin(t * 5.1) * t
        pts.append(Vector((x, y, -length * t)))
    return pts


def build_liana(prefix='liana', length=7.5, seed=3):
    """Rope (twisted, 3.4 cm thick) + leaves. Origin = top anchor, hangs down. Returns (root, rope, leaves, spec)."""
    rnd = random.Random(seed)
    pts = liana_curve(length, seed=seed)
    radii = [.034 + .006 * math.sin(i * 1.7) for i in range(len(pts))]
    rope = K.tube(f'{prefix}_rope', pts, radii, sides=7, tag='bark', twist=.9, pv=.4,
                  rfunc=lambda i, th: 1 + .12 * math.sin(th * 3 + i * 1.3))
    leaves = []
    spec = []
    for k in range(44):
        t = .03 + .94 * k / 43 + rnd.uniform(-.01, .01)
        i = t * (len(pts) - 1)
        i0 = int(i)
        p = pts[i0].lerp(pts[min(i0 + 1, len(pts) - 1)], i - i0)
        ang = rnd.uniform(0, 2 * math.pi)
        s = rnd.uniform(1.0, 1.6) * (1.2 - .35 * t)
        d = Vector((math.cos(ang), math.sin(ang), -.35)).normalized()
        L = .16 * s
        side = Vector((-d.y, d.x, 0)).normalized()
        a, b = p + d * .03, p + d * (L + .03)
        # simple leaf: a bent lens-shaped strip
        bm = bmesh.new()
        gl = bm.verts.layers.float.new('g')
        rows = []
        for j in range(5):
            u = j / 4
            c = a.lerp(b, u) + Vector((0, 0, -.05 * s * u * u))
            w = math.sin(u * math.pi) * .045 * s
            r = [bm.verts.new(c - side * w), bm.verts.new(c + Vector((0, 0, .006)) ), bm.verts.new(c + side * w)]
            for v in r:
                v[gl] = u
            rows.append(r)
        for j in range(4):
            for q in range(2):
                bm.faces.new((rows[j][q], rows[j + 1][q], rows[j + 1][q + 1], rows[j][q + 1]))
        bm.normal_update()
        leaves.append(K.obj_from_bm(bm, f'{prefix}_leaf{k}', 'leaf', rnd.random()))
        spec.append({'t': round(t, 4), 'angle': round(ang, 3), 'scale': round(s, 3)})
    # one prototype leaf for instancing: stem at the origin, blade along three.js +X, slight droop
    bm = bmesh.new()
    gl = bm.verts.layers.float.new('g')
    rows = []
    for j in range(5):
        u = j / 4
        c = Vector((.16 * u, 0, -.05 * u * u))
        w = math.sin(u * math.pi) * .045
        r = [bm.verts.new(c + Vector((0, -w, 0))), bm.verts.new(c + Vector((0, 0, .006))), bm.verts.new(c + Vector((0, w, 0)))]
        for v in r:
            v[gl] = u
        rows.append(r)
    for j in range(4):
        for q in range(2):
            bm.faces.new((rows[j][q], rows[j + 1][q], rows[j + 1][q + 1], rows[j][q + 1]))
    bm.normal_update()
    proto = K.obj_from_bm(bm, 'LEAF', 'leaf', .6)
    leafob = K.join(leaves, 'LEAVES')
    ctx = K.Ctx(height=length, seed=2)
    K.paint(rope, ctx)
    K.paint(leafob, ctx)
    K.paint(proto, ctx)
    for o in (rope, leafob, proto):
        K.finalize(o, ctx, ao_strength=0, top_light=0)
    W.assign(rope, W.M('wood'))
    W.assign(leafob, W.M('foliage'))
    W.assign(proto, W.M('foliage'))
    rope.name = 'ROPE'
    root = W.empty('liana', size=.3)
    rope.parent = root
    leafob.parent = root
    proto.parent = root
    proto.location = (.6, 0, 0)  # parked beside the rope; instance it from its geometry, not its position
    W.empty('ANCHOR_top', (0, 0, 0), parent=root, size=.1)
    gi = int(.42 * (len(pts) - 1))
    W.empty('GRIP', tuple(pts[gi]), parent=root, size=.1)
    return root, rope, leafob, {'points': pts, 'radii': radii, 'leaves': spec}


# ----------------------------------------------------------------------------- desk lamp, mug, books, plant pot
def build_lamp(prefix='lamp'):
    """Brass explorer's desk lamp with a warm bulb (M_LampGlow). Origin = base centre; bulb node LAMP_BULB."""
    parts = []
    base = _cyl(f'{prefix}_base', .075, .022, (0, 0, .011), 'Z', 24, .006)
    arm1 = K.tube(f'{prefix}_arm1', [(0, 0, .02), (.02, .02, .2), (.03, .04, .34)], .009, sides=8, tag='gold')
    arm2 = K.tube(f'{prefix}_arm2', [(.03, .04, .34), (.0, -.06, .42), (-.04, -.14, .41)], .008, sides=8, tag='gold')
    joint = _cyl(f'{prefix}_joint', .016, .02, (.03, .04, .34), 'X', 14, .003)
    shade = K.lathe(f'{prefix}_shade', [(.075, -.07), (.07, -.05), (.04, 0), (.022, .02), (.0, .025)], segs=24,
                    tag='gold', loc=(-.05, -.16, .4), cap_top=False, cap_bot=False)
    shade.rotation_euler = (math.radians(-25), 0, 0)
    parts = [base, arm1, arm2, joint, shade]
    for o in parts:
        _paint_solid(o, '#4a6b5f' if o in (base, shade) else BRASS, .06, 31)
    _bake(parts, samples=6, dist=.05)
    for o in parts:
        W.assign(o, W.M('metal'))
    shade.data.materials[0] = W.M('metal')
    bulb = K.ico('LAMP_BULB', .025, loc=(-.05, -.16 - .02, .4 - .045), sub=1, tag='stone')
    W.solid(bulb, '#ffe2b0')
    W.assign(bulb, W.M('lamp'))
    root = W.empty('lamp', size=.1)
    for o in parts + [bulb]:
        o.parent = root
    return root, parts + [bulb]


def build_desk_items(prefix='items'):
    """Mug, two journals, a folded map, a pencil, a Tesela tile coaster. One merged mesh (M_Cloth vc)."""
    rnd = random.Random(5)
    objs = []
    mug = K.lathe(f'{prefix}_mug', [(.0, 0), (.04, 0), (.043, .01), (.043, .095), (.039, .095), (.039, .012),
                                    (.0, .012)], segs=22, tag='stone', loc=(0, 0, 0), cap_top=False, cap_bot=False)
    handle = K.tube(f'{prefix}_mug_h', [(.04, 0, .075), (.07, 0, .07), (.07, 0, .03), (.04, 0, .025)], .008,
                    sides=6, tag='stone')
    W.custom_paint(mug, lambda co, n, p: C('#e9e1d0') if co.z > .086 or n.z > .8 else C('#3f7f74'))
    W.solid(handle, '#3f7f74')
    coffee = _cyl(f'{prefix}_coffee', .038, .002, (0, 0, .08), 'Z', 18, 0)
    W.solid(coffee, '#3a2214')
    objs += [mug, handle, coffee]
    for i, (w, d, h, c, x, rz) in enumerate(((.17, .23, .028, '#7a4524', .0, .08), (.15, .21, .022, '#2f6f66', .005, -.06))):
        b = _box(f'{prefix}_book{i}', (w, d, h), (.25 + x, .05, .014 + i * .026), bevel=.004)
        W.custom_paint(b, lambda co, n, p, c=c: C(c) if abs(n.z) > .5 or True else C('#efe6d2'))
        b.rotation_euler.z = rz
        pages = _box(f'{prefix}_pages{i}', (w - .012, d - .006, h - .006), (.25 + x + .004, .05, .014 + i * .026),
                     bevel=.001, segs=1)
        pages.rotation_euler.z = rz
        W.solid(pages, '#efe6d2')
        objs += [b, pages]
    mp = _box(f'{prefix}_map', (.24, .17, .003), (-.32, .02, .0015), bevel=.001, segs=1)
    W.custom_paint(mp, lambda co, n, p: K.mixc(C('#e8d9b5'), C('#c8a874'),
                                               .4 + .4 * K.fbm(co * 30, 2, 3)) if n.z > .5 else C('#c8a874'))
    mp.rotation_euler.z = .25
    pencil = K.tube(f'{prefix}_pencil', [(-.2, -.08, .006), (-.06, -.11, .006)], .004, sides=6, tag='stone')
    W.solid(pencil, '#ffc21a')
    objs += [mp, pencil]
    coaster = []
    for i in range(2):
        for j in range(2):
            q = _box(f'{prefix}_coast{i}{j}', (.048, .048, .006), (-.09 + i * .05 - .025, .14 + j * .05 - .025, .003),
                     bevel=.003, segs=1)
            coaster.append(q)
    co_ob = K.join(coaster, f'{prefix}_coaster')
    peach, lilac = C(W.PAL['peach']), C(W.PAL['lilac'])
    W.custom_paint(co_ob, lambda co, n, p: K.mixc(peach, lilac, K.clamp01((co.x + .12) / .1)))
    objs.append(co_ob)
    for o in objs:
        o.data.materials.clear()
        o.data.materials.append(W.M('cloth'))
    return objs


def build_lantern(prefix, loc, scale=1.0):
    """Open brass lantern (cap, base, four bars) around a warm glow sphere named LANTERN_GLOW.
    Returns (metal_parts, glow). Open sides so the light reaches the scene."""
    L = Vector(loc)
    s = scale
    cap = K.lathe(f'{prefix}_cap', [(.085 * s, 0), (.06 * s, .05 * s), (.02 * s, .085 * s), (0, .09 * s)], segs=8,
                  tag='stone', loc=tuple(L + Vector((0, 0, .1 * s))), cap_top=False, cap_bot=True)
    base = _cyl(f'{prefix}_base', .075 * s, .025 * s, tuple(L + Vector((0, 0, -.12 * s))), 'Z', 8, .004)
    ring = K.tube(f'{prefix}_ring', [L + Vector((0, 0, .2 * s)), L + Vector((0, 0, .26 * s))], .01 * s, sides=6,
                  tag='stone')
    bars = [K.tube(f'{prefix}_bar{i}', [L + Vector((math.cos(a) * .07 * s, math.sin(a) * .07 * s, -.11 * s)),
                                        L + Vector((math.cos(a) * .07 * s, math.sin(a) * .07 * s, .1 * s))],
                   .006 * s, sides=5, tag='stone')
            for i, a in enumerate((math.pi / 4, 3 * math.pi / 4, 5 * math.pi / 4, 7 * math.pi / 4))]
    parts = [cap, base, ring] + bars
    for o in parts:
        W.solid(o, '#8a6a3c', .1, 2)
    glow = K.ico('LANTERN_GLOW', .055 * s, loc=tuple(L), sub=2, tag='stone', scale=(1, 1, 1.25))
    W.solid(glow, '#ffe2b0')
    W.assign(glow, W.M('lamp'))
    return parts, glow
