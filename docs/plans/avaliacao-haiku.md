# Avaliação inicial de tradução — 2026-11-01

Modelo `claude-haiku-5-5`, Claude API standard. Foram traduzidos 20 excertos públicos para inglês britânico e francês de França, numa chamada por idioma. A amostra inclui quatro excertos de imóveis públicos, serviços, navegação, formulário, recrutamento, blog e política de privacidade. As descrições dos imóveis foram recolhidas das fichas públicas FH2450B e FH2397; restantes excertos vieram do repositório. Não foram enviados dados de leads.

Resultados completos: `amostra-haiku-resultados.json`; nova tentativa para seis excertos: `amostra-haiku-correcao.json`. O script `amostra-haiku.cjs` contém a instrução reforçada da nova tentativa; a primeira usou uma instrução genérica de fidelidade e preservação de números, unidades, nomes, siglas e tipologias.

| Teste | Entrada | Saída, incluindo raciocínio | Tempo |
| --- | ---: | ---: | ---: |
| 20 excertos, inglês | 1.136 | 1.854 | 8,048 s |
| 20 excertos, francês | 1.139 | 2.504 | 10,558 s |
| 6 excertos, correção inglês | 543 | 1.346 | 6,457 s |
| 6 excertos, correção francês | 546 | 1.485 | 6,292 s |

Total das quatro respostas recebidas: 3.364 tokens de entrada e 7.189 de saída. À tarifa standard publicada de $0,10 e $0,50 por milhão, custo calculado de **$0,0039309**, sem impostos. Uma tentativa adicional falhou com erro de ligação e sem resposta de usage; confirmar faturação na consola antes de afirmar o custo total definitivo. O teto autorizado foi $2. Os tempos são de lotes, não por excerto. O raciocínio consumiu parte dos tokens de saída; não o somar novamente.

## Revisão

- Na primeira passagem, inglês acrescentou “detached” a uma moradia que não era descrita como isolada, introduziu cartórios de registo e converteu uma resposta hipotética do quiz para passado. Francês acrescentou que o sótão era adaptado, alterou o topónimo para “La Figueira da Foz”, substituiu CPCV e acrescentou “strictement” à referência a cookies necessários.
- Na correção, esses exemplos foram em geral resolvidos, mas a resposta do quiz continuou errada nos dois idiomas: “Mantinha...” foi traduzido na terceira pessoa e no passado, quando é uma resposta hipotética em primeira pessoa. O excerto foi enviado sem a pergunta anterior; é necessário voltar a testar pergunta e respostas em conjunto e definir um contrato para contexto.
- A primeira resposta em inglês veio dentro de uma cerca Markdown apesar do pedido de JSON puro. A integração exigirá validação estrutural e rejeição ou tratamento seguro de respostas fora do contrato.
- A tradução de termos jurídicos e imobiliários requer glossário e revisão humana, particularmente CPCV, IMT, caderneta, angariação e área útil. A manutenção literal de siglas pode precisar de explicações próprias aprovadas. O exame desta pequena amostra não constitui revisão jurídica nem demonstra fiabilidade em todo o site.

## Novo teste com contexto e glossário

Os 20 excertos foram novamente traduzidos com indicação explícita da relação entre a pergunta 15 e a resposta 16 e com glossário provisório. Resultados completos em `amostra-haiku-contexto.json`. Os dois resultados são JSON válido, cada um com 20 IDs distintos. A resposta do quiz passou a estar na primeira pessoa e no condicional, e as adições factuais anteriormente identificadas não se repetiram nos excertos correspondentes. Os números do exemplo de investimento foram mantidos.

Inglês: 1.384 tokens de entrada, 3.113 de saída, 12,077 s. Francês: 1.387 de entrada, 3.671 de saída, 14,661 s. Custo calculado destas duas respostas: $0,0036691. O total das seis respostas recebidas é de 6.135 tokens de entrada e 13.973 de saída, ou **$0,0076** pelas tarifas standard, sem impostos; as tentativas que falharam sem resposta não têm usage confirmado e devem ser reconciliadas na consola.

Pontos a rever: o francês usa tratamento formal no quiz, enquanto o original usa tratamento informal; escolher tom consistente para a página. O modelo deixou “cartórios” e “solicitadores” em português em francês e introduziu uma explicação para “caderneta” em inglês: o glossário deve esclarecer a política para termos jurídicos. Valores franceses como “190.000 €” preservam os algarismos mas precisam de formatação localizada. A amostra inclui apenas uma opção do quiz e excertos curtos, pelo que não prova qualidade em descrições longas, preservação de estrutura ou cobertura do site inteiro.

**Decisão:** o contexto corrigiu o erro específico do quiz nesta amostra, mas não é prova suficiente para aprovar tradução automática de produção. Rever o glossário e o tom, testar opções completas e descrições longas, e rever texto legal antes da integração. Não houve implementação, alteração de base de dados ou publicação.

