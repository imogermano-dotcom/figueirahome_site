# AGENTS.md — Figueira Home

Handoff operacional atualizado em 2026-12-06. Manter este ficheiro abaixo de 200 linhas e substituir informação ultrapassada.

## Estado atual

- Site institucional e catálogo imobiliário: Next.js App Router, Supabase (Postgres/PostgREST), Cloudflare Workers (via OpenNext). Formulários de contacto, recrutamento (quiz + relatório de perfil por IA) e chat (widget externo do portal).
- Produção: `https://figueirahome.pt` e `https://www.figueirahome.pt` (Worker Custom Domains; `www` redireciona para apex). Preview/backup: `https://figueira-home.miguel-germano.workers.dev`. Branch `teste/alteracao-cliente` sincronizada com `origin` (`4625b9c`); `main` aguarda aprovação do cliente. Último deploy: versão `7f8b717c` de 2026-12-06 (build do commit `4625b9c` num worktree limpo; inclui consultora Letícia, consentimento de `/servicos`, 2.º Pixel Meta `2099212427379707` e secção `#apagar-dados` da privacidade). Rollback: `8bb416d8` (só consentimento) ou `5a1b7334` (2026-10-29).
- Estado local observado: `.gitignore`, `AGENTS.md`, `next-env.d.ts`, `src/components/servicos/contact-form.tsx` e `src/lib/properties.ts` modificados; há trabalho de tradução não acompanhado. Preservar `next-env.d.ts`, `property-catalogue-local.png`, `public/equipa/leticia.png` e `tsconfig.tsbuildinfo`; não os incluir inadvertidamente em commits/deploys. Nenhum commit ou deploy foi pedido.
- Prioridade: substituir Google Translate por **Claude Haiku 5.5**. Plano e histórico completos em `docs/plans/traducao-haiku.md`; amostras em `docs/plans/avaliacao-haiku.md`. Decidido: inglês britânico e francês de França em `/en/` e `/fr/`, português sem prefixo, conteúdo público, imóveis verificados de hora a hora, teto de produção de 5 USD/mês e preview antes de lançamento. Relatório personalizado do quiz e chat externo ficam fora desta fase.
- Há infraestrutura e Worker separados testados localmente, mas **não integrados no site principal nem instalados**; migração não aplicada. `.tmp-i18n-prototype/` é um protótipo ignorado, incompleto, com avisos, fallback português e `noindex`, não uma prévia final. Rascunhos de páginas, políticas, serviços, equipa, quiz, recrutamento, home e um artigo continuam por rever. Ver `docs/plans/revisao-traducao-{recrutamento,home,servicos,blog}.md` e `revisao-traducoes-legais.md`.
- Em 2026-12-06, o build local de produção da prévia passou e o Chrome validou recrutamento em en/fr a 390 e 1440 px, com CSP ativa: rejeição de cookies, visibilidade da barra móvel, ligação final ao quiz, simulador, pontuações 30/0 e confirmações. O proxy validou oito pedidos fictícios de relatório e candidatura, com tráfego externo bloqueado. Continuam pendentes as integrações reais e a revisão editorial e comercial.
- Orçamento adicional de testes autorizado: **1 USD**, separado de custos históricos desconhecidos; ledger persistente `.translation-work/test-budget/` não se apaga nem reinicializa e só admite um operador. Última verificação: 95 respostas liquidadas, **0,087506 USD calculados**, sem impostos nem reservas pendentes. Amostra histórica separada: 18 respostas/$0,0264771, sem usage das falhas. Não fazer chamadas pagas fora do ledger nem geração em massa antes de validar orçamento partilhado e fluxo.
- Pedir aprovação explícita antes de aplicar migração, instalar Worker ou publicar; preservar produção e fazer restantes tarefas autorizadas sem pedir confirmação para cada passo.
- Site antigo (WordPress) continua vivo no VPS CloudPanel (`165.22.31.75`), só deixou de ser apontado pelo domínio. Email (MX Microsoft 365 + SendGrid), `cloudpanel.`, `lp.`, `sip.` — todos intocados.
- Dev local: `http://localhost:3000` (`npm run dev`, Turbopack). CSS/HMR preso em cache: matar processo na porta 3000, `rm -rf .next` (às vezes 2x), reiniciar. Mudar `next.config.ts` exige reiniciar o servidor.
- Deploy: `npm run deploy` (`opennextjs-cloudflare build && deploy`). Nunca usar Turbopack para produção.
- Segredos: `.env.local` local (gitignored) + `wrangler secret put <NOME>` em produção (nunca em `vars` do `wrangler.jsonc`). Nunca expor valores de Supabase/Anthropic/MailerLite/Cloudflare/Widget/eGO/Resend em texto. Chaves Supabase no formato novo `sb_publishable_...`/`sb_secret_...` (legacy JWT desligado em 2026-09-12; sem regressão verificada em 2026-09-17).
- `client-reference/` é gitignored — docs internos do cliente que nunca podem ficar em `public/`. `property-catalogue-local.png`, `tsconfig.tsbuildinfo` e alterações soltas em `next-env.d.ts` são locais, não commitar.

