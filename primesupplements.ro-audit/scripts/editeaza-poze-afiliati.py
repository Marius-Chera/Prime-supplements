"""Editare profesionala, fireasca, pentru pozele cu afiliatii Prime Supplements.

Sursa: D:\\Prime Supplements\\Poze afiliati 2027 (regula proprietarului, 15.12.2026).
Rulare (din primesupplements.ro-audit):
  uv run --no-project --with pillow --with pillow-heif --with numpy python -I \
     scripts/editeaza-poze-afiliati.py social/poze-afiliati-2027/poze.json

Ce face (doar corecturi globale, ca un fotograf la developare):
  - roteste dupa EXIF, converteste profilul iPhone (Display P3) in sRGB;
  - nivele (punct de negru/alb), umbre ridicate usor, contrast moderat in S;
  - vibranta mica (culorile slabe cresc, pielea aproape deloc);
  - incadrare: Instagram 4:5 (1080x1350), story 9:16 (1080x1920), blog 4:5 (1600x2000);
  - claritate (unsharp mask) DUPA redimensionare; JPEG sRGB, fara EXIF (fara GPS).
Ce NU face niciodata (GHID-REDACTIONAL 4c): nu schimba fete, corpuri, piele,
muschi; nu modifica etichete; nu adauga text sau persoane.
"""
import io
import json
import sys
from pathlib import Path

import numpy as np
from PIL import Image, ImageCms, ImageFilter, ImageOps
from pillow_heif import register_heif_opener

register_heif_opener()
SRGB = ImageCms.createProfile("sRGB")
SRGB_BYTES = ImageCms.ImageCmsProfile(SRGB).tobytes()
LUM = np.array([0.2126, 0.7152, 0.0722], dtype=np.float32)


def incarca(cale: Path) -> Image.Image:
    im = Image.open(cale)
    icc = im.info.get("icc_profile")
    im = ImageOps.exif_transpose(im).convert("RGB")
    if icc:
        try:
            src = ImageCms.ImageCmsProfile(io.BytesIO(icc))
            im = ImageCms.profileToProfile(im, src, SRGB, outputMode="RGB")
        except Exception:
            pass
    return im


def developeaza(im: Image.Image, p: dict) -> Image.Image:
    a = np.asarray(im).astype(np.float32) / 255.0
    lum = a @ LUM

    # 1. nivele pe luminanta (aceeasi scala pe toate canalele -> nuantele raman)
    lo = np.percentile(lum, p.get("negru_pct", 0.4))
    hi = np.percentile(lum, p.get("alb_pct", 99.6))
    hi = max(hi, lo + 0.2)
    a = (a - lo) / (hi - lo) * 0.97 + 0.012

    # 2. expunere, umbre, contrast, lumini – pe luminanta, aplicate ca raport
    l0 = np.clip(a @ LUM, 1e-4, 1.5)
    l1 = l0 * (2 ** p.get("expunere", 0.0))
    l1 = l1 + p.get("umbre", 0.18) * l1 * (1 - np.clip(l1, 0, 1)) ** 3 * 2.2
    x = np.clip(l1, 0, 1)
    l1 = x + p.get("contrast", 0.12) * (x - 0.5) * x * (1 - x) * 2
    lumini = p.get("lumini", 0.1)
    l1 = np.where(l1 > 0.75, l1 - lumini * (l1 - 0.75) ** 2 * 2, l1)
    a = a * (l1 / l0)[..., None]

    # 3. balans de alb fin, manual (+ = mai cald)
    cald = p.get("cald", 0.0)
    a[..., 0] *= 1 + cald * 0.04
    a[..., 2] *= 1 - cald * 0.04

    # 4. vibranta: creste saturatia mai ales unde e mica
    vib = p.get("vibranta", 0.12)
    m = a.mean(axis=2, keepdims=True)
    sat = a.max(axis=2, keepdims=True) - a.min(axis=2, keepdims=True)
    a = m + (a - m) * (1 + vib * (1 - np.clip(sat * 2.5, 0, 1)))

    a = np.clip(a, 0, 1)
    return Image.fromarray((a * 255 + 0.5).astype(np.uint8), "RGB")


def decupeaza(im: Image.Image, raport: float, cx: float, cy: float, zoom: float) -> Image.Image:
    w, h = im.size
    if w / h > raport:
        ch = h / zoom
        cw = ch * raport
    else:
        cw = w / zoom
        ch = cw / raport
    x0 = min(max(cx * w - cw / 2, 0), w - cw)
    y0 = min(max(cy * h - ch / 2, 0), h - ch)
    return im.crop((round(x0), round(y0), round(x0 + cw), round(y0 + ch)))


def finiseaza(im: Image.Image, dim: tuple, clar: float) -> Image.Image:
    im = im.resize(dim, Image.LANCZOS)
    return im.filter(ImageFilter.UnsharpMask(radius=1.1, percent=int(70 * clar), threshold=2))


def salveaza(im: Image.Image, cale: Path, q: int):
    cale.parent.mkdir(parents=True, exist_ok=True)
    im.save(cale, "JPEG", quality=q, subsampling=0 if q >= 90 else 2,
            optimize=True, progressive=True, icc_profile=SRGB_BYTES)


def plansa(perechi, cale: Path):
    th = 900
    tiles = []
    for ina, dupa in perechi:
        r = [x.resize((round(x.width * th / x.height), th), Image.LANCZOS) for x in (ina, dupa)]
        t = Image.new("RGB", (r[0].width + r[1].width + 12, th), "white")
        t.paste(r[0], (0, 0))
        t.paste(r[1], (r[0].width + 12, 0))
        tiles.append(t)
    out = Image.new("RGB", (sum(t.width for t in tiles) + 24 * (len(tiles) + 1), th + 48), (20, 20, 20))
    x = 24
    for t in tiles:
        out.paste(t, (x, 24))
        x += t.width + 24
    salveaza(out, cale, 85)


def main():
    cfg = json.loads(Path(sys.argv[1]).read_text(encoding="utf-8"))
    src, dst = Path(cfg["sursa"]), Path(cfg["destinatie"])
    implicit = cfg.get("implicit", {})
    perechi = []
    for poza in cfg["poze"]:
        p = {**implicit, **poza}
        orig = incarca(src / p["fisier"])
        ed = developeaza(orig, p)
        nume, clar = p["nume"], p.get("claritate", 1.0)
        box = (p.get("cx", 0.5), p.get("cy", 0.55), p.get("zoom", 1.0))
        ig = decupeaza(ed, 4 / 5, *box)
        salveaza(finiseaza(ig, (1080, 1350), clar), dst / "instagram" / f"{nume}-ig-4x5.jpg", 92)
        st = decupeaza(ed, 9 / 16, p.get("scx", 0.5), 0.5, 1.0)
        salveaza(finiseaza(st, (1080, 1920), clar), dst / "story" / f"{nume}-story-9x16.jpg", 92)
        if p.get("blog", True):
            if ig.width < 1600:  # nu marim artificial pozele mici (ex. trimise pe WhatsApp)
                print("  atentie: decupaj", ig.size, "sub 1600 px -> fara varianta de blog")
            else:
                salveaza(finiseaza(ig, (1600, 2000), clar * 0.8), dst / "blog" / f"{nume}-blog.jpg", 88)
        perechi.append((decupeaza(orig, 4 / 5, *box), ig))
        print("ok", p["fisier"], "->", nume)
    plansa(perechi, dst / "PLANSA-INAINTE-DUPA.jpg")


if __name__ == "__main__":
    main()
