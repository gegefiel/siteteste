# PowerShell script to download all original images from neusarenna.com and convert to .webp inside imagens/
$ErrorActionPreference = 'SilentlyContinue'
$baseUrl = 'https://neusarenna.com/images'
$dirs = @(
  'imagens',
  'imagens/neusarena',
  'imagens/neusarena/benefits',
  'imagens/neusarena/pathway',
  'imagens/neusarena/people',
  'imagens/neusarena/press',
  'imagens/neusarena/product'
)
foreach ($d in $dirs) { New-Item -ItemType Directory -Force -Path $d | Out-Null }

$items = @(
  'mastercard', 'seal-90day', 'visa',
  'neusarena/bottles-3', 'neusarena/generic-bottle', 'neusarena/ingredients', 'neusarena/offer-banner',
  'neusarena/benefits/chart', 'neusarena/benefits/energy', 'neusarena/benefits/heart',
  'neusarena/benefits/lock', 'neusarena/benefits/mobility', 'neusarena/benefits/sleep',
  'neusarena/pathway/blood', 'neusarena/pathway/cell', 'neusarena/pathway/cells',
  'neusarena/pathway/overload', 'neusarena/pathway/steady',
  'neusarena/people/017', 'neusarena/people/dorothy',
  'neusarena/people/proof-1', 'neusarena/people/proof-2', 'neusarena/people/proof-3', 'neusarena/people/proof-4',
  'neusarena/people/proof-5', 'neusarena/people/proof-6', 'neusarena/people/proof-7', 'neusarena/people/proof-8',
  'neusarena/people/proof-9', 'neusarena/people/proof-10', 'neusarena/people/proof-11', 'neusarena/people/proof-12',
  'neusarena/people/proof-13', 'neusarena/people/proof-14', 'neusarena/people/proof-15', 'neusarena/people/proof-16',
  'neusarena/press/bbc', 'neusarena/press/cnn', 'neusarena/press/forbes', 'neusarena/press/fox',
  'neusarena/product/bottles-3', 'neusarena/product/hero-main', 'neusarena/product/life2-4',
  'neusarena/product/people-2', 'neusarena/product/people-3', 'neusarena/product/people-4',
  'neusarena/product/people-5', 'neusarena/product/woman'
)

foreach ($item in $items) {
  $outWebp = "imagens/$item.webp"
  $downloaded = $false
  foreach ($ext in @('webp', 'png', 'jpg', 'jpeg', 'svg')) {
    $url = "$baseUrl/$item.$ext"
    $tmp = "imagens/$item.$ext"
    try {
      Invoke-WebRequest -Uri $url -OutFile $tmp -UseBasicParsing -ErrorAction Stop
      if ((Test-Path $tmp) -and ((Get-Item $tmp).Length -gt 0)) {
        if ($ext -ne 'webp') {
          if (Get-Command cwebp -ErrorAction SilentlyContinue) {
            cwebp -q 84 $tmp -o $outWebp | Out-Null
            Remove-Item $tmp -Force
          } else {
            python -c "from PIL import Image; im=Image.open('$tmp'); im.save('$outWebp','WEBP',quality=84)" 2>$null
            if (Test-Path $outWebp) { Remove-Item $tmp -Force }
          }
        }
        Write-Host "OK: $outWebp"
        $downloaded = $true
        break
      }
    } catch {}
  }
  if (-not $downloaded) { Write-Warning "Nao encontrado: $item" }
}
