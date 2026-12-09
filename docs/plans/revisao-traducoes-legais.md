# Triagem dos rascunhos legais

Comparação preliminar dos rascunhos de 2026-11-03 com os textos portugueses em `src/content/legal/sources/`. Não é revisão jurídica nem aprovação para publicação. Os quatro ficheiros mantêm `reviewed:false`.

- **Cookies, inglês, `segment.18`:** o original refere “cookies necessários”; a tradução acrescentava “strictly”. Removido no rascunho para não estreitar o sentido; confirmar na revisão humana.
- **Privacidade, inglês, `segment.13` e `segment.29`:** o mesmo regulamento aparecia como “RGPD” e “GDPR”. Uniformizado para “GDPR” no rascunho; confirmar na revisão humana.
- **Privacidade, inglês e francês, `segment.24`:** confirmar com quem revê o texto a ligação entre direitos relativos a decisões automatizadas e o exemplo do questionário. O original diz que o resultado apenas orienta contacto humano; a tradução não resolve se o enunciado legal é adequado.
- **Privacidade, inglês e francês, `segment.30`:** os rascunhos mantêm o comando `PARAR` do original. O handoff regista que esse opt-out ainda não está implementado no agente WhatsApp externo; esta pendência da fonte exige decisão separada antes do lançamento.
- **Cookies, ambos os idiomas, `segment.16`:** confirmar que os nomes traduzidos para as preferências correspondem ao texto efetivamente mostrado no rodapé de cada versão.

As verificações automáticas preservam marcadores, algarismos, endereços e a palavra `PARAR`, mas não garantem equivalência semântica. Devem ser revistos todos os parágrafos e o funcionamento descrito, além dos pontos acima. A versão de cookies analisada é a preparada para depois da remoção do Google Translate; a política publicada em português ainda não foi alterada.

## Política de privacidade regenerada (2026-12-06)

A política portuguesa ganhou a secção 10 «Como pedir para apagar os seus dados» (`#apagar-dados`, exigência da Meta) e a antiga 10 passou a 11, com data de 23 de novembro de 2026. Os rascunhos en/fr foram regenerados por inteiro (36 segmentos, 4 chamadas, +0,0071 USD por geração; os rascunhos anteriores estão em `.translation-work/legal/backup-2026-12-06/`). Continuam `reviewed:false`.

- O extrator (`extrair-politicas.cjs`) passou a descodificar `&quot;` (a fonte usa a entidade e o texto é renderizado como texto, o que mostraria `&quot;` ao visitante) e recusa outras entidades. Isto obrigou a uma segunda geração (+0,0071 USD); a primeira ficou em `backup-2026-12-06/*-v2-quot.json`.
- Ajuste manual em `segment.32` (en/fr): o assunto do email indicado passou a ser o do link `mailto:` da fonte, «Apagar os meus dados», com a tradução entre parênteses; o modelo tinha traduzido o assunto, o que não corresponderia ao link.
- «GDPR» (en) e «RGPD» (fr) mantiveram-se consistentes nos segmentos 13 e 29, e `PARAR` foi preservado. Os pontos de revisão acima sobre `segment.24` e `segment.30` mantêm-se; reler também o texto novo, que descreve um processo operacional (pedido por email, prazo de 30 dias, confirmação) que a Figueira Home tem de cumprir.
