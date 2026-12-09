# Triagem do artigo de teste

Artigo: `comprar-ou-arrendar-casa-saiba-qual-a-melhor-opcao-para-si`, rascunhos em inglês e francês. Não foram aprovados para publicação.

- A descrição original do índice termina a meio de uma frase; ambas as traduções preservam esse problema. Criar uma descrição completa revista em cada idioma antes de indexar.
- A fonte divide frases entre listas e parágrafos, por exemplo `block.7.item.1`/`block.8.text` e `block.13.item.1`/`block.14.text`. As traduções mantêm essa estrutura e podem surgir visualmente fragmentadas. Corrigir a fonte e voltar a gerar ou rever os segmentos afetados, preservando o alinhamento.
- O original apresenta afirmações sobre financiamento até 90%, impostos e responsabilidades de senhorio; os rascunhos não verificam se continuam corretas. Pedir revisão editorial e factual antes de publicar. Não alterar silenciosamente uma afirmação da fonte durante a tradução.
- Em francês, o título usa tanto `logement` como `maison` em secções diferentes para o mesmo conceito de casa. Rever a consistência e a abrangência sem excluir apartamentos.

As verificações estruturais passam, mas não demonstram fidelidade, legibilidade ou atualidade do conteúdo. Não ativar indexação com base nestas verificações.

## Fila de revisão da fonte

`node docs/plans/revisao-fonte-blog.cjs --write` cria uma fila local em `.translation-work/blog/review-queue.json`, com descrição, primeira frase e parágrafo originais, e ambos os lados de possíveis frases divididas. Inclui um hash da fonte para detetar alterações durante a revisão; não modifica os artigos, o índice ou traduções.

Em 2026-11-11, a análise dos 68 artigos assinalou 64 descrições possivelmente truncadas e nove possíveis continuações entre lista e parágrafo. Em 62 descrições encontrou uma relação literal com a primeira frase do artigo; as restantes duas também requerem revisão e não são necessariamente erros da fonte. Índice e artigos tinham descrições coincidentes. Estes sinais são heurísticos: as frases não são automaticamente descrições adequadas, nem foram verificadas quanto à atualidade ou ao sentido. Rever cada caso e preservar estrutura e contexto antes de gerar em escala.
