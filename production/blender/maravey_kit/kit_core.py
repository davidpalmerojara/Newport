# Vendored from davidpalmerojara/plataformgame @9d73d6c, tools/blender/kit_core.py (David Palmero's Mara Vey).
# Only change: palette path points at the vendored copy next to this file (maravey_kit/palette.js).
# VERDANT jungle-ruins kit — core helpers (Blender 5, bpy-as-module, headless).
# Geometry is built directly in world space (Blender Z-up, front = -Y, which becomes
# glTF +Z after export_yup). Every part is an object whose single material slot is a
# *tag* ("stone", "moss", "leaf", ...). Painting rules turn tags into vertex colors.
import bpy, bmesh, math, random, re, os
from mathutils import Vector, Matrix, noise

HERE = os.path.dirname(os.path.abspath(__file__))
REPO = os.path.abspath(os.path.join(HERE, '..', '..'))


# ----------------------------------------------------------------------------- palette
def _load_palette():
    txt = open(os.path.join(HERE, 'palette.js')).read()
    pal = {}
    for k, v in re.findall(r'(\w+)\s*:\s*0x([0-9a-fA-F]{6})', txt):
        pal[k] = tuple(int(v[i:i + 2], 16) / 255.0 for i in (0, 2, 4))
    return pal


PAL = _load_palette()


def C(name):
    return PAL[name]


def clamp01(x):
    return 0.0 if x < 0 else (1.0 if x > 1 else x)


def mixc(a, b, t):
    t = clamp01(t)
    return (a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t)


def mulc(a, s):
    return (a[0] * s, a[1] * s, a[2] * s)


def sstep(a, b, x):
    t = clamp01((x - a) / (b - a))
    return t * t * (3 - 2 * t)


def to_lin(c):
    return tuple((x / 12.92) if x <= 0.04045 else ((x + 0.055) / 1.055) ** 2.4 for x in c)


def fbm(p, octaves=3, seed=0.0):
    p = Vector(p) + Vector((seed * 17.13, seed * 9.71, seed * 5.37))
    s, a, f = 0.0, 0.5, 1.0
    for _ in range(octaves):
        s += a * noise.noise(p * f)
        a *= 0.5
        f *= 2.03
    return s * 1.6  # ~[-1, 1]


# ----------------------------------------------------------------------------- scene
def reset():
    for o in list(bpy.data.objects):
        bpy.data.objects.remove(o, do_unlink=True)
    for coll in (bpy.data.meshes, bpy.data.materials, bpy.data.curves, bpy.data.collections):
        for d in list(coll):
            coll.remove(d)


def mat(tag):
    return bpy.data.materials.get(tag) or bpy.data.materials.new(tag)


def link(ob):
    bpy.context.scene.collection.objects.link(ob)
    return ob


def obj_from_bm(bm, name, tag, pv=None, smooth=True, sharp_angle=None):
    """bmesh -> linked object with one material tag. pv = part variation (0..1) attribute."""
    me = bpy.data.meshes.new(name)
    bm.to_mesh(me)
    bm.free()
    ob = link(bpy.data.objects.new(name, me))
    if isinstance(tag, (list, tuple)):
        for t in tag:
            me.materials.append(mat(t))
    else:
        me.materials.append(mat(tag))
    if pv is None:
        pv = random.random()
    a = me.attributes.get('pv') or me.attributes.new('pv', 'FLOAT', 'POINT')
    a.data.foreach_set('value', [pv] * len(me.vertices))
    if 'g' not in me.attributes:
        me.attributes.new('g', 'FLOAT', 'POINT')
    if smooth:
        me.shade_smooth()
        if sharp_angle is not None:
            me.set_sharp_from_angle(angle=math.radians(sharp_angle))
    return ob


def apply_mods(ob):
    dg = bpy.context.evaluated_depsgraph_get()
    ev = ob.evaluated_get(dg)
    me = bpy.data.meshes.new_from_object(ev, preserve_all_data_layers=True, depsgraph=dg)
    old = ob.data
    ob.modifiers.clear()
    ob.data = me
    me.name = old.name
    bpy.data.meshes.remove(old)
    return ob


def bevel_mod(ob, width, segs=2, angle=30, profile=0.5, apply=True):
    m = ob.modifiers.new('bev', 'BEVEL')
    m.width = width
    m.segments = segs
    m.limit_method = 'ANGLE'
    m.angle_limit = math.radians(angle)
    m.profile = profile
    m.use_clamp_overlap = True
    m.miter_outer = 'MITER_ARC'
    if apply:
        apply_mods(ob)
    return ob


def subsurf(ob, levels=1, apply=True):
    m = ob.modifiers.new('sub', 'SUBSURF')
    m.levels = levels
    m.render_levels = levels
    if apply:
        apply_mods(ob)
    return ob


def smooth(ob, angle=None):
    ob.data.shade_smooth()
    if angle is not None:
        ob.data.set_sharp_from_angle(angle=math.radians(angle))
    return ob


def displace(ob, amp, freq, seed=0.0, axes=(1, 1, 1), fn=None):
    """Low-frequency noise wobble -> hand-carved imperfection. fn(co)->weight."""
    s = Vector((seed * 3.1, seed * 7.7, seed * 1.3))
    for v in ob.data.vertices:
        w = fn(v.co) if fn else 1.0
        if w == 0:
            continue
        d = noise.noise_vector(v.co * freq + s)
        v.co += Vector((d.x * axes[0], d.y * axes[1], d.z * axes[2])) * amp * w
    ob.data.update()
    return ob


def roundify(ob, center, half, e=3.0, axes=(1, 1, 1), amount=1.0):
    """Project a box-ish mesh toward a superellipsoid (exponent e) -> rounded, carved-boulder mass."""
    c = Vector(center)
    for v in ob.data.vertices:
        q = [(v.co[i] - c[i]) / half[i] if axes[i] else 0.0 for i in range(3)]
        inf = max(abs(x) for x in q)
        if inf < 1e-6:
            continue
        ne = sum(abs(x) ** e for x in q) ** (1.0 / e)
        k = 1 + (inf / ne - 1) * amount
        for i in range(3):
            if axes[i]:
                v.co[i] = c[i] + (v.co[i] - c[i]) * k
    ob.data.update()
    return ob


def deform(ob, fn):
    for v in ob.data.vertices:
        v.co = fn(v.co.copy())
    ob.data.update()
    return ob


def set_g(ob, fn):
    """Write the per-vertex gradient attribute 'g' from fn(co)."""
    a = ob.data.attributes['g']
    for i, v in enumerate(ob.data.vertices):
        a.data[i].value = fn(v.co)
    return ob