## Implementado

### Tradução — apenas local
- `src/lib/translation-*.ts` prepara validação estrutural, orçamento, provider Haiku, rotas/SEO, conteúdo legal, blog, equipa, quiz e imóveis; `src/components/legal-translated-content.tsx` reconstrói conteúdo com marcação de confiança. Conteúdo candidato está em `src/content/{legal,quiz,blog-translations,site-translations,team-translations}/`; scripts e revisão em `docs/plans/`.
- `supabase/migrations/20261101120000_translation_foundation.sql` define tabelas próprias com RLS, reservas e progresso; `workers/translation/` contém cron horário separado, lease, lotes e retoma. Testados com PGlite/API simulada, concorrência em PostgreSQL local e Wrangler `--dry-run`; não validam serviço real. Limitações: mais de 500 linhas interrompem execução, rascunhos podem acumular e falha de gravação após resposta paga pode exigir repetição.
- `.tmp-i18n-prototype/` contém rotas, dicionários e componentes locais. Os artefactos gerados verificam hash da fonte e estrutura. Recrutamento integra 97 campos e trechos adicionais, convite final para o quiz, oito cartões de formadores com temas e controlos localizados, diagrama de formação e acompanhamento, barra móvel e indicador de leitura. As biografias apresentam o original português com aviso localizado. Serviços e home são parciais. Foi traduzido um dos 68 artigos. A revisão sinalizou 64 descrições possivelmente truncadas e nove possíveis continuações.
- Testes em `tests/`; `docs/plans/testar-worker-traducao.mjs` cobre cenários com serviços simulados. `docs/plans/consultar-orcamento-local.mjs` consulta o ledger; `docs/plans/guardar-resposta-teste.cjs` protege a captura local em parte do fluxo, não recupera respostas antigas e não está ligado ao Worker.

