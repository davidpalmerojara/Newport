from io import BytesIO
from pathlib import Path

from fontTools.ttLib import TTFont
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parents[1]
RENDERS = ROOT / 'production/blender/renders'
OUTPUT = ROOT / 'assets/plates'
OUTPUT.mkdir(exist_ok=True)

for name in ('mara-night', 'mara-dusk', 'mara-clay', 'mara-tesela', 'mara-stairs', 'tesela-plate'):
    image = Image.open(RENDERS / f'{name}.png').convert('RGBA')
    for width in (720, 1440):
        image.resize((width, width * 5 // 6), Image.Resampling.LANCZOS).save(
            OUTPUT / f'{name}-{width}.webp', method=6, quality=87,
        )

sample = Image.new('RGBA', (1000, 800), '#e9e7de')
plate = Image.open(RENDERS / 'tesela-plate.png').convert('RGBA')
sample.alpha_composite(plate.resize((1000, 833), Image.Resampling.LANCZOS), (0, -16))
sample.convert('RGB').save(ROOT / 'assets/art/image-original.webp', lossless=True, method=6)
(RENDERS / 'image.rgba').write_bytes(sample.tobytes())

hero = Image.open(RENDERS / 'mara-night.png').convert('RGBA')
social = Image.new('RGBA', (1200, 630), '#101216')
social.alpha_composite(hero.resize((740, 617), Image.Resampling.LANCZOS), (490, 8))
font = TTFont(ROOT / 'assets/fonts/host-grotesk-latin.woff2')
font.flavor = None
buffer = BytesIO()
font.save(buffer)
draw = ImageDraw.Draw(social)
draw.multiline_text((70,120), 'David\nPalmero', fill='#efeee9', spacing=-4,
                    font=ImageFont.truetype(BytesIO(buffer.getvalue()), 108))
draw.text((75, 415), 'Frontend / Full Stack Developer', fill='#e7ad63',
          font=ImageFont.truetype(BytesIO(buffer.getvalue()), 25))
social.convert('RGB').save(OUTPUT / 'social.jpg', quality=90, optimize=True)