def join(objs, name):
    objs = [o for o in objs if o is not None]
    if len(objs) == 1:
        objs[0].name = name
        objs[0].data.name = name
        return objs[0]
    with bpy.context.temp_override(active_object=objs[0], object=objs[0],
                                   selected_objects=objs, selected_editable_objects=objs):
        bpy.ops.object.join()
    ob = objs[0]
    ob.name = name
    ob.data.name = name
    return ob


def delete(ob):
    me = ob.data
    bpy.data.objects.remove(ob, do_unlink=True)
    if me and me.users == 0:
        bpy.data.meshes.remove(me)


def duplicate(ob, name=None):
    n = ob.copy()
    n.data = ob.data.copy()
    if name:
        n.name = name
    return link(n)


def transform(ob, mtx):
    ob.data.transform(mtx)
    ob.data.update()
    return ob


# ----------------------------------------------------------------------------- primitives
def densify(bm, res):
    """Bisect the mesh on a regular grid so vertex colors get enough resolution."""
    if not res:
        return
    xs = [v.co for v in bm.verts]
    for ax in range(3):
        lo = min(c[ax] for c in xs)
        hi = max(c[ax] for c in xs)
        n = int(round((hi - lo) / res))
        for k in range(1, n):
            co = Vector((0, 0, 0))
            co[ax] = lo + (hi - lo) * k / n
            no = Vector((0, 0, 0))
            no[ax] = 1
            bmesh.ops.bisect_plane(bm, geom=list(bm.verts) + list(bm.edges) + list(bm.faces), plane_co=co,
                                   plane_no=no)


def bevel_sharp(bm, offset, segs):
    bm.normal_update()
    edges = [e for e in bm.edges if len(e.link_faces) == 2 and
             e.link_faces[0].normal.angle(e.link_faces[1].normal, 0) > 0.5]
    bmesh.ops.bevel(bm, geom=edges, offset=offset, offset_type='OFFSET', segments=segs,
                    profile=0.5, affect='EDGES', clamp_overlap=True, miter_outer='ARC')


def box(name, size, loc=(0, 0, 0), tag='stone', bevel=0.06, segs=2, rot=None, pv=None, sharp=None, res=0.3):
    bm = bmesh.new()
    bmesh.ops.create_cube(bm, size=1.0)
    bmesh.ops.scale(bm, vec=Vector(size), verts=bm.verts)
    densify(bm, res)
    if bevel > 0:
        bevel_sharp(bm, bevel, segs)
    m = Matrix.Translation(Vector(loc))
    if rot is not None:
        m = m @ (rot if isinstance(rot, Matrix) else _euler(rot))
    bmesh.ops.transform(bm, matrix=m, verts=bm.verts)
    return obj_from_bm(bm, name, tag, pv, sharp_angle=sharp)


def _euler(r):
    from mathutils import Euler
    return Euler(r, 'XYZ').to_matrix().to_4x4()


def ico(name, radius, loc=(0, 0, 0), sub=2, tag='stone', scale=(1, 1, 1), pv=None):
    bm = bmesh.new()
    bmesh.ops.create_icosphere(bm, subdivisions=sub + 1, radius=radius)  # sub=2 -> 320 tris
    bmesh.ops.scale(bm, vec=Vector(scale), verts=bm.verts)
    bmesh.ops.translate(bm, vec=Vector(loc), verts=bm.verts)
    return obj_from_bm(bm, name, tag, pv)


def lathe(name, profile, segs=24, tag='stone', loc=(0, 0, 0), rfunc=None, cap_top=True, cap_bot=True,
          carve=None, pv=None, phase=0.0, sharp=None, zfunc=None):
    """Surface of revolution. profile=[(r,z),...] bottom->top.
    rfunc(theta, z, r, ring_index)->r ; zfunc(theta, z, ring)->z
    carve = dict(rows=(r0,r1), cells=fn(ring,seg)->bool, depth, inset) carves grooves (tag 'groove')."""
    bm = bmesh.new()
    gl = bm.verts.layers.float.new('g')
    rings = []
    zmin, zmax = profile[0][1], profile[-1][1]
    for ri, (r, z) in enumerate(profile):
        ring = []
        for s in range(segs):
            th = phase + 2 * math.pi * s / segs
            rr = rfunc(th, z, r, ri) if rfunc else r
            zz = zfunc(th, z, ri) if zfunc else z
            v = bm.verts.new((math.cos(th) * rr + loc[0], math.sin(th) * rr + loc[1], zz + loc[2]))
            v[gl] = (z - zmin) / max(1e-6, zmax - zmin)
            ring.append(v)
        rings.append(ring)
    grid = []
    for ri in range(len(rings) - 1):
        row = []
        for s in range(segs):
            a, b = rings[ri][s], rings[ri][(s + 1) % segs]
            c, d = rings[ri + 1][(s + 1) % segs], rings[ri + 1][s]
            row.append(bm.faces.new((a, b, c, d)))
        grid.append(row)
    if cap_bot and profile[0][0] > 1e-4:
        f = bm.faces.new(list(reversed(rings[0])))
    if cap_top and profile[-1][0] > 1e-4:
        bm.faces.new(rings[-1])
    bm.normal_update()
    if carve:
        r0, r1 = carve['rows']
        sel = [grid[ri][s] for ri in range(r0, r1) for s in range(segs) if carve['cells'](ri - r0, s)]
        if sel:
            res = bmesh.ops.inset_region(bm, faces=sel, thickness=carve.get('inset', 0.015),
                                         depth=-carve.get('depth', 0.05), use_even_offset=True)
            for f in sel:
                f.material_index = 1
            for f in res['faces']:
                f.material_index = 1
    tags = [tag, 'groove'] if carve else tag
    return obj_from_bm(bm, name, tags, pv, sharp_angle=sharp)


def frames_along(pts):
    """Parallel-transport frames along a polyline -> list of (tangent, normal, binormal)."""
    pts = [Vector(p) for p in pts]
    n = len(pts)
    tans = []
    for i in range(n):
        a = pts[max(0, i - 1)]
        b = pts[min(n - 1, i + 1)]
        tans.append((b - a).normalized())
    t0 = tans[0]
    ref = Vector((0, 0, 1)) if abs(t0.z) < 0.9 else Vector((1, 0, 0))
    nrm = t0.cross(ref).normalized()
    out = []
    for i in range(n):
        t = tans[i]
        nrm = (nrm - t * nrm.dot(t)).normalized()
        out.append((t, nrm, t.cross(nrm).normalized()))
    return out


