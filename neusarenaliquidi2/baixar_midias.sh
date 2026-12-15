#!/usr/bin/env bash
# Bash script to download all original images from neusarenna.com and convert to .webp inside imagens/
set -e
BASE_URL="https://neusarenna.com/images"
mkdir -p imagens/neusarena/{benefits,pathway,people,press,product}

ITEMS=(
  mastercard seal-90day visa
  neusarena/bottles-3 neusarena/generic-bottle neusarena/ingredients neusarena/offer-banner
  neusarena/benefits/chart neusarena/benefits/energy neusarena/benefits/heart
  neusarena/benefits/lock neusarena/benefits/mobility neusarena/benefits/sleep
  neusarena/pathway/blood neusarena/pathway/cell neusarena/pathway/cells
  neusarena/pathway/overload neusarena/pathway/steady
  neusarena/people/017 neusarena/people/dorothy
  neusarena/people/proof-1 neusarena/people/proof-2 neusarena/people/proof-3 neusarena/people/proof-4
  neusarena/people/proof-5 neusarena/people/proof-6 neusarena/people/proof-7 neusarena/people/proof-8
  neusarena/people/proof-9 neusarena/people/proof-10 neusarena/people/proof-11 neusarena/people/proof-12
  neusarena/people/proof-13 neusarena/people/proof-14 neusarena/people/proof-15 neusarena/people/proof-16
  neusarena/press/bbc neusarena/press/cnn neusarena/press/forbes neusarena/press/fox
  neusarena/product/bottles-3 neusarena/product/hero-main neusarena/product/life2-4
  neusarena/product/people-2 neusarena/product/people-3 neusarena/product/people-4
  neusarena/product/people-5 neusarena/product/woman
)

for item in "${ITEMS[@]}"; do
  out="imagens/${item}.webp"
  ok=0
  for ext in webp png jpg jpeg svg; do
    tmp="imagens/${item}.${ext}"
    if curl -fsSL "${BASE_URL}/${item}.${ext}" -o "$tmp" && [ -s "$tmp" ]; then
      if [ "$ext" != "webp" ]; then
        if command -v cwebp >/dev/null 2>&1; then
          cwebp -q 84 "$tmp" -o "$out" >/dev/null && rm -f "$tmp"
        elif command -v python3 >/dev/null 2>&1; then
          python3 -c "from PIL import Image; Image.open('$tmp').save('$out','WEBP',quality=84)" 2>/dev/null && rm -f "$tmp"
        fi
      fi
      echo "OK: $out"
      ok=1
      break
    else
      rm -f "$tmp"
    fi
  done
  [ "$ok" -eq 0 ] && echo "Aviso: nao encontrado ${item}"
done