### Catálogo e fichas de imóvel
- `/imoveis` (lista) é **renderizada no servidor** com `getProperties(filters)` (desde 2026-10-08; antes carregava no browser após hidratação: CLS 0,32, LCP 2,2s no GTmetrix, HTML sem imóveis). Filtros/ordem em `applyFilters` (`src/lib/properties.ts`); `PropertyResults` foi removido. Os cartões usam a foto do eGO em `Z640x480` (82KB vs 256KB em `Z1280x1024`; o CDN também aceita `Z480x360` e `Z320x240`, não `Z400x300`); na galeria da ficha (`property-gallery.tsx`) as miniaturas usam `Z320x240` + `lazy`, a imagem principal `srcSet` 640/800/1024/1280 com `fetchPriority="high"`, e a lightbox o tamanho máximo. Helpers `egoImage`/`egoSrcSet` em `src/lib/property-images.ts`. **Tamanhos que o CDN do eGO aceita:** Z320x240, Z480x360, Z640x480, Z800x600, Z1024x768, Z1280x1024 (Z960x720, Z400x300, Z240x180, Z160x120 dão 404). **Regra:** o React gera um `<link rel=preload>` por cada `<img>` SSR sem `loading="lazy"` — nunca renderizar dezenas de `<img>` grandes sem lazy (a ficha chegou a pré-carregar ~52 fotos de 256KB: mobile 78 / desktop 76, LCP 4,8s / 3,2s). Medido em produção: CLS 0, TTFB ~0,4s, 46 cartões no HTML.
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
- `/politica-privacidade` e `/politica-cookies` cobrem WhatsApp, profiling do quiz, Google Translate vs GA/Pixel. Emails de contacto: `geral@figueirahome.pt`.
- Footer (`video-footer.tsx`): imagem estática em vez de vídeo (pedido do cliente). `/recrutamento` usa `jumpToAnchor()` nas âncoras do footer (`scroll-behavior:smooth` falha em saltos muito longos, página ~23000px).

### Segurança e conteúdo
- Headers (`next.config.ts`): CSP, HSTS, X-Frame-Options, X-Content-Type-Options, Referrer-Policy, Permissions-Policy.
- Menu mobile fullscreen em `z-100`, acima do `MobileCtaBar` (`z-95`) em `/recrutamento` (`site-chrome.tsx`).
- Blog: 68 artigos, `src/content/blog/index.json` (metadados, 52KB) + `src/content/blog/posts/<slug>.json` (1 por artigo), ambos com import lazy em `src/lib/blog.ts`. Para editar/acrescentar um artigo: criar/editar o JSON do slug **e** a entrada no índice (sem `blocks`/`images`). Imagens em `public/blog/archive/<slug>/imagem-NN.webp` (1000px, q72; 190 imagens, 21,8MB → 12,1MB em 2026-10-09; PageSpeed mobile `/blog` 95 e LCP 2,7s antes disto; depois **97**, LCP 2,4s); os JPG originais ficam ao lado. Novas imagens do blog: converter para WebP antes de referenciar. Fontes via `next/font`; `.section-title`/`.hero-title` é o único override de fonte sans. Google Translate (pt/en/fr): `translate="no"` só no valor concreto, nunca no contentor.

### Monitorização
- UptimeRobot ativo para figueirahome.pt na última verificação, em setembro. Falta monitorizar o portal Fly.io, fora deste repo.
- Notificação Cloudflare "Site em baixo" criada mas **inactiva**: plano `free` tem 0 Health Checks (precisa Pro). Activa-se sozinha quando o Health Check for criado (Traffic → Health Checks → `https://www.figueirahome.pt`).

## Ficheiros principais

- Prévia de recrutamento em `.tmp-i18n-prototype/src/components/`: `localized-recruitment.tsx`, `recruitment/trainers.tsx`, `recruitment/mobile-cta-bar.tsx` e `cookie-consent-banner.tsx`. Reutiliza `recruitment/scroll-progress.tsx`. A regra de visibilidade da barra está em `.tmp-i18n-prototype/src/app/globals.css`.
- `.tmp-i18n-prototype/test-browser-recruitment.cjs` abre o Next local diretamente e encaminha pedidos de API para `test-proxy.cjs`. Os resultados e as lacunas de conteúdo estão em `docs/plans/revisao-traducao-recrutamento.md`.