def tube(name, pts, radii, sides=8, tag='bark', cap_start=True, cap_end=True, rfunc=None,
         pv=None, flatten=None, sharp=None, twist=0.0):
    """Sweep a circle along pts. radii: list or float. rfunc(i, theta)->scale.
    flatten: (sx, sy) ellipse scale of cross-section (in normal/binormal)."""
    pts = [Vector(p) for p in pts]
    if not isinstance(radii, (list, tuple)):
        radii = [radii] * len(pts)
    bm = bmesh.new()
    gl = bm.verts.layers.float.new('g')
    fr = frames_along(pts)
    rings = []
    n = len(pts)
    for i, (p, (t, nn, bb)) in enumerate(zip(pts, fr)):
        ring = []
        for s in range(sides):
            th = 2 * math.pi * s / sides + twist * i
            k = rfunc(i, th) if rfunc else 1.0
            fx, fy = flatten if flatten else (1, 1)
            if callable(flatten):
                fx, fy = flatten(i)
            off = nn * (math.cos(th) * fx) + bb * (math.sin(th) * fy)
            v = bm.verts.new(p + off * radii[i] * k)
            v[gl] = i / max(1, n - 1)
            ring.append(v)
        rings.append(ring)
    for i in range(n - 1):
        for s in range(sides):
            bm.faces.new((rings[i][s], rings[i][(s + 1) % sides], rings[i + 1][(s + 1) % sides], rings[i + 1][s]))
    if cap_start and radii[0] > 1e-4:
        bm.faces.new(list(reversed(rings[0])))
    if cap_end and radii[-1] > 1e-4:
        c = bm.verts.new(pts[-1] + fr[-1][0] * radii[-1] * 0.6)
        c[gl] = 1.0
        for s in range(sides):
            bm.faces.new((rings[-1][s], rings[-1][(s + 1) % sides], c))
    bm.normal_update()
    return obj_from_bm(bm, name, tag, pv, sharp_angle=sharp)


def bezier_pts(p0, p1, p2, p3, n):
    p0, p1, p2, p3 = map(Vector, (p0, p1, p2, p3))
    out = []
    for i in range(n):
        t = i / (n - 1)
        u = 1 - t
        out.append(p0 * u * u * u + p1 * 3 * u * u * t + p2 * 3 * u * t * t + p3 * t * t * t)
    return out


def prism(name, polys, origin, ux, uy, z0, z1, tag='groove', pv=0.5):
    """Extrude 2D polygons (list of [(x,y)...] CCW) in the frame (origin, ux, uy, n=ux x uy)
    from depth z0 to z1 along n. Used for boolean cutters and glow inlays."""
    origin, ux, uy = Vector(origin), Vector(ux).normalized(), Vector(uy).normalized()
    nz = ux.cross(uy).normalized()
    bm = bmesh.new()
    for poly in polys:
        area = sum(poly[i][0] * poly[(i + 1) % len(poly)][1] - poly[(i + 1) % len(poly)][0] * poly[i][1]
                   for i in range(len(poly)))
        if area < 0:
            poly = list(reversed(poly))
        lo = [bm.verts.new(origin + ux * x + uy * y + nz * z0) for x, y in poly]
        hi = [bm.verts.new(origin + ux * x + uy * y + nz * z1) for x, y in poly]
        k = len(poly)
        bm.faces.new(list(reversed(lo)))
        bm.faces.new(hi)
        for i in range(k):
            bm.faces.new((lo[i], lo[(i + 1) % k], hi[(i + 1) % k], hi[i]))
    bmesh.ops.triangulate(bm, faces=bm.faces)
    bm.normal_update()
    ob = obj_from_bm(bm, name, tag, pv, smooth=False)
    return ob


def carve(target, cutters, tag='groove', solver='EXACT'):
    """Boolean-difference the cutters out of target; carved faces get `tag`."""
    coll = bpy.data.collections.new('cutters')
    bpy.context.scene.collection.children.link(coll)
    for c in cutters:
        c.data.materials.clear()
        c.data.materials.append(mat(tag))
        for uc in list(c.users_collection):
            uc.objects.unlink(c)
        coll.objects.link(c)
    m = target.modifiers.new('bool', 'BOOLEAN')
    m.operation = 'DIFFERENCE'
    m.solver = solver
    m.operand_type = 'COLLECTION'
    m.collection = coll
    m.material_mode = 'TRANSFER'
    if solver == 'EXACT':
        m.use_self = True
        m.use_hole_tolerant = True
    apply_mods(target)
    for c in cutters:
        delete(c)
    bpy.data.collections.remove(coll)
    return target


def union(target, others, solver='EXACT'):
    coll = bpy.data.collections.new('uni')
    bpy.context.scene.collection.children.link(coll)
    for c in others:
        for uc in list(c.users_collection):
            uc.objects.unlink(c)
        coll.objects.link(c)
    m = target.modifiers.new('bool', 'BOOLEAN')
    m.operation = 'UNION'
    m.solver = solver
    m.operand_type = 'COLLECTION'
    m.collection = coll
    m.material_mode = 'TRANSFER'
    apply_mods(target)
    for c in others:
        delete(c)
    bpy.data.collections.remove(coll)
    return target


# ----------------------------------------------------------------------------- 2D glyph shapes
def circle2(cx, cy, r, n=16, a0=0.0):
    return [(cx + math.cos(a0 + 2 * math.pi * i / n) * r, cy + math.sin(a0 + 2 * math.pi * i / n) * r) for i in range(n)]


def rect2(x0, y0, x1, y1):
    return [(x0, y0), (x1, y0), (x1, y1), (x0, y1)]


def ring2_parts(cx, cy, r0, r1, n=16):
    """Annulus as n convex quads (booleans are happier with convex pieces)."""
    out = []
    for i in range(n):
        a, b = 2 * math.pi * i / n, 2 * math.pi * (i + 1) / n
        out.append([(cx + math.cos(a) * r0, cy + math.sin(a) * r0), (cx + math.cos(a) * r1, cy + math.sin(a) * r1),
                    (cx + math.cos(b) * r1, cy + math.sin(b) * r1), (cx + math.cos(b) * r0, cy + math.sin(b) * r0)])
    return out


def sun_glyph(r=0.5, rays=8, core=0.42, ring_w=0.12):
    """Original sun sigil: solid core disc, outer ring, wedge rays."""
    parts = [circle2(0, 0, r * core * 0.62, 16)]
    parts += ring2_parts(0, 0, r * core, r * (core + ring_w * 1.25), 20)
    for i in range(rays):
        a = 2 * math.pi * i / rays + math.pi / rays
        w = 0.19 if i % 2 == 0 else 0.13
        r0 = r * (core + ring_w * 1.25 + 0.08)
        r1 = r * (1.0 if i % 2 == 0 else 0.82)
        parts.append([(math.cos(a - w) * r0, math.sin(a - w) * r0), (math.cos(a) * r1, math.sin(a) * r1),
                      (math.cos(a + w) * r0, math.sin(a + w) * r0)])
    return parts


