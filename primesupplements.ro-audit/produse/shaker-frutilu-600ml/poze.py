# Pozele pentru „Shaker Frutilu 600 ml” (17.12.2026), din pozele oficiale de pe frutilu.com
# (wp-content/uploads/2026/09/Shakers-4/5/15.png). Rulare: uv run --no-project --with pillow python poze.py
import sys
from pathlib import Path
from PIL import Image, ImageChops

D = Path(__file__).parent
SRC = D / "sursa-frutilu"
OUT = D / "poze"; OUT.mkdir(exist_ok=True)

def on_white(im):
    im = im.convert("RGBA")
    bg = Image.new("RGBA", im.size, (255, 255, 255, 255))
    return Image.alpha_composite(bg, im).convert("RGB")

def trim(im, thr=245):
    g = im.convert("L").point(lambda v: 255 if v < thr else 0)
    box = g.getbbox()
    return im.crop(box) if box else im

def square(im, size=1200, fill=0.84):
    s = fill * size / max(im.size)
    im = im.resize((round(im.width * s), round(im.height * s)), Image.LANCZOS)
    c = Image.new("RGB", (size, size), "white")
    c.paste(im, ((size - im.width) // 2, (size - im.height) // 2))
    return c

grid = on_white(Image.open(SRC / "shakers-4.png"))     # 3x2: portocaliu, roz, albastru / negru, transparent, galben
blue   = trim(grid.crop((680, 40, 1024, 515)))
yellow = trim(grid.crop((680, 530, 1024, 1010)))
black  = trim(on_white(Image.open(SRC / "shakers-15.png")))

square(black).save(OUT / "shaker-frutilu-600ml-negru.jpg", quality=92)
square(blue).save(OUT / "shaker-frutilu-600ml-albastru.jpg", quality=92)
square(yellow).save(OUT / "shaker-frutilu-600ml-galben.jpg", quality=92)

# cele 3 culori pe care le avem, una lângă alta, la aceeași înălțime
h = 900
parts = [p.resize((round(p.width * h / p.height), h), Image.LANCZOS) for p in (black, blue, yellow)]
gap = 40
row = Image.new("RGB", (sum(p.width for p in parts) + gap * 2, h), "white")
x = 0
for p in parts:
    row.paste(p, (x, 0)); x += p.width + gap
square(row, fill=0.9).save(OUT / "shaker-frutilu-600ml-3-culori.jpg", quality=92)
print("ok", [p.size for p in (black, blue, yellow)])
