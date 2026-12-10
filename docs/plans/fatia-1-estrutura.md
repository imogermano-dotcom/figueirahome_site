# Fatia 1 — estrutura partilhada (Header, Footer, cookies, seletor)

Plano de 2026-12-10. Segue a «Revisão de rumo (2026-12-09)» de `traducao-haiku.md`.

## Decisões

- **Atualização (passo 6): adotada a estrutura B.** `app/(pt)/` + pastas estáticas `app/en/` e `app/fr/` com ficheiros de 1–3 linhas que chamam `src/i18n/lang-route.tsx` (`LangLayout`, `langMetadata`, `UntranslatedPage`). Motivo: com `app/[lang]`, `/wp-login.php` e `/xyz` passavam a ser renderizados a pedido pelo layout de idioma (404 em `__next_error__`, sem cache); `dynamicParams=false` evitava isso mas o Next aplica-o às rotas filhas (`fallback:false`), e as páginas en/fr dinâmicas (imóveis) dariam 404. Cada página traduzida futura = 2 ficheiros de 3 linhas (en e fr) + componente partilhado.
- **Estrutura A (decisão original, substituída):** `app/(pt)/...` (páginas atuais num route group, URLs iguais) + `app/[lang]/...` com `lang` ∈ {en, fr}, `dynamicParams = false` e `generateStaticParams`. Um ficheiro por página. Sem `proxy.ts` (CPU no plano Free). Fallback se o passo 0 falhar: pastas `en/` e `fr/` duplicadas (desenho do protótipo).
- **Seletor do Google (por omissão, a confirmar):** mantém-se em produção até haver a primeira página revista; o novo seletor só aparece com conteúdo.
- **Worker de teste `figueira-home-teste`:** pendente de aprovação (passo 9).
- Esta fatia não vai sozinha para produção: sobe com a fatia 2 (contacto). Rollback: `03680323`.

## Passos

0. **Spike descartável** (worktree, branch `spike/i18n-lang`, sem push): `(pt)` + `[lang]` em Next 16.3.4 + OpenNext. Verificar: rotas pt iguais (`/`, `/imoveis`, `/imoveis/<slug>`, `/blog/<slug>`), `/en` e `/fr` servidos pelo `[lang]`, `/de` e `/wp-login.php` dão 404, `globalNotFound` funciona, build OpenNext passa, CPU do 404 não piora (medir no Worker de teste, se aprovado).
1. **Linha de base pt:** status, `canonical`, `<title>` e HTML normalizado de todas as rotas do sitemap; CPU de `/`.
2. **Mover páginas para `(pt)`** (só renomeações); repetir 1 e comparar. Diferença trava.
3. **Camada i18n:** `src/lib/i18n.ts` (locales, `localizedPath`) e `src/i18n/{pt,en,fr}/chrome.ts` (nav, rodapé, cookies, seletor), lazy, sem biblioteca.
4. **Componentes com `locale`:** `SiteChrome`, `VideoFooter`, `CookieConsentBanner`, `CookiePreferencesLink`.
5. **Remover Google Translate** (componente, seletor, `translate.*` na CSP, política de cookies) — quando a primeira página revista subir.
6. **Fallback en/fr:** catch-all com aviso «ainda não traduzido», ligação à página pt, `noindex`, fora do sitemap, sem `hreflang`.
7. **Metadados:** `lang` `en-GB`/`fr-FR`, `og:locale` por layout. Sem `hreflang` até haver páginas revistas.
8. **Testes:** consentimento (GA/Pixel só após aceitar, 3 idiomas, 390/1440 px), seletor preserva página e query, regressão pt, build, CPU.
9. **Worker de teste** para revisão (só com aprovação).

## Fora desta fatia

Conteúdo de páginas, imóveis, blog, legais, recrutamento, Worker de cron.

## Riscos

- `globalNotFound` é experimental.
- Trocar de idioma = carregamento completo (root layouts diferentes).
- Diff grande ao mover páginas (renomeações).
- Caminhos desconhecidos de 1.º nível passam pelo `[lang]` antes do 404 — medir no spike.

## Resultado do spike (2026-12-10, worktree `C:\Users\joaoa\fh-wt`, branch local `spike/i18n-lang`)

**Estrutura A funciona**, com uma condição: o OpenNext precisa de uma incremental cache.

- `git mv` de páginas, `layout.tsx`, `not-found.tsx` e `page.tsx` para `app/(pt)/` (só muda `../globals.css`); `api/`, `robots.ts`, `sitemap.ts`, `globals.css` ficam na raiz. `[lang]/layout.tsx` + `page.tsx` + `contacto/page.tsx` de teste; `global-not-found.tsx` + `experimental.globalNotFound`.
- `next start`: tudo certo à primeira.
- OpenNext 1.20.1 com a config por omissão (sem incremental cache): `/en`, `/fr`, `/en/contacto` davam **404**. Com `dynamicParams=false` a rota tem `fallback:false`, e sem cache o OpenNext não encontra o HTML pré-gerado.
- Variante sem `dynamicParams` + `notFound()` no layout: en/fr funcionam, mas `/wp-login.php` e `/de` passam a renderizar o `[lang]` (mais CPU) e devolvem um documento de erro sem `lang`. Rejeitada.
- **Solução adotada:** `open-next.config.ts` com `incrementalCache: staticAssetsIncrementalCache` (read-only, nos assets do Worker; sem KV/R2, sem custo). Seguro porque o projeto não usa ISR/`revalidate`. Com isto, em `wrangler dev`: rotas pt 200 com `lang="pt-PT"` e títulos iguais; `/en`, `/fr`, `/en/contacto`, `/fr/contacto` 200 com `en-GB`/`fr-FR`; `/de`, `/de/contacto`, `/en/xyz`, `/wp-login.php`, `/xyz/abc` → 404 do `global-not-found` (~15 ms locais); `/blog/nao-existe`, `/imoveis/nao-existe` e `/sitemap.xml` iguais à produção.
- **Efeito lateral provável (a medir):** hoje, sem cache, as páginas estáticas (`/servicos`, `/contacto`, posts do blog) podem estar a ser renderizadas a cada pedido. Com a cache passam a vir do HTML pré-gerado (localmente: post do blog 30 ms, `/contacto` 48 ms). Pode reduzir o CPU do erro 1102 — confirmar com `wrangler tail` (`cpuTime`) num Worker de teste antes de produção. O deploy passa a precisar do passo `populateCache` (o `opennextjs-cloudflare deploy` já o faz).
- Branch do spike não tem push; descartar depois de aplicar o desenho na fatia.