def fret_glyph(s=0.5, w=0.1):
    """Square step-spiral (greca) — reads as ancient carving at thumbnail size."""
    # bars of an inward square spiral, drawn in a [-s, s] box
    b = []
    a = s
    b.append(rect2(-a, -a, a, -a + w))          # bottom
    b.append(rect2(a - w, -a, a, a))            # right
    b.append(rect2(-a + w * 2.2, a - w, a, a))  # top
    b.append(rect2(-a + w * 2.2, -a + w * 3.2, -a + w * 3.2, a))  # inner left down
    b.append(rect2(-a + w * 2.2, -a + w * 3.2, a - w * 2.2, -a + w * 4.2))
    b.append(rect2(a - w * 3.2, -a + w * 3.2, a - w * 2.2, a - w * 2.4))
    b.append(rect2(-a, -a, -a + w, a - w * 1.2))  # outer left
    return b


def eye_glyph(s=0.5):
    """Almond eye with pupil + four stepped corner hooks (relic emblem)."""
    parts = []
    n = 14
    top = [(-s * 0.85 + 1.7 * s * 0.85 * i / (n - 1), 0) for i in range(n)]
    # almond outline as convex strips (upper+lower lens)
    for sign in (1, -1):
        for i in range(n - 1):
            x0 = top[i][0]
            x1 = top[i + 1][0]
            def h(x):
                u = x / (s * 0.85)
                return sign * s * 0.42 * (1 - u * u)
            parts.append([(x0, 0), (x1, 0), (x1, h(x1)), (x0, h(x0))] if sign > 0 else
                         [(x0, h(x0)), (x1, h(x1)), (x1, 0), (x0, 0)])
    return parts


# ----------------------------------------------------------------------------- moss builders
def moss_slab(name, outline, z_top, thick=0.14, over=0.06, drop=0.12, drips=5, drip_len=(0.2, 0.5),
              lump=0.05, seed=0, dome=0.08, sub=1, tag='moss', n=None, clumps=0, clump_r=(0.08, 0.16), clump_zone=(0.25, 1.02)):
    """Lumpy moss cap draped over a (convex-ish) outline at height z_top, hanging over the edges."""
    rnd = random.Random(seed)
    pts = [Vector((p[0], p[1], 0)) for p in outline]
    if n and n != len(pts):
        pts = resample_closed(pts, n)
    cen = sum(pts, Vector()) / len(pts)
    N = len(pts)
    drip_at = {}
    for _ in range(drips):
        i = rnd.randrange(N)
        L = rnd.uniform(*drip_len)
        drip_at[i] = L
        drip_at[(i + 1) % N] = max(drip_at.get((i + 1) % N, 0), L * 0.55)
        drip_at[(i - 1) % N] = max(drip_at.get((i - 1) % N, 0), L * 0.45)
    bm = bmesh.new()
    gl = bm.verts.layers.float.new('g')
    rings = []
    # rings from centre-top outward and down: (scale, dz, extra_out)
    spec = [(0.35, thick + dome, 0), (0.7, thick + dome * 0.6, 0), (0.93, thick * 0.9, 0),
            (1.0, thick * 0.35, over), (1.0, -drop, over * 0.9), (1.0, -drop - 0.05, over * 0.2)]
    for k, (sc, dz, ex) in enumerate(spec):
        ring = []
        for i, p in enumerate(pts):
            d = p - cen
            dn = d.normalized() if d.length > 1e-6 else Vector((1, 0, 0))
            q = cen + d * sc + dn * ex
            z = z_top + dz
            if k >= 4:
                j = rnd.uniform(0.0, 0.07)
                z -= drip_at.get(i, 0) + j
            v = bm.verts.new((q.x, q.y, z))
            v[gl] = k / (len(spec) - 1)
            ring.append(v)
        rings.append(ring)
    c = bm.verts.new((cen.x, cen.y, z_top + thick + dome * 1.1))
    for i in range(N):
        bm.faces.new((c, rings[0][i], rings[0][(i + 1) % N]))
    for k in range(len(rings) - 1):
        for i in range(N):
            bm.faces.new((rings[k][i], rings[k + 1][i], rings[k + 1][(i + 1) % N], rings[k][(i + 1) % N]))
    bm.normal_update()
    ob = obj_from_bm(bm, name, tag, rnd.random())
    displace(ob, lump, 3.2, seed=seed)
    displace(ob, lump * 0.5, 7.5, seed=seed + 1)
    if sub:
        subsurf(ob, sub)
    parts = [ob]
    for k in range(clumps):
        i = rnd.randrange(N)
        u = rnd.uniform(*clump_zone)
        p = cen + (pts[i] - cen) * u
        r = rnd.uniform(*clump_r)
        zc = z_top + thick * (1.0 if u < 0.9 else 0.6) + dome * (1 - u) * 0.8
        cl = ico(f'{name}_cl{k}', r, loc=(p.x, p.y, zc), sub=2 if r > 0.18 else 1, tag=tag,
                 scale=(rnd.uniform(0.9, 1.4), rnd.uniform(0.9, 1.4), 0.55), pv=rnd.random())
        displace(cl, r * 0.25, 2.5 / r, seed=seed + k)
        smooth(cl)
        parts.append(cl)
    return join(parts, name) if len(parts) > 1 else ob


def resample_closed(pts, n):
    pts = [Vector(p) for p in pts]
    segs = [(pts[i], pts[(i + 1) % len(pts)]) for i in range(len(pts))]
    L = sum((b - a).length for a, b in segs)
    out = []
    step = L / n
    acc = 0.0
    si = 0
    t_in = 0.0
    for k in range(n):
        target = k * step
        while True:
            a, b = segs[si]
            l = (b - a).length
            if acc + l >= target or si == len(segs) - 1:
                u = (target - acc) / max(l, 1e-9)
                out.append(a.lerp(b, u))
                break
            acc += l
            si += 1
    return out


def rrect_outline(hx, hy, r, n_per=6, cx=0, cy=0):
    """Rounded rectangle outline CCW."""
    pts = []
    for (sx, sy, a0) in ((1, 1, 0), (-1, 1, 90), (-1, -1, 180), (1, -1, 270)):
        ccx, ccy = cx + sx * (hx - r), cy + sy * (hy - r)
        for i in range(n_per + 1):
            a = math.radians(a0 + 90 * i / n_per)
            pts.append((ccx + math.cos(a) * r, ccy + math.sin(a) * r))
    return pts


def circle_outline(r, n=24, cx=0, cy=0, wobble=0.0, seed=0):
    rnd = random.Random(seed)
    return [(cx + math.cos(2 * math.pi * i / n) * r * (1 + rnd.uniform(-wobble, wobble)),
             cy + math.sin(2 * math.pi * i / n) * r * (1 + rnd.uniform(-wobble, wobble))) for i in range(n)]


