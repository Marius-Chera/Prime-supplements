# Pas 1 pentru stilul „studio alb” (17.12.2026): decupaje brute (fără încadrare) din pozele Frutilu -> studio/in/
# Apoi: decupare AI (analiza-poze-genius/scripts/decupare_ai.py) -> studio/decupat/, compunerea celor 3 culori,
# și stil_genius.py --imbunatatire 1 (aceiași pași ca lotul final din 16.11). Comenzile sunt în README.
import sys
from pathlib import Path
from PIL import Image
D = Path(__file__).parent; SRC = D / "sursa-frutilu"
IN = D / "studio" / "in"; IN.mkdir(parents=True, exist_ok=True)
def on_white(im):
    im = im.convert("RGBA"); bg = Image.new("RGBA", im.size, (255, 255, 255, 255))
    return Image.alpha_composite(bg, im).convert("RGB")
grid = on_white(Image.open(SRC / "shakers-4.png"))
grid.crop((660, 30, 1024, 525)).save(IN / "albastru.png")
grid.crop((660, 520, 1024, 1020)).save(IN / "galben.png")
on_white(Image.open(SRC / "shakers-15.png")).save(IN / "negru.png")
print("ok")
if len(sys.argv) > 1 and sys.argv[1] == "compune":
    # cele 3 decupaje transparente, una lângă alta, la aceeași înălțime (pentru poza cu toate culorile)
    C = D / "studio" / "decupat"
    parts = []
    for n in ("negru", "albastru", "galben"):
        im = Image.open(C / f"{n}.png").convert("RGBA"); im = im.crop(im.getchannel("A").point(lambda v: 255 if v > 20 else 0).getbbox())
        parts.append(im.resize((round(im.width * 900 / im.height), 900), Image.LANCZOS))
    gap = 60; row = Image.new("RGBA", (sum(p.width for p in parts) + gap * 2, 900), (0, 0, 0, 0)); x = 0
    for p in parts: row.alpha_composite(p, (x, 0)); x += p.width + gap
    row.save(C / "3-culori.png"); print("compus", row.size)
if len(sys.argv) > 1 and sys.argv[1] == "margini":
    # albastru/galben vin din poze mici: decuparea AI lasă marginile paharului semi-transparente (dungă albă după stil).
    # Masca devine plină unde alpha > 50, apoi o netezim 1 px.
    from PIL import ImageFilter
    C = D / "studio" / "decupat"
    for n in ("albastru", "galben"):
        im = Image.open(C / f"{n}.png").convert("RGBA")
        a = im.getchannel("A").point(lambda v: 255 if v > 50 else 0).filter(ImageFilter.GaussianBlur(1))
        im.putalpha(a); im.save(C / f"{n}.png"); print("margini", n)
