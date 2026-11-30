"""Export the adventure props: camera.glb, laptop.glb, stool.glb, liana.glb (+ liana.json), lamp.glb.

    /opt/bpy5/bin/python production/blender/aventura/build_props.py [-- --sheet]

--sheet renders a review sheet with Mara for scale into $ARTE_SCRATCH/props-sheet.png.
"""
import json
import math
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import bpy  # noqa: E402
import props as PR  # noqa: E402
import world as W  # noqa: E402
from world import K  # noqa: E402

ARGS = sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else []
KEEP = {'SCREEN', 'LAMP_BULB', 'ROPE', 'LEAVES', 'LEAF', 'STRAP'}


def merge_children(parent):
    """Join the mesh children of `parent` that share a material (keeps named contract meshes apart)."""
    groups = {}
    for o in list(parent.children):
        if o.type != 'MESH' or o.name in KEEP:
            continue
        groups.setdefault(o.data.materials[0].name, []).append(o)
    for mat, obs in groups.items():
        j = K.join(obs, parent.name.lower() + '_' + mat.replace('M_', '').lower())
        j.parent = parent


def export(name, root):
    objs = [root] + list(root.children_recursive)
    size = W.export_glb(W.OUT_MODELS / f'{name}.glb', objs)
    tris = W.tri_count(objs)
    print(f'[props] {name}.glb {tris} tris {size / 1024:.1f} KB  nodes: {[o.name for o in objs]}')
    return {'file': f'assets/models/{name}.glb', 'tris': tris, 'bytes': size}


report = {}
W.reset()
root, parts, sockets = PR.build_camera()
merge_children(root)
report['camera'] = export('camera', root)

W.reset()
root, LID = PR.build_laptop()
merge_children(root)
merge_children(LID)
report['laptop'] = export('laptop', root)

W.reset()
root, parts = PR.build_stool()
merge_children(root)
report['stool'] = export('stool', root)

W.reset()
root, parts = PR.build_lamp()
merge_children(root)
report['lamp'] = export('lamp', root)

W.reset()
root, rope, leaves, spec = PR.build_liana()
report['liana'] = export('liana', root)
pts = spec['points']
(W.OUT_MODELS / 'liana.json').write_text(json.dumps({
    'about': 'Centreline of the liana in three.js coords (metres, +Y up), from the top anchor downwards. '
             'Sweep a tube along it (radius per point) or drive a rope sim; leaves sit at curve parameter t '
             '(0 = anchor) with the given yaw angle (rad, around the rope) and scale; instance the LEAF mesh of '
             'liana.glb (stem at its origin, blade along +X). GRIP = t 0.42. Curve: new THREE.CatmullRomCurve3(points).',
    'length': 7.5, 'points': [W.to_three(p) for p in pts], 'radii': [round(r, 4) for r in spec['radii']],
    'leaves': spec['leaves'], 'grip_t': .42,
    'colors': {'rope': '#6b4228', 'ropeLight': '#b87a45', 'leaf': '#279a48', 'leafDark': '#0b5234'},
}, indent=1) + '\n')
(W.OUT_MODELS / 'props.json').write_text(json.dumps(report, indent=1) + '\n')

if '--sheet' not in ARGS:
    sys.exit(0)

# ------------------------------------------------------------------ review sheet (Mara for scale)
W.reset()
cam_root, _, _ = PR.build_camera()
cam_root.location = (-.9, 0, 1.35)
cam_root.scale = (4, 4, 4)
lap, LID = PR.build_laptop()
lap.location = (-.1, 0, .72)
lap.scale = (2, 2, 2)
st, _ = PR.build_stool()
st.location = (.6, 0, 0)
lamp, _ = PR.build_lamp()
lamp.location = (.15, .2, .72)
lamp.scale = (2, 2, 2)
items = PR.build_desk_items()
it = W.empty('items', (-.15, .1, 0))
for o in items:
    o.parent = it
it.location = (1.4, 0, .5)
it.scale = (2, 2, 2)
li, *_ = PR.build_liana()
li.location = (2.3, .2, 8.0)
m, arm = W.mara((1.6, .6, 0), 0, dict(W.POSES['stand']))
W.world('#2a3238', '#1a1f22', ambient='#5a6670', strength=.8)
W.sun('k', (-.5, -.7, .7), '#ffe0b8', 3.5)
W.area('f', (4, -5, 3), (0, 0, 1), 6, '#a8c8ff', 400)
W.set_fog('#20262a', 50, 0)
cam = W.camera('c', (.6, -7.5, 1.9), (.6, 0, 1.0), 40)
W.frame(cam, 1600, 900)
W.render(W.SCRATCH / 'props-sheet.png', 24)