def moss_strands(prefix, anchors, lengths=(0.3, 0.9), seed=0, radius=0.042, tag='moss_strand'):
    """Hanging moss strands: list of anchor points (x,y,z)."""
    rnd = random.Random(seed)
    out = []
    for k, a in enumerate(anchors):
        a = Vector(a)
        L = rnd.uniform(*lengths)
        sway = Vector((rnd.uniform(-0.12, 0.12), rnd.uniform(-0.12, 0.12), 0))
        pts = []
        n = 8
        for i in range(n):
            t = i / (n - 1)
            pts.append(a + Vector((0, 0, -L * t)) + sway * (t * t) +
                       Vector((rnd.uniform(-0.03, 0.03), rnd.uniform(-0.03, 0.03), 0)) * min(1, i))
        rad = [radius * (1.0 - 0.8 * (i / (n - 1))) * (1.35 if i % 2 else 0.8) for i in range(n)]
        out.append(tube(f'{prefix}{k}', pts, rad, sides=4, tag=tag, cap_start=False, pv=rnd.random()))
    return out


# ----------------------------------------------------------------------------- painting
class Ctx:
    def __init__(self, **kw):
        self.height = 1.0
        self.grime = 0.6
        self.seed = 0.0
        self.__dict__.update(kw)


def rule_stone(co, n, a, ctx):
    pv = a['pv']
    f = fbm(co * 0.7, 3, ctx.seed)
    f2 = fbm(co * 2.3, 2, ctx.seed + 3)
    base = mixc(C('stoneMid'), C('stoneLight'), 0.45 + 0.45 * f + (pv - 0.5) * 0.6 + 0.15 * f2)
    base = mixc(base, C('stoneCoral'), sstep(0.1, 0.6, -fbm(co * 1.6, 2, ctx.seed + 21)) * 0.45)
    base = mixc(base, C('stonePeach'), sstep(0.2, 0.7, fbm(co * 0.45, 2, ctx.seed + 7)) * 0.35)
    lich = sstep(0.05, 0.5, fbm(co * 1.1 + Vector((4, 1, 2)), 3, ctx.seed + 11))
    base = mixc(base, C('stoneTeal'), 0.75 * lich)
    spots = sstep(0.45, 0.7, fbm(co * 4.5, 2, ctx.seed + 17))
    base = mixc(base, mixc(C('stoneDark'), C('stoneTeal'), 0.4), spots * 0.35)
    # grime / damp near the ground
    g = sstep(0.0, ctx.grime, co.z)
    base = mixc(mixc(C('stoneDark'), C('stoneTeal'), 0.3), base, 0.35 + 0.65 * g)
    # moss creeping on upward faces
    up = n.z
    m = sstep(0.55, 0.85, up) * sstep(-0.2, 0.25, fbm(co * 1.2, 3, ctx.seed + 5))
    mc = mixc(C('mossJade'), C('mossLime'), 0.25 + 0.5 * sstep(0.6, 1.0, up) + 0.25 * f2)
    base = mixc(base, mc, m)
    # green streaks running down the sides under the moss
    st = sstep(0.35, 0.8, fbm(Vector((co.x * 3.0, co.y * 3.0, co.z * 0.35)), 2, ctx.seed + 9)) * (1 - abs(up))
    base = mixc(base, mixc(C('grassDeep'), C('stoneTeal'), 0.5), st * 0.45)
    return base


def rule_stone_clean(co, n, a, ctx):
    """Same limestone but without moss (for small gameplay props)."""
    pv = a['pv']
    f = fbm(co * 1.3, 3, ctx.seed)
    base = mixc(C('stoneMid'), C('stoneLight'), 0.55 + 0.35 * f + (pv - 0.5) * 0.3)
    lich = sstep(0.15, 0.6, fbm(co * 2.0 + Vector((4, 1, 2)), 3, ctx.seed + 11))
    base = mixc(base, C('stoneTeal'), 0.45 * lich)
    g = sstep(0.0, ctx.grime, co.z)
    return mixc(C('stoneDark'), base, 0.45 + 0.55 * g)


def rule_groove(co, n, a, ctx):
    f = fbm(co * 3.0, 2, ctx.seed)
    c = mixc(C('stoneDark'), C('stoneShadow'), 0.3 + 0.2 * f)
    return mixc(c, C('grassDeep'), 0.15)


def rule_moss(co, n, a, ctx):
    up = n.z
    pv = a['pv']
    f = fbm(co * 2.6, 3, ctx.seed + 2)
    f2 = fbm(co * 7.0, 2, ctx.seed + 9)
    under = mixc(C('leafDark'), C('grassDeep'), 0.45 + 0.3 * f)
    mid = mixc(C('grassDeep'), C('mossJade'), 0.5 + 0.3 * f)
    top = mixc(mixc(C('grassDeep'), C('mossJade'), 0.75), C('grassMid'), 0.35 + 0.35 * f)
    c = mixc(under, mid, sstep(-0.6, 0.1, up))
    c = mixc(c, top, sstep(0.25, 0.85, up))
    lime = sstep(0.55, 1.0, up) * sstep(0.15, 0.6, f + (pv - 0.5) * 1.0)
    c = mixc(c, C('mossLime'), lime * 0.75)
    c = mulc(c, 0.9 + 0.2 * f2)
    return c


def rule_moss_strand(co, n, a, ctx):
    g = a['g']
    base = mixc(mixc(C('leafDark'), C('stoneTeal'), 0.35), C('mossJade'), 0.35 + 0.3 * a['pv'])
    return mixc(base, mixc(C('stoneTeal'), C('mossLime'), 0.55), g * 0.75)


def rule_bark(co, n, a, ctx):
    f = fbm(co * 1.6, 3, ctx.seed)
    rid = fbm(Vector((co.x * 5, co.y * 5, co.z * 0.6)), 2, ctx.seed + 4)
    c = mixc(C('woodDark'), C('rootBrown'), 0.65 + 0.4 * f + 0.4 * rid)
    c = mixc(c, C('stoneMid'), 0.18)
    c = mixc(c, C('stoneTeal'), sstep(0.15, 0.6, fbm(co * 0.8, 2, ctx.seed + 8)) * 0.45)
    # moss on top of roots / branches
    m = sstep(0.45, 0.85, n.z) * sstep(-0.2, 0.3, fbm(co * 1.5, 2, ctx.seed + 1))
    c = mixc(c, mixc(C('mossJade'), C('mossLime'), 0.3 + 0.4 * f), m * 0.9)
    return c


def rule_wood(co, n, a, ctx):
    pv = a['pv']
    grain = math.sin((co.x + co.y) * 3.0 + fbm(co * 2.0, 2, ctx.seed) * 4.0) * 0.5 + 0.5
    c = mixc(C('woodDark'), C('woodLight'), 0.7 + (pv - 0.5) * 0.45 + 0.2 * grain - 0.1)
    c = mixc(c, C('rope'), 0.18 + 0.15 * pv)   # sun-bleached
    return c


def rule_wood_dark(co, n, a, ctx):
    pv = a['pv']
    return mixc(C('woodDark'), C('woodLight'), 0.18 + 0.2 * pv + 0.1 * fbm(co * 3, 2, ctx.seed))


