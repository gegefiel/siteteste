# Guia de Deploy & SEO — Neusarena (`neusarenaliquidi2`)

URL Final: **https://neusarenaliquiddrops.com/neusarenaliquidi2/**  
Pasta de Imagens: **https://neusarenaliquiddrops.com/neusarenaliquidi2/imagens/**  
Link de Checkout Configurado: `https://order.wealthpay.io/4qoudyj9mcd4?hid=b2lkPW9mZl81NDcyMTc1JmFpZD1hZmZfNDAyMzczMSZ1aWQ9YmxfODk3MTMxNg%3D%3D&affid=aff_4023731`

## 1. Estrutura da Pasta `neusarenaliquidi2/`
- `index.html` — Página principal clonada, limpa e 100% otimizada (LCP, CLS=0, Schema.org `@graph`, Open Graph, Twitter Cards, passthrough automático de UTMs para o checkout).
- `about.html` — Página institucional e transparência editorial (Rafael Reuter).
- `support.html` — Suporte ao cliente, instruções de uso e link oficial de checkout.
- `contact.html` — Canal de contato e atendimento ao pedido.
- `terms.html` — Termos de uso e aviso legal FDA.
- `privacy.html` — Política de privacidade e analytics.
- `refund.html` — Política de reembolso e garantia de 90 dias.
- `llms.txt` & `llms-full.txt` — Arquivos estruturados para buscadores de I.A. (ChatGPT Search, Perplexity, Google AI Overviews, Claude, Bing Copilot).
- `sitemap.xml` & `robots.txt` — Indexação completa para Google Search Console, Bing Webmaster Tools e crawlers de I.A.
- `assets/neusarena.min.css` — CSS completo e minificado (zero bloqueio de renderização).
- `imagens/` — Todas as 48 imagens já configuradas e referenciadas em `.webp`.
- `baixar_midias.ps1` & `baixar_midias.sh` — Scripts de 1 clique para baixar e converter todas as mídias originais para `imagens/*.webp`.
- `.htaccess` & `_headers` — Regras de cache de 1 ano (`immutable`), compressão GZIP/Deflate e cabeçalhos de segurança.

## 2. Como Subir no Servidor
1. Faça upload da pasta **`neusarenaliquidi2`** para a raiz pública (`public_html/` ou `www/`) do domínio `neusarenaliquiddrops.com`.
2. O endereço ficará acessível em `https://neusarenaliquiddrops.com/neusarenaliquidi2/` e as imagens em `https://neusarenaliquiddrops.com/neusarenaliquidi2/imagens/`.
3. Para baixar e converter as imagens originais para `imagens/*.webp`, execute `powershell -ExecutionPolicy Bypass -File .\baixar_midias.ps1` (Windows) ou `bash baixar_midias.sh` (Linux/macOS) dentro da pasta `neusarenaliquidi2/`.

## 3. Google Search Console, Bing & Buscadores de I.A.
1. **Google Search Console:** Adicione a propriedade `https://neusarenaliquiddrops.com/neusarenaliquidi2/` e envie o sitemap `https://neusarenaliquiddrops.com/neusarenaliquidi2/sitemap.xml`.
2. **Bing Webmaster Tools:** Importe do GSC ou envie diretamente `https://neusarenaliquiddrops.com/neusarenaliquidi2/sitemap.xml`.
3. **Buscadores de I.A.:** Recomenda-se também copiar o conteúdo de `llms.txt` para a raiz `https://neusarenaliquiddrops.com/llms.txt` caso o domínio raiz ainda não possua um.