- `src/lib/properties.ts` — consultas/filtros/mapeamento de `imoveis`, `createLead()`, `getPropertyBySlug`.
- `src/app/imoveis/[slug]/page.tsx` + `src/components/property-detail-browser-fallback.tsx` — ficha SSR e espelho client-side.
- `src/components/property-gallery.tsx` — hero/lightbox/miniaturas.
- `src/components/contact-form.tsx`, `src/components/servicos/contact-form.tsx`, `src/components/recruitment-form.tsx` — formulários (disparam `trackLead()`).
- `src/lib/track.ts`, `src/components/analytics-scripts.tsx` — Pixel/GA4 e evento `Lead`.
- `src/app/api/leads/route.ts`, `src/app/api/recrutamento/route.ts`, `src/app/api/quiz-report/route.ts` — endpoints de leads, candidatura e relatório por IA.
- `src/lib/recruitment.ts`, `src/app/recrutamento/relatorio/page.tsx` — quiz, pontuação, relatório.
- `src/lib/mailerlite.ts`, `src/lib/resend.ts`, `src/lib/ego.ts` — MailerLite, email de leads do `/servicos`, push eGO.
- `public/widget.js` + `src/app/api/site-chat/route.ts` — chat + proxy protegido.
- `src/lib/supabase.ts` — clientes Supabase (browser/service/public-server).
- `src/components/site-chrome.tsx` — nav + menu mobile; `src/components/recruitment/` — `mobile-cta-bar.tsx` e restante UX de conversão do `/recrutamento`.
- `src/components/google-translate.tsx` — seletor pt/en/fr e integração Google Translate existente, atualmente avariada; `site-chrome.tsx` monta instâncias desktop e mobile. `src/lib/team.ts` e `public/equipa/leticia-carvalho.webp` — consultora adicionada nos commits mais recentes.
- `next.config.ts` — headers de segurança. `src/app/globals.css` — design tokens; `.recruitment-page` (`--r-*`).
- `.impeccable/config.json` — supressões do detector de design (commitado, sem segredos).

## Decisões arquiteturais

- Na prévia de recrutamento, a barra móvel surge depois de uma decisão de cookies e fica oculta enquanto as preferências estiverem abertas. A validação funcional de referência é o build local de produção com CSP ativa e pedidos simulados. A opção de suspender CSP no Chrome existe para testes em modo de desenvolvimento.

- **Tradução:** conteúdo fixo/blog em ficheiros versionados com carregamento lazy; imóveis em tabelas separadas por referência, idioma, hash da fonte e versão do glossário. Sem IA no caminho normal de leitura; dados estruturados e preços vêm da fonte atual. Ausência ou desatualização devolve português atual com aviso, nunca tradução antiga silenciosa. Preservar slugs, filtros, contratos de leads e IDs/pontuação do quiz; não enviar dados introduzidos em formulários.
- O processamento deve reservar custo atomicamente antes da chamada e reconciliar com usage real; uma resposta desconhecida mantém reserva. Testes locais usam ledger isolado de um operador e produção requer orçamento partilhado, testes de concorrência e reconfirmação de preços. Conteúdo com divergência numérica de imóveis fica `review_required` com fallback. A verificação estrutural não garante fidelidade semântica; rascunhos legais e comerciais exigem revisão humana.

- **Imagens (performance):** o `/_next/image` no Worker **não otimiza** (devolvia o PNG original, sem `Cache-Control`; GTmetrix 2026-10-08, home em Seattle: antes 12,1MB (11,6MB imagens), nota C 71%/83%, LCP 2,6s, TTFB 1,9s; depois do WebP 1,44MB, nota A 88%/96%, LCP 1,5s, TBT 30ms, TTFB 0,96s, carregamento 3,8s). Por isso `images.unoptimized: true` e as imagens grandes de `public/` são **WebP já redimensionado** (script `sharp` pontual: equipa 720px, banners 1600px, fundo 1920px; 29MB → 1,5MB). Novas imagens: converter para WebP no tamanho de uso antes de pôr em `public/`; nunca PNG/JPG de vários MB. `public/_headers` dá `Cache-Control` de 30 dias aos estáticos. Os PNG/JPG originais ficam em `public/` porque podem estar referenciados fora do repo (MailerLite, Google Business) — apagar só depois de confirmar. `public/Video/hero-web.mp4` (17MB) não é usado pelo código.