def rule_rope(co, n, a, ctx):
    return mixc(C('rope'), C('woodLight'), 0.25 + 0.3 * fbm(co * 6, 2, ctx.seed))


def rule_leaf(co, n, a, ctx):
    g = a['g']
    pv = a['pv']
    c = mixc(mixc(C('leafDark'), C('grassDeep'), 0.5), C('grassMid'), sstep(0.0, 0.6, g) * 0.95 + (pv - 0.5) * 0.3)
    c = mixc(c, C('grassTop'), sstep(0.45, 1.0, g) * 0.6)
    c = mixc(c, C('leafTeal'), sstep(0.3, 0.8, fbm(co * 1.5, 2, ctx.seed)) * 0.25)
    return c


def rule_leaf_teal(co, n, a, ctx):
    g = a['g']
    pv = a['pv']
    c = mixc(C('leafDark'), mixc(C('leafTeal'), C('grassMid'), 0.4), 0.3 + sstep(0.0, 0.8, g) * 0.7 + (pv - 0.5) * 0.3)
    c = mixc(c, C('grassTop'), sstep(0.6, 1.0, g) * 0.35)
    return c


def rule_canopy(co, n, a, ctx):
    up = n.z
    f = fbm(co * 0.35, 3, ctx.seed)
    c = mixc(C('leafDark'), C('grassDeep'), sstep(-0.9, -0.1, up))
    c = mixc(c, C('grassMid'), sstep(-0.2, 0.6, up) * (0.75 + 0.25 * f))
    c = mixc(c, C('grassTop'), sstep(0.4, 1.0, up) * (0.7 + 0.3 * f))
    c = mixc(c, C('grassTip'), sstep(0.8, 1.0, up) * sstep(0.0, 0.6, f) * 0.35)
    c = mixc(c, C('leafTeal'), sstep(0.2, 0.8, fbm(co * 0.25, 2, ctx.seed + 3)) * 0.3)
    return c


def rule_stem(co, n, a, ctx):
    return mixc(C('grassDeep'), C('grassMid'), a['g'] * 0.7)


def rule_gold(co, n, a, ctx):
    up = n.z
    c = mixc(C('goldDark'), C('gold'), 0.55 + 0.45 * up)
    c = mixc(c, C('goldLight'), sstep(0.5, 1.0, up) * 0.6)
    return c


def rule_flower_red(co, n, a, ctx):
    g = a['g']
    c = mixc(C('flowerRed'), C('flowerOrange'), sstep(0.45, 0.85, g))
    c = mixc(c, C('flowerYellow'), sstep(0.82, 1.0, g) * 0.9)
    return c


def rule_flower_mag(co, n, a, ctx):
    return mixc(C('flowerMagenta'), C('flowerViolet'), 0.15 + 0.2 * fbm(co * 8, 1, ctx.seed))


def rule_flower_white(co, n, a, ctx):
    return mixc(C('flowerWhite'), C('flowerYellow'), 0.35)


def rule_coconut(co, n, a, ctx):
    return mixc(C('woodDark'), C('grassDeep'), 0.35)


def rule_palm(co, n, a, ctx):
    # ringed trunk: 'g' along trunk; rings darken via fract
    g = a['g']
    ring = abs(math.sin(g * math.pi * 26))
    c = mixc(C('woodDark'), C('woodLight'), 0.25 + 0.35 * ring + 0.1 * fbm(co * 3, 2, ctx.seed))
    c = mixc(c, C('stoneMid'), 0.25)
    c = mixc(c, C('grassDeep'), sstep(0.2, 0.0, g) * 0.3)
    return c


def rule_glow(co, n, a, ctx):
    return C('glyphGlow')


def rule_earth(co, n, a, ctx):
    f = fbm(co * 1.2, 3, ctx.seed)
    c = mixc(C('earth'), C('rootBrown'), 0.5 + 0.4 * f)
    m = sstep(0.4, 0.9, n.z) * sstep(-0.3, 0.3, f + 0.2)
    return mixc(c, C('mossJade'), m * 0.8)


def rule_stone_old(co, n, a, ctx):
    """Older, darker basalt-limestone for the colossal guardian: teal-grey, heavy lichen."""
    pv = a['pv']
    f = fbm(co * 0.8, 3, ctx.seed)
    f2 = fbm(co * 2.6, 2, ctx.seed + 3)
    base = mixc(mixc(C('stoneMid'), C('stoneTeal'), 0.45), C('stoneLight'), 0.25 + 0.3 * f + 0.1 * f2 + (pv - 0.5) * 0.2)
    base = mixc(base, mixc(C('stoneDark'), C('stoneTeal'), 0.35), sstep(0.0, 0.6, -fbm(co * 1.3, 3, ctx.seed + 5)) * 0.6)
    lich = sstep(0.2, 0.6, fbm(co * 1.9, 3, ctx.seed + 11))
    base = mixc(base, mixc(C('stoneTeal'), C('mossJade'), 0.3), 0.55 * lich)
    g = sstep(0.0, ctx.grime, co.z)
    base = mixc(mixc(C('stoneDark'), C('grassDeep'), 0.3), base, 0.4 + 0.6 * g)
    up = n.z
    m = sstep(0.5, 0.85, up) * sstep(-0.3, 0.2, fbm(co * 1.2, 3, ctx.seed + 5))
    base = mixc(base, mixc(C('mossJade'), C('mossLime'), 0.3 + 0.3 * f2), m)
    st = sstep(0.3, 0.75, fbm(Vector((co.x * 2.5, co.y * 2.5, co.z * 0.3)), 2, ctx.seed + 9)) * (1 - abs(up))
    return mixc(base, mixc(C('grassDeep'), C('stoneDark'), 0.4), st * 0.5)


def rule_paint(co, n, a, ctx):
    f = fbm(co * 9.0, 2, ctx.seed + 4)
    c = mixc(C('heroScarfDark'), C('heroScarf'), 0.6 + 0.3 * f)
    return mixc(c, C('woodLight'), sstep(0.3, 0.7, f) * 0.35)  # chipped paint


def rule_rock(co, n, a, ctx):
    base = rule_stone_old(co, n, a, ctx)
    up = n.z
    f = fbm(co * 1.8, 3, ctx.seed + 31)
    m = sstep(0.45, 0.8, up) * sstep(-0.1, 0.25, f)
    return mixc(base, rule_moss(co, n, a, ctx), m)


