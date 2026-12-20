"""Przygotowanie zdjęć z Google Flow dla strony.

Użycie: python3 tools/images.py <folder ze zdjęciami źródłowymi>
Mapowanie: MAP niżej (nazwa docelowa -> fragment nazwy pliku źródłowego, proporcje, szerokości).
Wynik: img/<nazwa>-<szer>.webp oraz img/<nazwa>.jpg (fallback).
"""
import sys, glob, pathlib
from PIL import Image, ImageOps

ROOT = pathlib.Path(__file__).resolve().parent.parent
MAP = {
    # hero: portret 4:5 na komputer (kadr z zapasem na lewo/prawo)
    "hero-wide": ("1ace9793", 16 / 9, [1280, 1920, 2560], (0.5, 0.5)),
    "hero-tall": ("08999242", 4 / 5, [900, 1280], (0.5, 0.5)),
    "detal-klucze": ("df5fe88f", 4 / 5, [600, 900, 1280], (0.5, 0.5)),
    "hero-salon": ("2e1772e3", 4 / 5, [900, 1280, 1800], (0.42, 0.5)),
    "przed-salon": ("67180198", 3 / 2, [900, 1600], (0.5, 0.5)),
    "po-salon": ("7d5c404c", 3 / 2, [900, 1600], (0.5, 0.5)),
    "przed-lazienka": ("4b0ddd21", 3 / 2, [900, 1600], (0.5, 0.5)),
    "po-lazienka": ("e71eee16", 3 / 2, [900, 1600], (0.5, 0.5)),
    "detal-cennik": ("detal-cennik", 4 / 5, [600, 900], (0.5, 0.5)),
}

def run(src):
    for name, (key, ar, widths, center) in MAP.items():
        found = [f for f in glob.glob(str(pathlib.Path(src) / "*")) if key in pathlib.Path(f).name]
        if not found:
            continue
        im = ImageOps.exif_transpose(Image.open(sorted(found)[0])).convert("RGB")
        w = min(im.width, round(im.height * ar))
        im = ImageOps.fit(im, (w, round(w / ar)), Image.LANCZOS, centering=center)
        for tw in widths:
            tw2 = min(tw, im.width)
            r = im.resize((tw2, round(tw2 / ar)), Image.LANCZOS)
            r.save(ROOT / f"img/{name}-{tw}.webp", quality=80)
        big = im.resize((min(widths[-1], im.width), round(min(widths[-1], im.width) / ar)), Image.LANCZOS)
        big.save(ROOT / f"img/{name}.jpg", quality=82, progressive=True)
        print("ok", name, im.size)

if __name__ == "__main__":
    run(sys.argv[1])
