from io import BytesIO
from pathlib import Path

from fontTools.ttLib import TTFont
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / 'assets/cinema'
RENDERS = ROOT / 'production/blender/renders'

for name in ('arch', 'tesela'):
    model = Image.open(RENDERS / f'{name}.png').convert('RGBA')
    for width in (680, 1250):
        model.resize((width, width), Image.Resampling.LANCZOS).save(
            OUT / f'{name}-{width}.webp', method=6, quality=88,
        )

sample = Image.new('RGBA', (1000, 800), '#e8e4d8')
relief = Image.open(RENDERS / 'tesela.png').convert('RGBA')
sample.alpha_composite(relief.resize((1050, 1050), Image.Resampling.LANCZOS), (-25, -125))
sample.convert('RGB').save(ROOT / 'assets/art/image-original.webp', format='WEBP', lossless=True, method=6)
(RENDERS / 'image.rgba').write_bytes(sample.tobytes())

social = Image.new('RGBA', (1200, 630), '#171c1a')
arch = Image.open(RENDERS / 'arch.png').convert('RGBA')
social.alpha_composite(arch.resize((755, 755), Image.Resampling.LANCZOS), (480, -55))
font = TTFont(ROOT / 'assets/fonts/manrope-latin.woff2')
font.flavor = None
font_buffer = BytesIO()
font.save(font_buffer)
draw = ImageDraw.Draw(social)
draw.multiline_text((73, 115), 'David\nPalmero', fill='#f2eee5', spacing=0,
                    font=ImageFont.truetype(BytesIO(font_buffer.getvalue()), 106))
draw.text((77, 415), 'Frontend / Full Stack Developer', fill='#d2ad82',
          font=ImageFont.truetype(BytesIO(font_buffer.getvalue()), 24))
social.convert('RGB').save(OUT / 'social.jpg', quality=91, optimize=True)