RULES = {
    'rock': rule_rock,
    'paint': rule_paint,
    'stone_old': rule_stone_old,
    'stone': rule_stone, 'stone_clean': rule_stone_clean, 'groove': rule_groove, 'moss': rule_moss,
    'moss_strand': rule_moss_strand, 'bark': rule_bark, 'wood': rule_wood, 'wood_dark': rule_wood_dark,
    'rope': rule_rope, 'leaf': rule_leaf, 'leaf_teal': rule_leaf_teal, 'canopy': rule_canopy, 'stem': rule_stem,
    'gold': rule_gold, 'flower_red': rule_flower_red, 'flower_mag': rule_flower_mag,
    'flower_white': rule_flower_white, 'coconut': rule_coconut, 'palm': rule_palm, 'glow': rule_glow,
    'earth': rule_earth,
}


def paint(ob, ctx, rules=None):
    rules = dict(RULES, **(rules or {}))
    me = ob.data
    if 'Col' in me.color_attributes:
        me.color_attributes.remove(me.color_attributes['Col'])
    col = me.color_attributes.new('Col', 'FLOAT_COLOR', 'CORNER')
    pv = me.attributes['pv'].data if 'pv' in me.attributes else None
    ga = me.attributes['g'].data if 'g' in me.attributes else None
    names = [m.name if m else 'stone' for m in me.materials] or ['stone']
    cn = me.corner_normals
    mw = ob.matrix_world
    nm = mw.to_3x3()
    loops = me.loops
    verts = me.vertices
    cache = {}
    for poly in me.polygons:
        tag = names[poly.material_index] if poly.material_index < len(names) else names[0]
        tag = tag.split('.')[0]
        rule = rules.get(tag, rule_stone)
        for li in poly.loop_indices:
            vi = loops[li].vertex_index
            co = mw @ verts[vi].co
            n = (nm @ cn[li].vector).normalized()
            a = {'pv': pv[vi].value if pv else 0.5, 'g': ga[vi].value if ga else 0.0}
            c = rule(co, n, a, ctx)
            col.data[li].color = (*to_lin(c), 1.0)
    return ob


def bake_ao(objs, dist=1.0, samples=24, ground=True):
    sc = bpy.context.scene
    sc.render.engine = 'CYCLES'
    sc.cycles.device = 'CPU'
    sc.cycles.samples = samples
    if sc.world is None:
        sc.world = bpy.data.worlds.new('W')
    sc.world.light_settings.distance = dist
    for ob in objs:
        me = ob.data
        if 'AO' in me.color_attributes:
            me.color_attributes.remove(me.color_attributes['AO'])
        me.color_attributes.new('AO', 'FLOAT_COLOR', 'POINT')
        me.color_attributes.active_color_name = 'AO'
        if not me.materials:
            me.materials.append(mat('stone'))
    gp = None
    if ground:
        bm = bmesh.new()
        bmesh.ops.create_grid(bm, x_segments=1, y_segments=1, size=200)
        gme = bpy.data.meshes.new('ground')
        bm.to_mesh(gme)
        bm.free()
        gp = link(bpy.data.objects.new('ground', gme))
    for o in bpy.context.scene.objects:
        o.select_set(False)
    for ob in objs:
        ob.select_set(True)
    bpy.context.view_layer.objects.active = objs[0]
    with bpy.context.temp_override(active_object=objs[0], object=objs[0], selected_objects=objs,
                                   selected_editable_objects=objs):
        bpy.ops.object.bake(type='AO', target='VERTEX_COLORS')
    if gp:
        delete(gp)


def finalize(ob, ctx, ao_strength=0.75, ao_floor=0.30, top_light=0.14, keep_ao_on=None):
    """Col *= AO (remapped) * gentle top lightening; strips helper attrs & materials."""
    me = ob.data
    col = me.color_attributes['Col'].data
    ao = me.color_attributes['AO'].data if 'AO' in me.color_attributes else None
    cn = me.corner_normals
    nm = ob.matrix_world.to_3x3()
    H = max(ctx.height, 1e-3)
    for li, lp in enumerate(me.loops):
        c = col[li].color
        k = 1.0
        if ao is not None:
            v = ao[lp.vertex_index].color[0]
            v = ao_floor + (1 - ao_floor) * (v ** 0.85)
            k *= 1 - ao_strength + ao_strength * v
        n = (nm @ cn[li].vector).normalized()
        z = (ob.matrix_world @ me.vertices[lp.vertex_index].co).z
        k *= 1.0 + top_light * (0.6 * max(n.z, 0) + 0.4 * clamp01(z / H))
        col[li].color = (c[0] * k, c[1] * k, c[2] * k, 1.0)
    for nme in ('AO',):
        if nme in me.color_attributes:
            me.color_attributes.remove(me.color_attributes[nme])
    for nme in ('pv', 'g'):
        if nme in me.attributes:
            me.attributes.remove(me.attributes[nme])
    me.color_attributes.active_color_name = 'Col'
    me.color_attributes.render_color_index = me.color_attributes.active_color_index
    for uv in list(me.uv_layers):
        me.uv_layers.remove(uv)
    me.materials.clear()
    me.validate(clean_customdata=False)
    return ob


def export_asset(name, groups, glows, out_dir, ctx, ao_dist=1.0, ao_strength=0.75, ao_floor=0.30,
                 top_light=0.14, samples=24, bake=True, max_tris=None):
    """groups: dict childName -> object (already joined); glows: list of objects (names end with _Glow)."""
    objs = list(groups.values())
    if max_tris:
        def ntris(o):
            o.data.calc_loop_triangles()
            return len(o.data.loop_triangles)
        tot = sum(ntris(o) for o in objs)
        if tot > max_tris:
            ratio = max_tris / tot
            for o in objs:
                m = o.modifiers.new('dec', 'DECIMATE')
                m.decimate_type = 'COLLAPSE'
                m.ratio = ratio
                m.use_collapse_triangulate = True
                apply_mods(o)
            print(f'[kit] decimated {name}: {tot} -> {sum(ntris(o) for o in objs)} tris')
    for g in objs + glows:
        if not g.data.materials:
            g.data.materials.append(mat('stone'))
    for g in objs:
        paint(g, ctx)
    for g in glows:
        paint(g, ctx, {'stone': rule_glow, 'groove': rule_glow})
    if bake:
        bake_ao(objs + glows, dist=ao_dist, samples=samples)
    for g in objs:
        finalize(g, ctx, ao_strength, ao_floor, top_light)
    for g in glows:
        finalize(g, ctx, 0.0, 1.0, 0.0)
    root = link(bpy.data.objects.new(name, None))
    for cname, g in groups.items():
        g.name = cname
        g.data.name = cname
        g.parent = root
    for g in glows:
        g.parent = root
        g.data.name = g.name
    for o in bpy.context.scene.objects:
        o.select_set(False)
    root.select_set(True)
    for g in objs + glows:
        g.select_set(True)
    path = os.path.join(out_dir, name + '.glb')
    with bpy.context.temp_override(active_object=root, selected_objects=[root] + objs + glows):
        bpy.ops.export_scene.gltf(filepath=path, export_format='GLB', use_selection=True,
                                  export_vertex_color='ACTIVE', export_all_vertex_colors=False,
                                  export_materials='NONE', export_texcoords=False, export_normals=True,
                                  export_yup=True, export_apply=False, export_extras=False,
                                  export_animations=False, export_skins=False, export_morph=False,
                                  export_cameras=False, export_lights=False)
    tris = sum(len(g.data.loop_triangles) if (g.data.calc_loop_triangles() or True) else 0 for g in objs + glows)
    return path, tris


