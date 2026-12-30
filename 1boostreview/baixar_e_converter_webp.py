#!/usr/bin/env python3
"""
Baixa ou converte TODAS as imagens da pagina original para WebP na pasta ./images/
Requisitos: pip install pillow requests beautifulsoup4

Modo 1 (Recomendado se voce tem a pasta VigorBoostReviews_files/ do Chrome):
  Coloque a pasta VigorBoostReviews_files/ ao lado deste script e execute:
    python baixar_e_converter_webp.py

Modo 2 (Sem a pasta local - baixa direto da pagina original):
  Execute:
    python baixar_e_converter_webp.py
  O script buscara https://www.thesupplementpost.com/reviews/vigorboost, identificara
  os URLs exatos de cada imagem pelos atributos alt/src e convertera tudo para WebP.
"""
import io
import os
import sys
from pathlib import Path
from urllib.parse import urljoin

try:
    from PIL import Image
except ImportError:
    print("Instale o Pillow primeiro: pip install pillow")
    sys.exit(1)

BASE_DIR = Path(__file__).resolve().parent
IMG_DIR = BASE_DIR / "images"
IMG_DIR.mkdir(exist_ok=True)

LOCAL_FOLDER = BASE_DIR / "VigorBoostReviews_files"
SOURCE_PAGE = "https://www.thesupplementpost.com/reviews/vigorboost"

# Mapeamento: arquivo salvo pelo Chrome -> nome final em ./images/
LOCAL_MAP = {
    "hero.webp": "hero.webp",
    "pack-3.webp": "pack-3.webp",
    "kit1.webp": "kit1.webp",
    "kit2.webp": "kit2.webp",
    "kit3.webp": "kit3.webp",
    "ing-collagen.webp": "ing-collagen.webp",
    "ing-arginine.webp": "ing-arginine.webp",
    "ing-tongkat.webp": "ing-tongkat.webp",
    "hero.png": "semenax.webp",
    "hero2.webp": "nitric-boost-ultra.webp",
    "hero(1).png": "endopump.webp",
    "hero(2).webp": "vigrx-plus.webp",
}

# Mapeamento por palavras-chave no src/alt ao baixar direto da pagina online
REMOTE_RULES = [
    ("vigorboost/hero.webp", "hero.webp"),
    ("pack-3.webp", "pack-3.webp"),
    ("kit1.webp", "kit1.webp"),
    ("kit2.webp", "kit2.webp"),
    ("kit3.webp", "kit3.webp"),
    ("ing-collagen", "ing-collagen.webp"),
    ("ing-arginine", "ing-arginine.webp"),
    ("ing-tongkat", "ing-tongkat.webp"),
    ("semenax", "semenax.webp"),
    ("nitric-boost-ultra", "nitric-boost-ultra.webp"),
    ("endopump", "endopump.webp"),
    ("vigrx-plus", "vigrx-plus.webp"),
]


def save_as_webp(data: bytes, out_path: Path, quality: int = 85):
    im = Image.open(io.BytesIO(data))
    if im.mode in ("RGBA", "LA", "P"):
        im = im.convert("RGBA")
    else:
        im = im.convert("RGB")
    im.save(out_path, "WEBP", quality=quality, method=6)
    print(f"[OK] {out_path.name} ({im.size[0]}x{im.size[1]}, {out_path.stat().st_size // 1024} KB)")


def from_local():
    print(f"Usando pasta local: {LOCAL_FOLDER}")
    found = 0
    for src_name, dst_name in LOCAL_MAP.items():
        p = LOCAL_FOLDER / src_name
        if p.exists():
            save_as_webp(p.read_bytes(), IMG_DIR / dst_name)
            found += 1
        else:
            print(f"[AVISO] Nao encontrado localmente: {p}")
    print(f"\nConcluido: {found}/{len(LOCAL_MAP)} imagens convertidas para WebP em ./images/.")


def from_remote():
    try:
        import requests
        from bs4 import BeautifulSoup
    except ImportError:
        print("Para baixar da web, instale: pip install requests beautifulsoup4 pillow")
        sys.exit(1)

    headers = {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36"
    }
    print(f"Baixando HTML de {SOURCE_PAGE} ...")
    resp = requests.get(SOURCE_PAGE, headers=headers, timeout=30)
    resp.raise_for_status()
    soup = BeautifulSoup(resp.text, "html.parser")

    done = set()
    candidates = []
    for img in soup.find_all("img"):
        src = img.get("src") or img.get("data-src") or ""
        if not src:
            continue
        full_url = urljoin(SOURCE_PAGE, src)
        alt = (img.get("alt") or "").lower()
        candidates.append((full_url, alt))

    for key, dst_name in REMOTE_RULES:
        for url, alt in candidates:
            haystack = (url + " " + alt).lower()
            if key in haystack and dst_name not in done:
                try:
                    r = requests.get(url, headers=headers, timeout=30)
                    r.raise_for_status()
                    save_as_webp(r.content, IMG_DIR / dst_name)
                    done.add(dst_name)
                except Exception as e:
                    print(f"[ERRO] Falha ao baixar {url}: {e}")
                break

    missing = [dst for _, dst in REMOTE_RULES if dst not in done]
    print(f"\nConcluido: {len(done)}/{len(REMOTE_RULES)} imagens salvas em WebP.")
    if missing:
        print("Faltando:", ", ".join(missing))


if __name__ == "__main__":
    if LOCAL_FOLDER.is_dir():
        from_local()
    else:
        from_remote()
