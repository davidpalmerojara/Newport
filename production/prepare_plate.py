"""Sample the Mara Vey lighting plate into the physical Tesela relief."""
import json
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
RENDERS = ROOT / 'production/blender/renders'
source = Image.open(RENDERS / 'mara-tesela.png').convert('RGBA')
swatches = source.resize((30, 25), Image.Resampling.BOX)
cells = []
for r, g, b, a in swatches.getdata():
    # Empty tiles share the graphite mount. Keep the glazed highlights so the
    # same peach and lilac are visible on the stone and on the individual tiles.
    coverage = a / 255
    tone = tuple(round((dark + (ch - dark) * coverage) / 6) * 6
                 for dark, ch in zip((39, 36, 46), (r, g, b)))
    cells.append([*tone, round(coverage, 3)])
(RENDERS / 'mara-samples.json').write_text(json.dumps({'cols': 30, 'rows': 25, 'cells': cells}), encoding='utf-8')
