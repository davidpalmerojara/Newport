from PIL import Image, ImageDraw, ImageFont
from fontTools.ttLib import TTFont
from io import BytesIO
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
out=ROOT/'assets/art'
out.mkdir(parents=True,exist_ok=True)
im=Image.open(ROOT/'production/blender/renders/world-to-image.png').convert('RGBA')
bbox=im.getchannel('A').getbbox()
im=im.crop(bbox)
size=max(im.size)+120
canvas=Image.new('RGBA',(size,size))
canvas.alpha_composite(im,((size-im.width)//2,(size-im.height)//2-35))
for width in (720,1440):
    canvas.resize((width,width),Image.Resampling.LANCZOS).save(out/f'world-to-image-{width}.webp',quality=88,method=6)
sample=Image.new('RGBA',(1000,800),(226,232,225,255))
art=canvas.resize((1000,1000),Image.Resampling.LANCZOS)
sample.alpha_composite(art,(0,-105))
sample=sample.convert('RGB')
sample.save(out/'image-original.webp',lossless=True,method=6)
(ROOT/'production/blender/renders/image.rgba').write_bytes(sample.convert('RGBA').tobytes())
og=Image.new('RGB',(1200,630),(232,238,234))
piece=canvas.resize((690,690),Image.Resampling.LANCZOS)
og.paste(piece,(535,-30),piece)
draw=ImageDraw.Draw(og)
manrope=TTFont(ROOT/'assets/fonts/manrope-latin.woff2')
manrope.flavor=None
font_buffer=BytesIO()
manrope.save(font_buffer)
def font(size):
    return ImageFont.truetype(BytesIO(font_buffer.getvalue()),size)
draw.text((65,150),'David',font=font(92),fill='#193c30')
draw.text((65,245),'Palmero.',font=font(92),fill='#193c30')
draw.text((72,380),'Frontend / Full Stack Developer',font=font(25),fill='#193c30')
draw.text((72,425),'React & TypeScript',font=font(25),fill='#53665c')
og.save(ROOT/'assets/og-worlds-v1.jpg',quality=92,optimize=True)
print('Exported responsive WebP, exact source image and social preview.')