def moss_ribbon(name, path, ups, half_w, thick=0.12, over=0.06, drop=0.1, drips=6, drip_len=(0.15, 0.4),
                lump=0.04, seed=0, sub=1, tag='moss', taper=0.12, clumps=0, clump_r=(0.1, 0.2)):
    """Moss draped along a path (e.g. the top of an arch). ups = surface normal per point."""
    rnd = random.Random(seed)
    path = [Vector(p) for p in path]
    ups = [Vector(u).normalized() for u in ups]
    n = len(path)
    sec = [(-1.0, -1.0, 1.0), (-1.0, 0.3, 1.0), (-0.7, 1.0, 0.0), (0.0, 1.15, 0.0), (0.7, 1.0, 0.0),
           (1.0, 0.3, 1.0), (1.0, -1.0, 1.0)]  # (side, up, is_edge)
    dr = [[0.0] * n, [0.0] * n]
    for _ in range(drips):
        e = rnd.randrange(2)
        i = rnd.randrange(1, n - 1)
        L = rnd.uniform(*drip_len)
        dr[e][i] = max(dr[e][i], L)
        dr[e][i - 1] = max(dr[e][i - 1], L * 0.4)
        dr[e][i + 1] = max(dr[e][i + 1], L * 0.4)
    bm = bmesh.new()
    gl = bm.verts.layers.float.new('g')
    rings = []
    for i in range(n):
        t = path[min(n - 1, i + 1)] - path[max(0, i - 1)]
        t.normalize()
        up = ups[i]
        side = t.cross(up).normalized()
        u = i / (n - 1)
        k = sstep(0.0, taper, u) * sstep(1.0, 1.0 - taper, u) if taper > 0 else 1.0
        k = 0.25 + 0.75 * k
        ring = []
        for j, (sx, su, edge) in enumerate(sec):
            w = half_w + (over if edge else 0) * k
            if su < 0:
                off = -(drop * k + dr[0 if sx < 0 else 1][i] * k)
            else:
                off = su * thick * k
            v = bm.verts.new(path[i] + side * sx * w + up * off)
            v[gl] = j / (len(sec) - 1)
            ring.append(v)
        rings.append(ring)
    m = len(sec)
    for i in range(n - 1):
        for j in range(m - 1):
            bm.faces.new((rings[i][j], rings[i][j + 1], rings[i + 1][j + 1], rings[i + 1][j]))
    bm.faces.new(list(reversed(rings[0])))
    bm.faces.new(rings[-1])
    bm.normal_update()
    ob = obj_from_bm(bm, name, tag, rnd.random())
    displace(ob, lump, 2.8, seed=seed)
    displace(ob, lump * 0.5, 7.0, seed=seed + 1)
    if sub:
        subsurf(ob, sub)
    parts = [ob]
    for c in range(clumps):
        i = rnd.randrange(n)
        r = rnd.uniform(*clump_r)
        t = path[min(n - 1, i + 1)] - path[max(0, i - 1)]
        side = t.normalized().cross(ups[i]).normalized()
        p = path[i] + ups[i] * thick * 0.9 + side * rnd.uniform(-half_w, half_w)
        cl = ico(f'{name}_cl{c}', r, loc=tuple(p), sub=1, tag=tag,
                 scale=(rnd.uniform(0.9, 1.4), rnd.uniform(0.9, 1.4), 0.6), pv=rnd.random())
        displace(cl, r * 0.25, 2.5 / r, seed=seed + c)
        smooth(cl)
        parts.append(cl)
    return join(parts, name) if len(parts) > 1 else ob


def hull_box(name, corners, tag='stone', bevel=0.05, segs=2, pv=None, sharp=None, res=0.25):
    """8 corners (bottom 4 CCW then top 4 CCW) -> beveled solid (for wedges, tapered blocks)."""
    bm = bmesh.new()
    v = [bm.verts.new(Vector(c)) for c in corners]
    for f in ((0, 3, 2, 1), (4, 5, 6, 7), (0, 1, 5, 4), (1, 2, 6, 5), (2, 3, 7, 6), (3, 0, 4, 7)):
        bm.faces.new([v[i] for i in f])
    bm.normal_update()
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    densify(bm, res)
    if bevel > 0:
        bevel_sharp(bm, bevel, segs)
    return obj_from_bm(bm, name, tag, pv, sharp_angle=sharp)


def moss_shell(name, src, thr=0.5, thick=0.1, mask=None, seed=0, lump=0.035, grow=0.015, sub=1, tag='moss',
               zmin=-1e9):
    """Moss that hugs `src`: copy its up-facing faces (optionally noise-masked), solidify outward."""
    bm = bmesh.new()
    bm.from_mesh(src.data)
    bm.transform(src.matrix_world)
    bm.normal_update()
    kill = []
    for f in bm.faces:
        c = f.calc_center_median()
        if f.normal.z < thr or c.z < zmin or f.calc_area() < 0.0015 or (mask and mask(c) < 0):
            kill.append(f)
    bmesh.ops.delete(bm, geom=kill, context='FACES')
    loose = [v for v in bm.verts if not v.link_faces]
    bmesh.ops.delete(bm, geom=loose, context='VERTS')
    for f in bm.faces:
        f.material_index = 0
    bm.normal_update()
    for v in bm.verts:
        v.co += v.normal * grow
    me_tmp = bpy.data.meshes.new(name)
    bm.to_mesh(me_tmp)
    bm.free()
    for a in list(me_tmp.attributes):
        if a.name in ('pv', 'g') or a.name.startswith('Col') or a.name == 'AO':
            try:
                me_tmp.attributes.remove(a)
            except Exception:
                pass
    me_tmp.materials.clear()
    ob = link(bpy.data.objects.new(name, me_tmp))
    me_tmp.materials.append(mat(tag))
    me_tmp.attributes.new('pv', 'FLOAT', 'POINT').data.foreach_set('value', [random.random()] * len(me_tmp.vertices))
    me_tmp.attributes.new('g', 'FLOAT', 'POINT')
    m = ob.modifiers.new('sol', 'SOLIDIFY')
    m.thickness = thick
    m.offset = 1.0
    m.use_even_offset = True
    m.use_rim = True
    m.use_quality_normals = True
    m.thickness_clamp = 2.0
    apply_mods(ob)
    displace(ob, lump, 3.0, seed=seed)
    if sub:
        subsurf(ob, sub)
    smooth(ob)
    return ob