- Nunca `import` estático de JSON/dados grandes no top-level de ficheiros partilhados pelo bundle do Worker — usar `await import()` preguiçoso (causou 503 por CPU-limit em cold start).
- Rotas server-side: Zod valida → lógica → `fetch` directo a APIs externas (nunca SDKs pesados no bundle do Worker).
- `React.cache()` quando uma rota chama a mesma query em `generateMetadata` e no componente.
- `NEXT_PUBLIC_*` ficam **gravadas no bundle no build** — mudar `.env.local` não chega, é preciso `npm run deploy`. Secrets (`wrangler secret put`) aplicam-se em runtime, sem rebuild.
- CSP sem nonces (exigiriam dynamic rendering, incompatível com o Worker de CPU limitada): `script-src`/`style-src` com `'unsafe-inline'` + allowlist (GA4, Pixel, Google Translate, widget). `img-src`/`frame-src` largos (`https:`) de propósito — fotos do CDN do eGO e vídeo com iframe https arbitrário.
- `quiz_reports`: sem unique em `email`, `/api/quiz-report` sempre `insert()` — repetir o quiz gera relatório+token novos (confirmado com o cliente 2026-09-17; não mudar para upsert sem pedido). Leitura pública por token via RLS, sem política de INSERT (só `service_role` escreve).
- Segredos partilhados com serviços externos: header próprio (`X-Widget-Key`) com comparação constant-time — nunca confiar em CORS sozinho.
- Analytics só após consentimento explícito — exigência legal.
- Sem CMS: blog estático, catálogo runtime Supabase. `imovel_ref` é a referência pública mais fiável. Não existe tabela de agentes: responsáveis derivam de `angariador`/`vendedor` + `figueiraTeam`.
- **Runbook — "CPU time limit"**: `npx wrangler tail figueira-home --format pretty`; `npx wrangler deployments list --name figueira-home` + `npx wrangler rollback --version-id <id>` repõem a version anterior.

## Bugs conhecidos e dívida técnica

