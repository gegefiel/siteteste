# PowerShell script to download all original .webp images, .mp4 videos, .svg logo, and .png favicon
New-Item -ItemType Directory -Force -Path 'imagens', 'assets' | Out-Null
Invoke-WebRequest -Uri 'https://assets.fnel.ai/media/images/a4fbf1d0cda5052b02607d7a2de0662c0b44f7fcf6c02771e714de38c7c2afd2.webp' -OutFile 'imagens/fuugu-1-scrubbing-xray.webp'
Invoke-WebRequest -Uri 'https://assets.fnel.ai/media/images/14847ce4481b5e2272813b951f867e9876d72e992f98d47a4d8b0687b9c6a923.webp' -OutFile 'imagens/fuugu-2-kneeling-bathroom.webp'
Invoke-WebRequest -Uri 'https://assets.fnel.ai/media/images/5b1f63445f1bac3ee70124b61ca9bca1c6ec0bd9a71c52af9025b710064e46ba.webp' -OutFile 'imagens/fuugu-3-hard-water-ring.webp'
Invoke-WebRequest -Uri 'https://assets.fnel.ai/media/images/15d6e6095839e1194f55189cab3d4a8c6b926caa1b28cc0d497be2ee431c1ffb.webp' -OutFile 'imagens/fuugu-4-spotless-toilet.webp'
Invoke-WebRequest -Uri 'https://assets.fnel.ai/media/images/a44bfac22c9dc522483a72215350c8e4931ea964420c31b6aa770ab085aad6ec.webp' -OutFile 'imagens/fuugu-5-brush-trash.webp'
Invoke-WebRequest -Uri 'https://assets.fnel.ai/media/images/4f861035e7295a69b830411de07c2ba24ac69248a4f8c3ec5662bf5c30be9b53.webp' -OutFile 'imagens/fuugu-6-offer-pouches.webp'
Invoke-WebRequest -Uri 'https://assets.fnel.ai/media/images/8cf7c17b7fe971c4aca5572aa18fe553176186d733d0117cc69aa8771c4c8be1.webp' -OutFile 'imagens/fuugu-7-sidebar-pouches.webp'
Invoke-WebRequest -Uri 'https://assets.fnel.ai/media/videos/0a27171d387e61c0b9cbcec98cb2c44f1e263de7481cc09226b399b46b32f007.mp4' -OutFile 'assets/fuugu-video-1-hero.mp4'
Invoke-WebRequest -Uri 'https://assets.fnel.ai/media/videos/bc5da7946c6d263b42b657e6b432677757cbd911a6a01d1768f79315c8aba596.mp4' -OutFile 'assets/fuugu-video-2-foam.mp4'
Invoke-WebRequest -Uri 'https://assets.fnel.ai/media/videos/1b9afa397a0dc3bf39de4f6798d75d5fb3839772beb7e42d50b21e56cc46b778.mp4' -OutFile 'assets/fuugu-video-3-rim.mp4'
Invoke-WebRequest -Uri 'https://assets.fnel.ai/media/videos/c93738c365ab64e2160510317acc27b6efe9062d7c22c1d61f4bff3309c8a671.mp4' -OutFile 'assets/fuugu-video-4-standing.mp4'
Invoke-WebRequest -Uri 'https://assets.fnel.ai/media/images/7d0934dc03158991efb6223267a6886ef0f7950eb80784b0d7a8228dd34c58f8.svg' -OutFile 'assets/fuugu-logo.svg'
Invoke-WebRequest -Uri 'https://assets.fnel.ai/media/images/13daa510f78e34b2d03a3b0113253d524de38e559e822940e072f6970055f543.png' -OutFile 'assets/favicon.png'
Write-Host 'Download concluido! Todos os arquivos .webp e videos foram salvos em imagens/ e assets/.' -ForegroundColor Green
