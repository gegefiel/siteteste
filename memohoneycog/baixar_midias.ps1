$baseUrl = "https://primeshoney.com/images/"
$outDir = Join-Path $PSScriptRoot "imagens"
if (!(Test-Path $outDir)) { New-Item -ItemType Directory -Path $outDir | Out-Null }

$files = @(
  @{ src = "prime-honey-3-bottle.png"; dst = "prime-honey-3-bottle.webp" },
  @{ src = "prime-honey-6-bottle.png"; dst = "prime-honey-6-bottle.webp" },
  @{ src = "prime-honey-2-bottle.png"; dst = "prime-honey-2-bottle.webp" },
  @{ src = "prime-honey-hero.png"; dst = "prime-honey-hero.webp" },
  @{ src = "prime-honey-how-it-work.png"; dst = "prime-honey-how-it-work.webp" },
  @{ src = "all-natural.webp"; dst = "all-natural.webp" },
  @{ src = "made-in-usa.webp"; dst = "made-in-usa.webp" },
  @{ src = "gmp-certified.webp"; dst = "gmp-certified.webp" },
  @{ src = "fda-approved.webp"; dst = "fda-approved.webp" },
  @{ src = "review-1.webp"; dst = "review-1.webp" },
  @{ src = "review-2.webp"; dst = "review-2.webp" },
  @{ src = "review-3.webp"; dst = "review-3.webp" },
  @{ src = "cards_cc.webp"; dst = "cards_cc.webp" },
  @{ src = "money-back-gurantee.webp"; dst = "money-back-gurantee.webp" }
)

Write-Host "Iniciando download das imagens para $outDir..." -ForegroundColor Cyan
foreach ($f in $files) {
  $url = $baseUrl + $f.src
  $outPath = Join-Path $outDir $f.dst
  try {
    Invoke-WebRequest -Uri $url -OutFile $outPath -UseBasicParsing -ErrorAction Stop
    Write-Host "[OK] $($f.dst)" -ForegroundColor Green
  } catch {
    Write-Host "[ERRO] Falha ao baixar $url : $_" -ForegroundColor Red
  }
}
Write-Host "Concluido!" -ForegroundColor Cyan