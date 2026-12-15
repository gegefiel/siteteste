#!/usr/bin/env python3
"""
Converte automaticamente qualquer imagem (.png, .jpg, .jpeg, .bmp, .tiff)
colocada dentro de imagens/ para .webp otimizado (qualidade 84).
Uso: python3 _tools/convert_to_webp.py
"""
from pathlib import Path
from PIL import Image

IMG_DIR = Path(__file__).resolve().parent.parent / "imagens"
EXTS = {".png", ".jpg", ".jpeg", ".bmp", ".tiff"}

converted = 0
for p in IMG_DIR.rglob("*"):
    if p.suffix.lower() in EXTS:
        out = p.with_suffix(".webp")
        with Image.open(p) as im:
            if im.mode not in ("RGB", "RGBA"):
                im = im.convert("RGBA" if "A" in im.getbands() else "RGB")
            im.save(out, format="WEBP", quality=84, method=6)
        print(f"Convertido: {p.relative_to(IMG_DIR)} -> {out.name}")
        converted += 1

print(f"Total convertido para WebP: {converted}")