- **Tradução avariada em produção:** com `agent-browser`, selecionar English em `/contacto` mudou o seletor, mas não o texto; o `<select class="goog-te-combo">` do Google apareceu sem opções. A Google anunciou fim do suporte ao Website Translator Widget em 2026-10-01: https://developers.google.com/search/blog/2020/05/google-translates-website-translator?hl=en . Isto é consistente com o sintoma, mas não prova a causa exata. Foram experimentadas localmente permissões CSP para `translate-pa.googleapis.com`; não resolveram e foram revertidas. Não há correção ou deploy desta investigação.
- **Alternativa Cloudflare por testar:** utilizador pediu avaliar Workers AI gratuita (`@cf/meta/m2m100-1.2b`); modelo/qualidade pt→en/fr, consumo real, integração OpenNext, conteúdo dinâmico e limites ainda não verificados. A Cloudflare documenta 10.000 neurons/dia gratuitos, partilhados; no plano Free os pedidos acima do limite falham, em plano Paid há cobrança. Confirmar plano/uso da conta e evitar custos antes de testes: https://developers.cloudflare.com/workers-ai/platform/pricing/ . Não enviar valores de formulários ou dados pessoais para tradução; prever cache, limites e degradação segura.
- Wrangler: login OAuth renovado em 2026-12-06 (`wrangler login`; o token expirara). Deploy a partir do Windows exige `node_modules` real (junction/symlink dá EPERM no OpenNext); em worktree, usar `npm ci` e copiar `.env.local`.
- `npm run build` passou durante a investigação; o lint isolado de `next.config.ts` passou. `npm run lint` global falhou em erros preexistentes e ficheiros gerados de `.open-next`; não confundir com regressão da tradução.
- **CRÍTICO — `contactos` e `imoveis` sem Row Level Security.** Chave `anon` pública lê as duas tabelas na íntegra (inclui dados pessoais de leads e candidatos). Migração pronta (`supabase/migrations/20260831210000_rls_contactos_imoveis.sql`) **NÃO APLICADA**: `figueira-home-portal` (repo externo) usa a mesma `anon` no browser. Resolver acesso do portal com autenticação/políticas adequadas ou backend protegido; `service_role` nunca no browser. Estado de RLS da tabela `recrutamento` por verificar.
- Cold-start CPU-limit (erro 1102, 503 em todo o site) já aconteceu 2x: 2026-09-11 (rollback + dedupe) e 2026-10-08 (~25 min em baixo, rajada de 126 pedidos a artigos do blog; cada isolate frio fazia parse do `blog-archive.json` de 3,2MB; resolvido por rollback + divisão do blog). Provável origem dos erros 5xx no Search Console. Pode voltar noutra rota — ver runbook. **Nunca correr loops/rajadas de pedidos contra produção**; testar com pedidos espaçados + `wrangler tail`.
- Search Console: a validação de 404 de outubro falhou para URLs antigas. A versão documentada d2e96336 acrescentou redirects. Pedir nova validação e rever os restantes grupos de indexação. Os redirects em next.config.ts preservam artigos e rotas antigas. /wp-*, /cdn-cgi e /?p=N ficam em 404 por decisão. O sitemap ainda usa a data atual em lastmod.
- Fallback do eGO para RID inválido imprevisível — confirmar com suporte eGO.
- Falta QA num telemóvel físico ao recrutamento e à barra móvel. O teste em Chrome cobre larguras simuladas de 390 e 1440 px.
- Favicon em falta (404): precisa de asset dedicado do cliente/designer.
- Opt-out "PARAR" prometido na política de privacidade (§9) sem implementação no agente WhatsApp (repo externo).
- Testemunhos da homepage ("Ana Carvalho", "Ricardo Silva", "Luísa Monteiro") por confirmar se são reais/autorizados ou placeholder.
- 6 leads de teste no eGO CRM (`Teste eGO QA`, `Teste eGO QA2`, `Teste eGO Direto`, `Teste Node Fetch`, `Teste RID Invalido`, `Teste RID Invalido 2`) — sem endpoint de delete, apagar na UI do eGO.

## Próximos passos

1. Completar a prévia de recrutamento: traduzir as biografias e rever convites intermédios, elementos visuais e rodapé. Rever alegações, vagas, comissões, pressupostos do simulador e condições de formação. A inclusão do gráfico a cinco anos aguarda decisão editorial e validação da base da comparação, incluindo o aumento hipotético de 50 € por ano no salário mínimo. O relatório e email personalizados permanecem em português com aviso.
2. Completar home, serviços e restantes páginas; rever políticas, equipa, quiz e blog. Resolver a revisão das fontes do blog antes de tradução em massa. A revisão estrutural não substitui revisão linguística, jurídica ou comercial.
3. Validar automação de imóveis e orçamento partilhado em condições representativas, incluindo falhas, limites, atualização da fonte e retoma; resolver limites conhecidos e verificar preços e limites da plataforma. Não ativar nem aplicar migração sem aprovação.
4. Integrar idiomas e SEO no site principal, completar preview, testar navegação, consentimento, formulários, acessibilidade, metadados, sitemap, desempenho e fallback. Entregar prévia para aprovação explícita antes de aplicar migração, instalar Worker e publicar; preparar rollback.
5. Em paralelo, decidir arquitetura de acesso do `figueira-home-portal` para resolver RLS crítica e verificar RLS de `recrutamento`; reunir pendentes do cliente: testemunhos, opt-out "PARAR" e favicon. Não enviar mensagens sem instrução explícita.
6. Medir antes de novas otimizações; confirmar opcionalmente `ev=Lead` em `/contacto` e `/servicos` (este último envia email), fazer QA em telemóvel físico, confirmar fallback de RID com eGO e criar 2º check de uptime no portal. Merge para `main` apenas com aprovação do cliente.

<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
