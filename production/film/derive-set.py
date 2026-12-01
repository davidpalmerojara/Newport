#!/usr/bin/env python3
"""Derive a smaller frame set of a film shot from its 1440 set (docs/DIRECCION.md §6.2, tier E0).

The desktop page defaults to the 1280 set (src/film/player.js pickSet); a shot that only ships
frames-1440 gets its frames-1280 from here, and the set is listed in its shotN.json so the
player can pick it. Lanczos down-scale, WebP method 6. Re-run after every new 1440 render.

    python3 production/film/derive-set.py assets/posters/shot2 [--width 1280] [--quality 45]
"""
import argparse
import json
import os
from concurrent.futures import ThreadPoolExecutor

from PIL import Image

ap = argparse.ArgumentParser()
ap.add_argument('shot', help='assets/posters/shotN')
ap.add_argument('--source', default='1440')
ap.add_argument('--width', type=int, default=1280)
ap.add_argument('--quality', type=int, default=45)
a = ap.parse_args()

name = os.path.basename(a.shot.rstrip('/'))
manifest_path = os.path.join(a.shot, f'{name}.json')
manifest = json.load(open(manifest_path))
src_dir = os.path.join(a.shot, f'frames-{a.source}')
dst_id = str(a.width)
dst_dir = os.path.join(a.shot, f'frames-{dst_id}')
os.makedirs(dst_dir, exist_ok=True)
files = sorted(f for f in os.listdir(src_dir) if f.endswith('.webp'))


def one(f):
    im = Image.open(os.path.join(src_dir, f)).convert('RGB')
    h = round(im.height * a.width / im.width)
    im.resize((a.width, h), Image.LANCZOS).save(os.path.join(dst_dir, f), 'WEBP', quality=a.quality, method=6)
    return h


with ThreadPoolExecutor(os.cpu_count() or 2) as pool:
    heights = list(pool.map(one, files))

src = manifest['sets'][a.source]
manifest['sets'][dst_id] = {
    'width': a.width,
    'height': heights[0],
    'quality': a.quality,
    'frames': len(files),
    'step': src.get('step', 1),
    'derived': f'frames-{a.source} (production/film/derive-set.py)',
}
json.dump(manifest, open(manifest_path, 'w'), indent=1)
size = sum(os.path.getsize(os.path.join(dst_dir, f)) for f in files)
print(f'{dst_dir}: {len(files)} frames, {size / 1048576:.1f} MB ({size / len(files) / 1024:.1f} KB per frame)')
