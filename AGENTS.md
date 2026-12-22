# AGENTS.md — Figueira Home

Handoff operacional atualizado em 2026-12-22. Máx. 200 linhas e ~25 000 caracteres; substituir (não acumular) e mover o detalhe antigo para `docs/historico.md`. Este é o ficheiro canónico (ramo `main`); a cópia na pasta principal `site-figueirahome` (ramo `feat/i18n-wip`) está desatualizada.

## Estado atual

- Site institucional e catálogo imobiliário: Next.js App Router, Supabase, Cloudflare Workers (OpenNext). Formulários (contacto, recrutamento com quiz e relatório IA, `/servicos`), chat (widget externo do portal) e blog.
- **Produção** `https://figueirahome.pt` (`www` redireciona para apex): Worker `figueira-home`, versão **`75974d29`** (2026-12-12, commit `a90cff1`: i18n en/fr + seletor com bandeiras). Rollback imediato: `npx wrangler rollback --version-id b7999d1f-2e74-4af2-a135-06aa8578b627`. Nenhum deploy de produção desde então (verificado com `wrangler deployments list` em 2026-12-22).
- `main` = `176f224` (PRs #1–#13 mergeadas, 0 PRs abertas). Inclui o painel de blog (`/admin`), que **ainda não está em produção**.
- **Worker de teste** `https://figueira-home-teste.miguel-germano.workers.dev` (sem segredos nem domínio): corre `main` + painel, publicado pela Action. Em `main`, em `content/blog/`, há 3 artigos de teste (`teste2`, `teste-3`, `teste-de-artigo-de-blog`) que **têm de ser apagados pelo painel antes de qualquer deploy de produção**.
- Painel de blog: **validado no teste** pelo utilizador (login GitHub, rascunho = PR, publicar = merge, apagar, deploy automático em 3–5 min, faixa de estado do deploy no fundo do `/admin`). **O Miguel está a testar** (mensagem enviada em 2026-12-14; resultado por receber). Produção só depois do feedback dele e de aprovação explícita do utilizador.
- i18n en/fr em produção, `noindex`, rascunhos Haiku por rever (ver «Tradução en/fr»). Plano Workers Paid ativo (Miguel, ~2026-12-10).
- Skill pessoal `handoff` criada em `~/.claude/skills/handoff/SKILL.md` (serve para `CLAUDE.md` ou `AGENTS.md`); este ficheiro foi o primeiro uso.

## Regras permanentes do utilizador

- Pedir aprovação explícita antes de: aplicar migração, instalar Worker, publicar/deploy de produção. Deploy de teste só quando pedido. Merge para `main` só com aprovação (o utilizador faz o merge das PRs; tu abres a PR).
- Nunca rajadas de pedidos contra produção (espaçar + `wrangler tail`). Nunca expor segredos em texto nem colá-los no chat. Não enviar mensagens nem submeter formulários de leads sem instrução.
- Não commitar: `next-env.d.ts`, `property-catalogue-local.png`, `public/equipa/leticia.png`, `tsconfig.tsbuildinfo`, `wrangler.teste.jsonc`, `.translation-work/`. Nunca `git commit -a`.
- en usa «real estate agency»; fr de França. `/empreendimentos` mantém o placeholder. Orçamento de tradução: teto de produção 5 USD/mês; ledger local `.translation-work/test-budget/` não se apaga.
- Nunca fazer deploy manual a partir de uma pasta com ficheiros locais por commitar (já causou artigos fantasma no Worker de teste).

## Como retomar

- Pastas: principal `C:\Users\joaoa\Vault\Projectos\Codex\site-figueirahome` (ramo `feat/i18n-wip`, guarda scripts de geração de traduções, ledger local e muito trabalho não commitado — não mexer); worktree `C:\Users\joaoa\fh-wt` para trabalho novo (ramo a partir de `origin/main`; tem `node_modules` real; `next-env.d.ts` aparece modificado, ignorar).
- Build: `npx opennextjs-cloudflare build` (corre `scripts/blog-sync.mjs` via `prebuild`). Deploy de teste: `npx opennextjs-cloudflare deploy -c wrangler.teste.jsonc` (ficheiro local, não versionado: nome `figueira-home-teste`, sem routes). Produção: `npm run deploy` (só com aprovação). Nunca Turbopack em produção.
- Regressão pt: `node scripts/pt-baseline.mjs snapshot|compare` (148–149 rotas; só devem mudar as que a alteração justifica). `node scripts/i18n-check.mjs`, `node scripts/blog-i18n-check.mjs`.
- Action: `gh workflow run deploy-blog.yml -R imogermano-dotcom/figueirahome_site --ref main -f alvo=teste`.
- Dev local: `npm run dev` em `http://localhost:3000`; CSS/HMR preso: matar o processo, `rm -rf .next`, reiniciar. Mudar `next.config.ts` exige reiniciar.
- Segredos: `.env.local` (gitignored) + `wrangler secret put` (nunca em `vars`). Wrangler login OAuth: renovar com `wrangler login` se expirar. Deploy a partir do Windows exige `node_modules` real (symlink dá EPERM).

## Painel de blog (Decap) — como funciona

- Artigos novos: `content/blog/<slug>/index.md` + capa (obrigatória). Rascunho = PR `cms/blog/<slug>/index`; Publicar = merge em `main`; a Action `.github/workflows/deploy-blog.yml` (push em `content/blog/**`, `workflow_dispatch`) faz build e deploy. **Alvo: `vars.DEPLOY_ALVO || 'teste'`**: só vai para produção se o Miguel definir `DEPLOY_ALVO=producao` (variável do repo, só ele cria). Build com 3 tentativas (Google Fonts falha por vezes nos runners); `concurrency: deploy-blog` (uma Action de cada vez; apagar vários artigos enfileira).
- `scripts/blog-sync.mjs` converte para `src/content/blog/generated/` e `public/blog/cms/<slug>/imagem-NN.webp` (gitignored; WebP 1000 px q72); valida slug, data, título, descrição ≤160, capa, corpo; falha o build com mensagem clara; ignora pastas sem `index.md` (Decap ao apagar deixa só a capa). `src/lib/blog.ts` junta os gerados aos 68 antigos.
- Editor aceita: títulos H2/H3, parágrafos, listas, tabelas (modo Markdown), imagens (vão para galeria no fim). **Não funciona**: negrito/itálico/links (viram texto simples), citações (texto perdido), vídeos, imagens no meio do texto. Os 68 antigos usam só parágrafo/título/lista/tabela, portanto o painel cobre o mesmo. Os 68 **não aparecem no painel** (decisão: deixar assim; editar o JSON do slug e a entrada de `index.json`).
- Login: Worker `figueira-home-oauth` (`workers/decap-oauth`, conta Cloudflare do Miguel `6ca9edfaadeca85caaf2e16a50160d93`, rotas `/auth` e `/callback`, só `jmw-creator` e `imogermano-dotcom`, `ALLOWED_ORIGINS` = Worker de teste). Uma OAuth App do GitHub aceita 1 callback: **produção precisa de 2.ª OAuth App + 2.ª instância do Worker** (ex. `auth.figueirahome.pt`); URLs por ambiente em `public/admin/init.js`.
- Faixa de estado (`public/admin/init.js`): consulta a Action com o token do utilizador a cada 5 s (`cache: "no-store"`; a API do GitHub traz `max-age=60`): laranja a publicar, verde online 30 min, vermelha falhou 2 h.
- Segredos/variáveis da Action (criados pelo Miguel): `CLOUDFLARE_API_TOKEN` (token `figueira-home-github-deploy`, expira 2027-12-13: **rodar em dez 2027**), `CLOUDFLARE_ACCOUNT_ID`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`; variáveis `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_GA_MEASUREMENT_ID`, `NEXT_PUBLIC_META_PIXEL_ID`. Repo pessoal: colaboradores não têm Admin, só o dono cria segredos.
- Guia para o Miguel: `docs/guia-blog-miguel.md` (falta nele avisar das citações e das limitações acima). Um deploy de produção antes do painel estar pronto publica `/admin` com login a falhar (sem OAuth de produção): inofensivo mas evitar.

## Tradução en/fr (em produção, `noindex`)

- Estrutura B: `app/(pt)/` + pastas estáticas `app/en/` e `app/fr/` (código em `src/i18n/lang-route.tsx`); dicionários `src/i18n/{pt,en,fr}/*.ts`; `localizedPath` em `src/lib/i18n.ts`; seletor próprio com bandeiras (`LanguageSwitcher` em `site-chrome.tsx`). Google Translate removido. Metadados `noindex, follow`, aviso «não traduzida» com link para pt; sem hreflang nem sitemap por idioma até haver revisão.
- Páginas traduzidas: contacto, home, quem-somos, servicos, recrutamento, políticas, consultores, imóveis (interface; dados do eGO em pt), blog (68 artigos, rascunhos Haiku). Cópias geradas que **têm de ser replicadas à mão** quando a página pt muda: `src/components/servicos/page-{en,fr}.tsx` e as 4 páginas de políticas en/fr (`src/content/legal/translations/*.json`, ramo `feat/i18n-wip`). API recebe sempre pt; relatório IA do quiz e chat só em pt. fr usa «tu» em recrutamento.
- Pendente: revisão editorial (utilizador), jurídica (políticas) e com cada consultora (bios); depois abrir indexação (remover `noindex`, hreflang, sitemap por idioma). Planos: `docs/plans/traducao-haiku.md`, `docs/plans/fatia-1-estrutura.md`, `docs/plans/revisao-traducao-*.md`. Detalhe das fatias em `docs/historico.md`.
- Artigos novos do painel só em pt (en/fr caem em pt com aviso). **Proposta de tradução automática (por decidir)**: Action chama Haiku, abre PR com `src/content/blog-translations/{en,fr}/<slug>.json`, alguém revê e faz merge; custo ~1 cêntimo por resposta; precisa de chave Anthropic como segredo do GitHub, glossário (IMT, IMI, CPCV…) e de revisor definido. Só depois da revisão e lançamento de en/fr.

## Implementado


### Catálogo e fichas de imóvel
- `/imoveis` (lista) é **renderizada no servidor** com `getProperties(filters)` (filtros em `applyFilters`, `src/lib/properties.ts`). Cartões com foto do eGO em `Z640x480`; galeria da ficha: miniaturas `Z320x240` + `lazy`, principal `srcSet` 640–1280 com `fetchPriority="high"`. Helpers `egoImage`/`egoSrcSet` em `src/lib/property-images.ts`. **Tamanhos que o CDN do eGO aceita:** Z320x240, Z480x360, Z640x480, Z800x600, Z1024x768, Z1280x1024 (outros dão 404). **Regra:** o React gera um `<link rel=preload>` por cada `<img>` SSR sem `loading="lazy"` — nunca renderizar dezenas de `<img>` grandes sem lazy (a ficha chegou a pré-carregar ~52 fotos: LCP 4,8s).
- Fonte runtime é a tabela `imoveis` (Supabase); só entram publicados, disponíveis, com referência e preço válidos. Dados (agente, área, WC, descrição, fotos) vêm do eGO — preenchimento não se corrige neste repo.
- SSR + fallback client-side (`PropertyDetailBrowserFallback`) quando o SSR não encontra o imóvel. `getPropertyBySlug` com `React.cache()` (evita 2 chamadas Supabase por pedido).
- Galeria: hero `object-cover`, lightbox `object-contain`, miniaturas `object-cover` (`object-fill` rejeitado por distorcer). Mapa só mostra zona/freguesia/concelho, nunca morada exacta.
- Vídeo (`property-video.tsx`): YouTube/Vimeo + qualquer outra URL https como iframe genérico (decisão de produto, relevante para a CSP).

### Contactos, recrutamento e leads
- 3 funis em produção: `/contacto` → `/api/leads`, ficha de imóvel → `/api/leads` (`source:"property_detail"`), recrutamento → `/api/recrutamento`. `createLead()` grava sempre em `contactos` (Pessoa do CRM eGO; sync unidirecional eGO→Supabase por scraper externo — nunca esperar roundtrip).
- `/servicos`: consentimento RGPD agora validado (antes o `noValidate` deixava enviar sem marcar e o payload dizia sempre `true`); publicado em 2026-12-06 (`8bb416d8`), bloqueio sem consentimento confirmado em produção pelo utilizador (envio válido não testado: enviaria email real). Protótipo tem prévia parcial en/fr com formulário, controlos de vídeo e rascunhos de serviços, aviso e noindex; restantes textos em português. Formulário e vídeo testados com chamadas externas bloqueadas.
- `/api/recrutamento` grava em `recrutamento` + `contactos` (`tipo_contacto:["Recrutamento"]`) e faz upsert MailerLite por nível, registando o estado na linha de `recrutamento`.
- `contactos.tipo_contacto` (array, criado pelo cliente) preenchido a partir do `request_type` — mapa `REQUEST_TYPE_TO_TIPO_CONTACTO` (`src/lib/properties.ts`). `Senhorio`/`Procurador`/`investidor` por atribuir: nenhum formulário gera esses casos.
- `contactos.origem` = `"site"` gravado por `createLead()` e pelo insert em `contactos` de `/api/recrutamento` (desde 2026-10-08, verificado ao vivo em `/contacto` e `/recrutamento`). Sem constraint na coluna. Leads anteriores têm `origem` vazio — distinguir pelo array `tipos`. O chat (widget do portal) não grava em `contactos` por este repo.
- Quiz (`src/lib/recruitment.ts`, 10 perguntas, 0-30, 4 níveis): candidatura sem quiz deixa `pontuacao`/`nivel`/`quiz_respostas` `null`. Relatório por IA: `sendReport()` → `/api/quiz-report` → Anthropic → `quiz_reports` (token público RLS) → `/recrutamento/relatorio?t=...` → MailerLite. Confirmado ao vivo.
- Leads do `/servicos` ("Quero Vender", rota `/servicos`) disparam email para `miguel.germano@figueirahome.pt` via Resend (`src/lib/resend.ts`, `RESEND_API_KEY`/`RESEND_REMETENTE`; remetente `noreply@miguelgermano.com`, domínio verificado no Resend). Gate `request_type === "servicos"` em `createLead()`; falha de envio não bloqueia o lead.
- `/servicos` reescrito 2026-09-18 (9 etapas, leadbar de origem do comprador, grelha de 6 pessoas, secção `#preco`; imagens em `public/servicos/*.webp`). WhatsApp mantém-se `913 702 002` (o HTML do cliente trazia `928 318 953`, resíduo do subdomínio antigo — confirmado não mudar). Bandeiras são imagens WebP de <1KB em `public/servicos/flags/<iso2>.webp` (32, de flagcdn.com) via `<Flag>` em `servicos/page.tsx`; globo em SVG inline. **Não voltar a emoji + `Noto_Color_Emoji`**: eram ~900KiB de fontes no caminho crítico (PageSpeed mobile 62, FCP 5,9s, LCP 7,0s em 2026-10-09; depois da correção mobile **98**, FCP 1,2s, LCP 2,4s; desktop 100). Flag `wide` dos `metrics` de cada `case` já corrigida.
- **Push para eGO** (`src/lib/ego.ts`, `PUT websiteapi.egorealestate.com/v1/Lead`, `EGO_LEAD_API_TOKEN`) só dispara na ficha de imóvel, com imóvel `publicado` e `ego_id` válido. A API do eGO **não valida o RID** nem faz dedupe — RID inválido cria "Pedido de Informação" órfão. `/contacto` e `/servicos` nunca enviam `property_id`, nunca tocam no eGO.
- Rate-limit Cloudflare (5 pedidos/10s por IP) cobre todos os `/api/*`.

### Chat
- Chat AI interno **removido**; widget externo (`public/widget.js`) fala com os agentes do `figueira-home-portal` (FastAPI/Fly.io, Supabase próprio) via `/api/site-chat` (proxy que injeta `X-Widget-Key`/`WIDGET_CHAT_SECRET`).

### Consentimento, analytics e legal
- Banner de cookies bloqueia GA4/Meta Pixel até "Aceitar" (`analytics-scripts.tsx`). O banner vem **no HTML do servidor** (visível por omissão) porque o texto dele era o elemento LCP no telemóvel (4,4s, PageSpeed 2026-10-08, por só aparecer após hidratação); um script inline no `layout.tsx` põe `data-consent` no `<html>` a quem já decidiu e `html[data-consent] .cookie-banner{display:none}` (`globals.css`) esconde-o antes da pintura. Reabrir preferências remove o atributo. Não mudar para `useState(false)`+`useEffect`: o LCP volta a piorar. Pixel ativo em produção (confirmado 2026-09-29, `PageView` chega à Meta).
- Evento `Lead`: `trackLead()` (`src/lib/track.ts`, no-op sem consentimento) dispara após resposta ok de `/api/leads` (`contact-form.tsx` — cobre `/contacto` e ficha de imóvel; `servicos/contact-form.tsx`) e `/api/recrutamento` (`recruitment-form.tsx`). Honeypot/erros não contam. Confirmado ao vivo em `/recrutamento` (2026-10-08: `ev=Lead` em `facebook.com/tr`, pixel `821222191626360`); `/contacto` e `/servicos` não testados com consentimento. Ao testar candidaturas: o formulário lê o quiz de `localStorage` (`quiz_perfil`), por isso um browser com quiz anterior grava pontuação sem o utilizador o repetir; a candidatura entra no MailerLite — apagar também o subscritor de teste.
- `/politica-privacidade` e `/politica-cookies` cobrem WhatsApp e profiling do quiz. Emails de contacto: `geral@figueirahome.pt`.
- Footer (`video-footer.tsx`): imagem estática em vez de vídeo (pedido do cliente). `/recrutamento` usa `jumpToAnchor()` nas âncoras do footer (`scroll-behavior:smooth` falha em saltos muito longos, página ~23000px).

### Segurança e conteúdo
- Headers (`next.config.ts`): CSP, HSTS, X-Frame-Options, X-Content-Type-Options, Referrer-Policy, Permissions-Policy.
- **Webcheck.pt (2026-12-10, relatório em `docs/www.figueirahome.pt - Webcheck.pdf`):** Cloudflare com *Always Use HTTPS* e *Minimum TLS 1.2*; DNSSEC ativo (DS na **amen.pt**, Digest Type `2`; se o domínio sair da Cloudflare remover primeiro o DS). Pendentes: DMARC `p=none`→`quarantine` e SPF `~all`→`-all` só depois de ler os relatórios DMARC em `postmaster@` (SPF não inclui SendGrid); HSTS preload **não** pedir (subdomínios do VPS); `lp.`/`sip.` em proxy dão erro 1000/403 (pré-existente).
- Menu mobile fullscreen em `z-100`, acima do `MobileCtaBar` (`z-95`) em `/recrutamento` (`site-chrome.tsx`).
- Blog antigo: 68 artigos, `src/content/blog/index.json` (metadados) + `src/content/blog/posts/<slug>.json`, ambos com import lazy em `src/lib/blog.ts`. Imagens em `public/blog/archive/<slug>/imagem-NN.webp` (1000px, q72; 190 imagens, 21,8MB → 12,1MB; PageSpeed mobile `/blog` 97, LCP 2,4s); novas imagens do blog: converter para WebP antes de referenciar. Fontes via `next/font`; `.section-title`/`.hero-title` é o único override de fonte sans.

### Monitorização
- UptimeRobot ativo para figueirahome.pt (verificado em setembro); falta monitorizar o portal Fly.io (fora deste repo). Notificação Cloudflare "Site em baixo" **inativa**: precisa de Health Check (plano Pro).

## Ficheiros principais

- `src/lib/properties.ts` — consultas/filtros/mapeamento de `imoveis`, `createLead()`, `getPropertyBySlug`.
- `src/app/imoveis/[slug]/page.tsx` + `src/components/property-detail-browser-fallback.tsx` — ficha SSR e espelho client-side.
- `src/components/property-gallery.tsx` — hero/lightbox/miniaturas.
- `src/components/contact-form.tsx`, `src/components/servicos/contact-form.tsx`, `src/components/recruitment-form.tsx` — formulários (disparam `trackLead()`).
- `src/app/api/leads/route.ts`, `src/app/api/recrutamento/route.ts`, `src/app/api/quiz-report/route.ts` — endpoints de leads, candidatura e relatório por IA.
- `src/lib/recruitment.ts`, `src/app/recrutamento/relatorio/page.tsx` — quiz, pontuação, relatório.
- `src/components/site-chrome.tsx` — nav + menu mobile; `src/components/recruitment/` — `mobile-cta-bar.tsx` e restante UX de conversão do `/recrutamento`.
- Seletor pt/en/fr: `LanguageSwitcher` em `site-chrome.tsx` (dropdown próprio com bandeiras WebP de `public/servicos/flags/`, en = `gb`; instâncias desktop e mobile; Google Translate removido na fatia 2). `src/lib/team.ts` e `public/equipa/leticia-carvalho.webp` — consultora adicionada nos commits mais recentes.
- `next.config.ts` — headers de segurança. `src/app/globals.css` — design tokens; `.recruitment-page` (`--r-*`).
- `.github/workflows/deploy-blog.yml`, `scripts/blog-sync.mjs`, `public/admin/{index.html,config.yml,init.js}`, `workers/decap-oauth/`, `docs/guia-blog-miguel.md` — painel de blog.

## Decisões arquiteturais

- **Tradução:** conteúdo fixo/blog em ficheiros versionados com carregamento lazy; imóveis em tabelas separadas por referência, idioma, hash da fonte e versão do glossário. Sem IA no caminho normal de leitura; dados estruturados e preços vêm da fonte atual. Ausência ou desatualização devolve português atual com aviso, nunca tradução antiga silenciosa. Preservar slugs, filtros, contratos de leads e IDs/pontuação do quiz; não enviar dados introduzidos em formulários.
- O processamento deve reservar custo atomicamente antes da chamada e reconciliar com usage real; uma resposta desconhecida mantém reserva. Testes locais usam ledger isolado de um operador e produção requer orçamento partilhado, testes de concorrência e reconfirmação de preços. Conteúdo com divergência numérica de imóveis fica `review_required` com fallback. A verificação estrutural não garante fidelidade semântica; rascunhos legais e comerciais exigem revisão humana.
- **Imagens (performance):** o `/_next/image` no Worker **não otimiza**; por isso `images.unoptimized: true` e as imagens de `public/` são **WebP já redimensionado** (equipa 720px, banners 1600px, fundo 1920px; 29MB → 1,5MB; GTmetrix home nota C→A). Novas imagens: converter para WebP no tamanho de uso; nunca PNG/JPG de vários MB. `public/_headers` dá `Cache-Control` de 30 dias. Os PNG/JPG originais ficam em `public/` (podem estar referenciados fora do repo); `public/Video/hero-web.mp4` (17MB) não é usado.

- Nunca `import` estático de JSON/dados grandes no top-level de ficheiros partilhados pelo bundle do Worker — usar `await import()` preguiçoso (causou 503 por CPU-limit em cold start).
- Rotas server-side: Zod valida → lógica → `fetch` directo a APIs externas (nunca SDKs pesados no bundle do Worker).
- `React.cache()` quando uma rota chama a mesma query em `generateMetadata` e no componente.
- `NEXT_PUBLIC_*` ficam **gravadas no bundle no build** — mudar `.env.local` não chega, é preciso `npm run deploy`. Secrets (`wrangler secret put`) aplicam-se em runtime, sem rebuild.
- CSP sem nonces (exigiriam dynamic rendering, incompatível com o Worker de CPU limitada): `script-src`/`style-src` com `'unsafe-inline'` + allowlist (GA4, Pixel, widget). `img-src`/`frame-src` largos (`https:`) de propósito — fotos do CDN do eGO e vídeo com iframe https arbitrário.
- `quiz_reports`: sem unique em `email`, `/api/quiz-report` sempre `insert()` — repetir o quiz gera relatório+token novos (confirmado com o cliente 2026-09-17; não mudar para upsert sem pedido). Leitura pública por token via RLS, sem política de INSERT (só `service_role` escreve).
- Segredos partilhados com serviços externos: header próprio (`X-Widget-Key`) com comparação constant-time — nunca confiar em CORS sozinho.
- Analytics só após consentimento explícito — exigência legal.
- **Runbook — "CPU time limit"**: `npx wrangler tail figueira-home --format pretty`; `npx wrangler deployments list --name figueira-home` + `npx wrangler rollback --version-id <id>` repõem a version anterior.
- Blog: antigos em JSON estático; novos em markdown no repo (Decap) convertidos no build — nunca ler o blog em runtime (o parse de JSON grande já causou 1102). Catálogo runtime Supabase; `imovel_ref` é a referência pública mais fiável; não existe tabela de agentes.
- Painel de blog sem servidor: Decap é só ficheiros estáticos (zero CPU no Worker); Keystatic descartado por precisar de route handler no Worker.

## Bugs conhecidos e dívida técnica

- **CRÍTICO — `contactos` e `imoveis` sem Row Level Security.** Chave `anon` pública lê as duas tabelas na íntegra (inclui dados pessoais de leads e candidatos). Migração pronta (`supabase/migrations/20260831210000_rls_contactos_imoveis.sql`) **NÃO APLICADA**: `figueira-home-portal` (repo externo) usa a mesma `anon` no browser. Resolver acesso do portal com autenticação/políticas adequadas ou backend protegido; `service_role` nunca no browser. Estado de RLS da tabela `recrutamento` por verificar.
- Erro 1102 (2026-12-07, plano Free) **resolvido** pelo plano Paid; ficam `prefetch={false}` e a incremental cache em static assets. Ainda por explicar: 500 «promise created by a request that has since ended» em RSC repetidos (talvez flag `handle_cross_request_promise_resolution`). `/` , `/imoveis`, fichas e consultores são dinâmicos (120–300 ms CPU; 1.º pedido do isolate 100–300 ms).
- Cold-start CPU-limit (erro 1102, 503 em todo o site) já aconteceu 2x: 2026-09-11 (rollback + dedupe) e 2026-10-08 (~25 min em baixo, rajada de 126 pedidos a artigos do blog; cada isolate frio fazia parse do `blog-archive.json` de 3,2MB; resolvido por rollback + divisão do blog). Provável origem dos erros 5xx no Search Console. Pode voltar noutra rota — ver runbook. **Nunca correr loops/rajadas de pedidos contra produção**; testar com pedidos espaçados + `wrangler tail`.
- Search Console: a validação de 404 de outubro falhou para URLs antigas. A versão documentada d2e96336 acrescentou redirects. Pedir nova validação e rever os restantes grupos de indexação. Os redirects em next.config.ts preservam artigos e rotas antigas. /wp-*, /cdn-cgi e /?p=N ficam em 404 por decisão. O sitemap ainda usa a data atual em lastmod.
- Fallback do eGO para RID inválido imprevisível — confirmar com suporte eGO.
- Falta QA num telemóvel físico ao recrutamento e à barra móvel. O teste em Chrome cobre larguras simuladas de 390 e 1440 px.
- Favicon em falta (404): precisa de asset dedicado do cliente/designer.
- Opt-out "PARAR" prometido na política de privacidade (§9) sem implementação no agente WhatsApp (repo externo).
- Testemunhos da homepage ("Ana Carvalho", "Ricardo Silva", "Luísa Monteiro") por confirmar se são reais/autorizados ou placeholder.
- 6 leads de teste no eGO CRM (`Teste eGO QA`, `Teste eGO QA2`, `Teste eGO Direto`, `Teste Node Fetch`, `Teste RID Invalido`, `Teste RID Invalido 2`) — sem endpoint de delete, apagar na UI do eGO.
- Painel de blog: negrito/links/citações não suportados; Action pode falhar em Google Fonts (3 tentativas mitigam; opção por fazer: `next/font/local`); a faixa mostra o estado da Action, não confirma que o artigo abre; 3 artigos de teste em `main`.

## Próximos passos

1. **Miguel testa o painel no Worker de teste** (aguardar feedback); ajustar o que pedir (ex. negrito/links/imagens inline, aviso de citações no guia).
2. Limpar os 3 artigos de teste do `main` pelo painel.
3. **Lançar o painel em produção (precisa de aprovação explícita)**: 2.ª OAuth App do GitHub + 2.ª instância do Worker OAuth (callback próprio), atualizar `public/admin/init.js` e `ALLOWED_ORIGINS`, Miguel define `DEPLOY_ALVO=producao`, deploy do site (rollback `75974d29`), testar `/admin` em produção, atualizar este ficheiro.
4. Revisão editorial en/fr (utilizador), jurídica das políticas e das bios; depois abrir indexação (remover `noindex`, hreflang, sitemap por idioma).
5. Tradução automática de artigos novos por PR (decisões: quem revê, quando dispara, se inclui antigos) — só depois do ponto 4.
6. Em paralelo: RLS de `contactos`/`imoveis` (crítico) e de `recrutamento`; pendentes do cliente (testemunhos, opt-out "PARAR", favicon); DMARC/SPF; Search Console; QA em telemóvel físico; 2.º check de uptime no portal.
7. Dez 2027: rodar o token Cloudflare `figueira-home-github-deploy`.

<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