## Teste alargado: quiz completo e descrições

As dez perguntas e 40 opções foram extraídas de `src/lib/recruitment.ts` e enviadas em grupos de pergunta e opções, juntamente com duas descrições públicas FH2397 e FH2450B. O texto original FH2450B tem sete parágrafos e cerca de 400 palavras. A instrução de francês usou tratamento informal para o quiz e formal para as descrições, como hipótese de teste, ainda sem decisão editorial final. Resultados e fontes em `amostra-haiku-alargada-resultados.json`.

As duas respostas foram JSON válido e preservaram a ordem e os IDs das dez perguntas, 40 opções e dois imóveis. Os números e qualificações de estimativa examinados de FH2397 foram mantidos, assim como a tipologia T2+2 e os quatro quartos em FH2450B. No entanto, em francês a opção q9o2 passou de um desejo atual para um desejo passado (“j'aurais aimé”) e q8o2 perdeu a condição “quando existe”. Em ambas as línguas, a descrição longa ganhou uma separação após o título: oito parágrafos em vez de sete, apesar da instrução para preservar parágrafos. Estes controlos não provam que todos os factos ou subtilezas estejam corretos.

Uma nova chamada por idioma para q8 e q9, com instruções específicas, corrigiu os dois exemplos em francês: `amostra-haiku-quiz-correcao.json`. É uma retentativa dirigida aos erros observados, não um teste independente de qualidade geral. Em português, o anúncio FH2450B apresenta T2+T2 no título e T2+2 na descrição; a tradução não deve resolver silenciosamente essa inconsistência da fonte.

Consumo do teste alargado: inglês 3.595 entrada / 5.961 saída, 20,834 s; francês 3.596 / 8.742, 28,452 s. Correção dirigida: inglês 752 / 969, 5,181 s; francês 753 / 1.101, 4,468 s. As quatro respostas custam $0,0092561 calculados. Total acumulado das dez respostas recebidas: **14.831 tokens de entrada, 30.746 de saída, $0,0168561**, sem impostos e sem usage das tentativas com erro de ligação. Os limites de output do teste francês quase foram atingidos (8.742 de 9.000), reforçando a necessidade de detetar truncagem e limitar o tamanho dos lotes.

**Conclusão:** o teste mostra que contexto ajuda, mas ocorreram alterações de sentido mesmo no quiz agrupado; a retentativa dirigida não demonstra fiabilidade geral. Antes da tradução automática de imóveis em produção, definir e testar validação de estrutura, truncagem e factos com uma amostra independente mais variada; rever o glossário e a tradução de páginas fixas e legais. O plano mantém revisão e preview antes de publicar.

## Amostra independente e verificações

Foram testadas três descrições públicas ainda não usadas (FH2318A, FH2542 e FH2494), abrangendo investimento com estimativas, moradia para recuperar e imóvel para hotelaria. O modelo recebeu nove parágrafos com identificadores separados, para permitir reconstruir a estrutura sem depender da formatação gerada. Dados e respostas em `amostra-haiku-independente-resultados.json`.

O verificador `verificar-amostra-haiku.cjs` confirmou `end_turn`, JSON válido, nove IDs na ordem certa e texto não vazio em ambos os idiomas, sem divisão interna por parágrafos. Comparou também sequências numéricas normalizadas: francês sem alertas; inglês com três alertas porque o modelo escreveu alguns números e ordinais por extenso. A revisão manual confirmou as quantidades sinalizadas, o preço estimado de 470.000 €, o rendimento bruto potencial de aproximadamente 38%, as nove suítes e a caldeira de 1.000 litros. A comparação numérica é apenas uma triagem: não entende números por extenso, contexto, unidades ou sentido e pode produzir falsos positivos e negativos.

A revisão identificou limitações que passam nas verificações: no francês de FH2318A, “rentabilizar” ficou limitado a colocar em arrendamento; em inglês, “frações” ficou literalmente “fractions”, pouco claro para um comprador. A formulação francesa “terrain constructible” para terreno com viabilidade de construção merece revisão especializada, pois poderá transmitir maior certeza do que a fonte. A amostra é pequena e estas verificações não são garantia de fidelidade jurídica ou factual.

Inglês: 1.622 tokens de entrada, 1.170 de saída, 5,228 s; francês: 1.623 de entrada, 1.543 de saída, 6,353 s. Custo calculado das duas respostas $0,001681; acumulado das doze respostas recebidas **$0,0185371**, sem impostos. As tentativas anteriores que falharam por ligação continuam sem usage confirmado.

**Decisão:** preservação externa de parágrafos e verificações estruturais são promissoras, mas a tradução automática de imóveis ainda não passou no critério de fidelidade semântica do plano. Rever o glossário e a abordagem para termos ambíguos; corrigir e voltar a testar com conteúdo independente antes de aprovar automação. Não se alterou o site nem a base de dados.

### Repetição dirigida com glossário

A mesma amostra foi repetida com instruções específicas para frações, rentabilização e viabilidade de construção. `amostra-haiku-independente-glossario.json` regista os resultados. O caso francês de rentabilização deixou de ser limitado ao arrendamento e “fractions” passou a “property units”; a expressão francesa relativa à viabilidade continua a precisar de revisão especializada. Trata-se de correção dirigida sobre exemplos já conhecidos, não de validação independente do glossário.

O verificador encontrou IDs, JSON, valores numéricos e `end_turn` consistentes, mas sinalizou três parágrafos subdivididos em cada idioma: o modelo acrescentou quebras internas apesar dos IDs. É necessário rejeitar ou representar essas quebras de forma controlada; não considerar apenas os IDs como garantia da estrutura.

Inglês: 1.732 tokens de entrada, 2.342 de saída e 9,630 s. Francês: 1.733 de entrada, 2.457 de saída e 9,401 s. Custo calculado desta repetição $0,002746; acumulado das catorze respostas recebidas **$0,0212831**, sem impostos e sem usage das chamadas falhadas. A aprovação para automação continua pendente de nova amostra não vista com o glossário e revisão dos termos jurídicos.

### Nova amostra com o glossário

Três anúncios não usados anteriormente (FH2366, FH2546 e FH2464), sete parágrafos, foram traduzidos com o mesmo glossário: `amostra-haiku-nova-resultados.json`. Em ambas as línguas, o verificador encontrou JSON válido, todos os IDs e ordem corretos, `end_turn` e nenhuma quebra dupla dentro dos parágrafos. Houve um alerta numérico em cada idioma por quantidades e ordinais escritos por extenso; a revisão manual confirmou 7.300 m², limite total de 500 m², uma moradia isolada ou duas geminadas, os dois pisos em cave e a distância de 1 km. O projeto aprovado e a natureza hipotética da piscina no FH2464 também foram mantidos.

O francês tem o erro gramatical “de allier”, que deve ser “d’allier”; foram mantidas expressões portuguesas pouco naturais, como “serra”. O significado e implicações jurídicas de “viabilidade de construção” continuam a requerer revisão especializada. Esta nova amostra testa esse termo, mas não contém “frações” nem “rentabilizar”; logo, não valida independentemente essas entradas do glossário. O FH2546 apresenta T3 na ficha e T3+1 na descrição de origem; a tradução respeitou a descrição sem resolver a inconsistência.

Inglês: 1.675 tokens de entrada, 3.242 de saída e 12,589 s. Francês: 1.676 de entrada, 3.439 de saída e 13,357 s. Custo calculado das duas respostas: $0,0036756. Acumulado das dezasseis respostas recebidas: **$0,0249587**, sem impostos e sem usage de tentativas com falha de ligação. A amostra é demasiado pequena para demonstrar ausência de erros; a revisão humana do texto fixo e legal, e validação de qualidade da automação, continuam pendentes.

### Termos em textos não utilizados anteriormente

Foram testados cinco parágrafos adicionais: um artigo de venda com “fração” em contexto de condomínio, três parágrafos de um artigo sobre gestão de arrendamento com “rentabilizar”, e um excerto público de FH2450 que refere rentabilizar e arrendar. Fontes e traduções: `amostra-haiku-termos-resultados.json`. O verificador não encontrou erros estruturais, truncagem nem alertas numéricos.

Em inglês e francês, “fração” surgiu como “property unit” e “lot immobilier”, e a distinção entre gerar rendimento e o arrendamento explicitamente descrito no anúncio foi mantida. No artigo, “rentabilizar” foi vertido como gerar rendimento, escolha que pode não captar toda a nuance de tornar algo mais rentável; requer revisão editorial em contexto. A tradução do parágrafo sobre condomínio reproduz uma afirmação do artigo original, não constitui validação da legislação. A amostra testa uma ocorrência de “fração”, não prova que a mesma equivalência sirva todas as situações legais.

Inglês: 799 tokens de entrada e 1.200 de saída, 5,455 s; francês: 800 de entrada e 1.517 de saída, 6,187 s. Custo calculado das duas respostas $0,0015184; acumulado das dezoito respostas recebidas **$0,0264771**, sem impostos e sem usage das tentativas falhadas. A amostra inicial prevista foi realizada e alargada; os resultados apoiam avançar para planeamento de implementação e preview com validação e revisão, mantendo pendentes a aprovação de textos jurídicos e a avaliação da automação de imóveis. Publicação continua condicionada à aprovação explícita do preview.
