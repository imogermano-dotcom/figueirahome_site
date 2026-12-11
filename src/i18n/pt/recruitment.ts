import { recruitmentQuestions } from "@/lib/recruitment";

// /recrutamento. Textos com marcação no meio (destaques, <br />) estão partidos em arrays, pela ordem em que aparecem.
const recruitment = {
  metaTitle: "Recrutamento",
  metaDescription: "O imobiliário pode transformar a tua vida. Recrutamento na Figueira Home: método, acompanhamento e formação, mesmo sem experiência.",
  hero: {
    badge: "Recrutamento · Sem experiência necessária · Figueira da Foz",
    title: ["O imobiliário pode ", "mudar", " a tua vida."],
    intro: "Se tens ambição, vontade de crescer e estás cansado de continuar no mesmo ponto, esta pode ser a oportunidade certa para começares — mesmo sem experiência.",
    quizCta: "Quero perceber se tenho perfil",
    talkCta: "Falar convosco",
    timing: "Leva menos de 1 minuto. Sem compromisso.",
    limited: "Vagas limitadas",
    deals: "negócios fechados",
    commissions: "em comissões faturadas",
    imageAlt: "Equipa FigueiraHome em sessão de formação sobre o mercado imobiliário",
    caption: "Começa com método, não sozinho."
  },
  fit: {
    title: "Esta oportunidade pode ser para ti se...",
    intro: "Nem toda a gente que entra no imobiliário vem do imobiliário. Muitas vezes, as pessoas certas chegam de outras áreas, num momento em que já perceberam que querem mais da sua vida profissional.",
    items: [
      ["Estás insatisfeito com o teu trabalho atual", "Trabalhas muito, mas sentes pouco reconhecimento, pouca margem de crescimento ou pouca perspetiva de evolução."],
      ["Queres mudar de carreira", "Sentes que estás pronto para começar uma nova fase, mas ainda não encontraste o contexto certo para dar esse passo."],
      ["Queres ganhar mais", "Procuras uma atividade onde o teu desempenho possa ter mais impacto no teu rendimento e no teu futuro."],
      ["Valorizas autonomia", "Queres uma carreira com mais liberdade, mais responsabilidade e maior controlo sobre o teu dia."],
      ["Não tens experiência, mas tens ambição", "Sabes que ainda tens muito para aprender, mas tens vontade, energia e compromisso para construir algo novo."]
    ]
  },
  direction: {
    lead: "Se te revês neste momento de vida, esta página foi feita para ti.",
    title: ["A maioria das pessoas não fica parada por falta de capacidade.", "Fica parada por falta de direção."],
    body: "No imobiliário, isso nota-se ainda mais. Há quem entre e fique perdido. E há quem entra com método, acompanhamento e um plano claro para evoluir.",
    highlight: "A diferença não está apenas na experiência. Está no contexto onde começas.",
    cta: "Quero começar com direção"
  },
  differentiation: {
    eyebrow: "Diferenciação",
    title: "Aqui não entras para ficar perdido. Entras para ser acompanhado.",
    intro: "Há estruturas onde entras e és apenas mais um. A nossa proposta é diferente: queremos construir uma equipa forte, moderna e preparada para crescer — e isso começa por dar atenção real às pessoas certas.",
    items: [
      ["Acompanhamento próximo", "Contacto direto, orientação e apoio real no início."],
      ["Liderança experiente", "Aprendes com quem conhece o setor e sabe formar consultores."],
      ["Formação contínua", "Apoio interno e acesso a conteúdos de formação complementar."],
      ["Tecnologia e IA", "Ferramentas modernas para aumentar produtividade e eficácia."],
      ["Espaço para crescer", "Procuramos pessoas com atitude para construir resultados com consistência."]
    ]
  },
  quiz: {
    eyebrow: "Questionário de perfil",
    title: "Tens perfil para construir uma carreira no imobiliário?",
    intro: "Responde a 10 perguntas rápidas e descobre o teu nível de alinhamento com esta oportunidade.",
    timing: "Leva menos de 2 minutos",
    question: "Pergunta",
    of: "de",
    previous: "Anterior",
    result: "O teu resultado",
    points: "/ 30 pontos",
    tiers: [
      { title: "Tens um perfil muito alinhado com esta oportunidade", body: "Pelas tuas respostas, demonstras várias características que costumam estar presentes em pessoas com forte potencial para construir uma carreira no imobiliário: ambição, vontade de aprender, orientação para resultados e crença no próprio crescimento.", cta: "Quero falar convosco" },
      { title: "Tens bom potencial para esta área", body: "As tuas respostas mostram que tens uma base interessante para considerar esta oportunidade. Com a orientação certa, faz sentido aprofundar e perceber se este é o contexto certo para ti.", cta: "Quero perceber melhor a oportunidade" },
      { title: "Podes ter potencial, mas este passo merece reflexão", body: "Tens alguns traços positivos, mas também existem dúvidas ou fatores que importa esclarecer melhor. Uma conversa pode ajudar-te a perceber se esta carreira faz realmente sentido para ti nesta fase.", cta: "Quero esclarecer as minhas dúvidas" },
      { title: "Neste momento, o teu perfil parece menos alinhado", body: "Pelas tuas respostas, talvez ainda não estejas à procura do tipo de autonomia, exigência ou compromisso que esta carreira normalmente exige. Ainda assim, se tens curiosidade genuína, uma conversa pode ajudar-te a perceber melhor a realidade da função.", cta: "Quero saber mais antes de decidir" }
    ],
    reportSent: "Relatório enviado. Verifica o teu email.",
    reportSpam: "Não encontras o email? Verifica a pasta de spam ou lixo.",
    reportTitle: "Recebe o teu relatório de perfil por email",
    reportIntro: "Enviamos um relatório personalizado com a análise das tuas respostas e os próximos passos recomendados.",
    // Só en/fr: o relatório e o email gerados por IA saem em português.
    reportLanguage: "",
    name: "Nome",
    namePlaceholder: "O teu nome",
    email: "Email *",
    emailPlaceholder: "o.teu@email.com",
    reportConsent: ["Autorizo o tratamento dos meus dados para receber este relatório e comunicações relacionadas, de acordo com a ", "Política de Privacidade", ". *"],
    reportError: "Não foi possível enviar o relatório. Tenta novamente.",
    sending: "A enviar...",
    sendReport: "Receber o meu relatório",
    restart: "Refazer questionário",
    questions: recruitmentQuestions.map((q) => ({ text: q.text as string, measures: q.measures as string, options: q.options.map((o) => o.label) as string[] }))
  },
  academy: {
    eyebrow: "Academia FigueiraHome",
    title: "Não vais começar sozinho. Vais começar com formação de alto nível.",
    intro: "Para além do acompanhamento direto, vais ter acesso a uma academia com conteúdos práticos, atuais e orientados para resultados no imobiliário.",
    bullets: ["Formação prática aplicada ao dia a dia do consultor", "Conteúdos sobre angariação, negociação, CRM e IA", "Acesso a conhecimento atualizado do mercado", "Complemento direto ao acompanhamento interno"],
    cardTitle: "Academia FigueiraHome",
    cardSubtitle: "O teu percurso",
    cardStatus: "EM CURSO",
    cardStats: ["Módulos", "Incluído", "Certificado"],
    cardModules: [
      ["Prospeção e Canais de Aquisição", "Módulo 03 · todos os canais"],
      ["Angariação", "Módulo 06 · argumento de valor"],
      ["Negociação e Fecho", "Módulo 09 · do proposta à escritura"],
      ["Ferramentas, CRM e IA", "Módulo 01 · Novo conteúdo"]
    ],
    cardUpdated: "Atualizado mensalmente",
    cardNew: "Novos conteúdos"
  },
  plan: {
    badge: "Plano de formação FigueiraHome",
    title: ["11 módulos que te levam do ", "zero ao primeiro negócio."],
    intro: "Um percurso estruturado, do onboarding à fidelização, desenvolvido internamente para consultores FigueiraHome. Formação prática, orientada para resultados reais.",
    modules: ["Fundamentos FigueiraHome", "Ferramentas e Tecnologia", "Geração de Atenção", "Prospeção e Canais de Aquisição", "Qualificação do Vendedor", "Reunião em Casa do Proprietário", "Angariação", "Promoção do Imóvel", "Gestão de Compradores", "Negociação e Fecho", "Pós-venda e Fidelização"]
  },
  partner: {
    badge: "Complemento de formação",
    title: ["Para além do acompanhamento, tens acesso incluído a uma ", "academia de formação", " que complementa a tua integração."],
    intro: "Trabalhamos em parceria com a Academia Novo Imobiliário, um programa de formação online estruturado que serve como base de conhecimento para quem se integra connosco. É um complemento à tua evolução — pensado para acelerar a aprendizagem desde o início.",
    bullets: ["Formação online com aulas estruturadas e disponíveis sempre que precisares", "Aprendes ao teu ritmo, a partir de qualquer lugar", "Conteúdos práticos aplicáveis ao dia a dia do consultor", "Complemento direto ao acompanhamento na FigueiraHome", "Acesso a uma base estruturada que acelera a tua aprendizagem"],
    included: "Acesso incluído na tua integração",
    formula: ["O que acelera resultados não é só ter formação. ", "É ter formação + acompanhamento para aplicar."],
    steps: [["FigueiraHome", "Acompanhamento prático diário"], ["Academia Novo Imobiliário", "Formação estruturada online"], ["Resultado", "Evolução mais rápida e consistente"]],
    note: ["A maioria entra no imobiliário sem uma base de formação estruturada. ", "Aqui, essa base faz parte do teu ponto de partida."],
    topicsEyebrow: "Academia Novo Imobiliário",
    topicsTitle: "Conteúdos que te preparam para o mercado real.",
    topicsIntro: "A Academia Novo Imobiliário complementa o teu percurso com formação prática, atualizada e orientada para os desafios reais do dia a dia.",
    topics: ["Leads mortas: oportunidades mal trabalhadas", "Consultores desorganizados, negócios perdidos", "CPCV: método que transforma ética em resultados", "Legal no imobiliário: ética e enquadramento", "Integridade e comissão", "PNL na angariação", "Inteligência artificial no imobiliário", "Nova era do CRM", "Sustentabilidade no negócio", "Gestão de risco e resultados", "LinkedIn com IA para gerar clientes", "Comunicação profissional no imobiliário"]
  },
  trainers: {
    eyebrow: "Formadores",
    title: "Aprende com quem já está no terreno",
    intro: "Formação com profissionais que trabalham diariamente no mercado.",
    hint: "Clica em qualquer formador para saber mais",
    close: "Fechar",
    // Pela ordem de TRAINERS (trainers.tsx): [tema, biografia].
    items: [
      ["Legal e enquadramento no imobiliário", "Rafael Parreira (Forbes 30 Under 30) é Managing Partner da P&A Legal e mentor de negócios com formação em Solicitadoria. Cláudio Alfaiate é Partner na P&A Legal e CEO da Legal Factor. Juntos ensinam o enquadramento legal essencial no imobiliário: CPCV, contratos e proteção jurídica nas transações."],
      ["CPCV e resultados", "Especialista em Comunicação e Marketing Imobiliário, fundador do Novo Imobiliário® e da Comunidade Mais Imobiliário®. Criador da Mentoria CPCV®, ajuda consultores a fechar mais negócios com segurança e resultados mensuráveis."],
      ["PNL na angariação", "Com cerca de 30 anos de experiência no setor imobiliário e mais de 20 anos como formador especializado. Coach com certificação internacional, Master Practitioner em PNL e Avaliador Imobiliário CMVM. Coordenador de um MBA em Estratégia e Mediação Imobiliária."],
      ["LinkedIn e geração de clientes", "Mais de 15 anos como trainer, consultor e mentor em estratégia LinkedIn B2B. Mais de 1.500 keynotes e 4.500 horas de formação em IA & ChatGPT. Especialista em social selling, personal branding e geração de leads qualificados para o mercado imobiliário."],
      ["Inteligência artificial", "CEO da NILG.AI, empresa especializada em Inteligência Artificial para negócios. Apaixonado por encontrar formas inovadoras de aplicar ciência de dados e IA em diferentes setores — incluindo o imobiliário."],
      ["Leads e oportunidades", "Especialista em recuperação de vendas e gestão de leads. Criou um sistema híbrido que combina contacto humano com automação via IA para converter oportunidades perdidas em faturação real — baseado em resultados, sem custo fixo."],
      ["Organização e produtividade", "Life Coach com mais de 20 anos no mercado imobiliário e mais de 20 mil horas de consultoria. Certificação Internacional em Coaching pelo ICL. Ajuda consultores a estruturar o negócio, melhorar a produtividade e alcançar resultados consistentes."],
      ["Integridade e comissão", "Mentora de consultores imobiliários e criadora do Modelo Sem Limites — um sistema de crescimento baseado em estratégia, sistemas e decisão. Criadora do Summit Imobiliário Portugal e host do podcast Conversas Imobiliárias."]
    ]
  },
  method: {
    eyebrow: "A diferença está no método",
    quote: ["A maioria entra no imobiliário sem método.", "Aqui entras com ", "formação + acompanhamento", "."]
  },
  benefits: {
    eyebrow: "Benefícios",
    title: "O que vais encontrar connosco",
    items: [
      ["Começar sem te sentires perdido", "Tens orientação prática para perceberes o caminho desde o início."],
      ["Ganhar confiança mais rápido", "Com acompanhamento, evitas muitos erros comuns de quem começa sozinho."],
      ["Aprender com método", "Não dependes apenas de tentativa e erro."],
      ["Usar ferramentas atuais", "Trabalhamos com tecnologia, CRM, automação e inteligência artificial."],
      ["Ter uma cultura de crescimento", "Ambição, responsabilidade e melhoria contínua fazem parte da forma como trabalhamos."],
      ["Construir uma carreira com potencial", "O teu esforço pode ter impacto direto no teu rendimento e evolução."]
    ],
    closing: ["Não prometemos facilidades.", "Prometemos uma oportunidade séria para quem quer aprender, executar e crescer."]
  },
  chart: {
    eyebrow: "Potencial",
    title: "O salário mínimo cresce de forma previsível. O teu potencial pode crescer muito mais.",
    intro: "Nos primeiros meses, a simulação começa a zero. Depois, com método, consistência e acompanhamento, o crescimento pode acelerar.",
    totalWage: "Salário mínimo · 5 anos",
    totalSim: "Simulação imobiliária · 5 anos",
    wage: "Salário mínimo",
    sim: "Simulação imobiliária",
    ariaLabel: "Gráfico interativo comparando salário mínimo e simulação imobiliária ao longo de 5 anos",
    year: "Ano",
    crosses: "↑ ultrapassa",
    difference: "Diferença",
    months: ["Jan", "Fev", "Mar", "Abr", "Mai", "Jun", "Jul", "Ago", "Set", "Out", "Nov", "Dez"],
    note: "Simulação ilustrativa. Resultados dependem do desempenho individual, consistência, mercado e acompanhamento. O salário mínimo foi projetado com crescimento hipotético de 50€/ano.",
    cta: "Quero perceber o meu potencial"
  },
  howWeWork: {
    eyebrow: "Como trabalhamos",
    title: "Não é sorte. É método, acompanhamento e ferramentas certas.",
    items: [
      ["Método comercial", "Prospeção, acompanhamento, argumentação, propostas e negociação com processo claro."],
      ["Formação aplicada", "Aprendizagem ligada ao trabalho real do consultor, não apenas teoria."],
      ["Tecnologia e IA", "CRM, automações, análise de dados, conteúdos e follow-up."],
      ["Mentoria próxima", "Apoio para perceber o que fazer, quando fazer e como corrigir mais depressa."],
      ["Marca pessoal", "Ajuda para comunicar melhor, aparecer melhor e construir autoridade local."],
      ["Cultura de execução", "Ambição sem execução não chega. Valorizamos ação, responsabilidade e consistência."]
    ]
  },
  caseStudy: {
    eyebrow: "Prova real",
    title: "Resultados começam quando há método, acompanhamento e compromisso.",
    badge: "Caso real · 2025",
    body: "Uma consultora entrou sem experiência no mercado local, sem rede de contactos consolidada e sem conhecimento prévio do setor. Com acompanhamento, método e consistência, conseguiu evoluir e fechar resultados relevantes num curto espaço de tempo.",
    deals: "transações fechadas em 2025",
    turnover: "faturação gerada"
  },
  simulator: {
    eyebrow: "Testemunho + simulador",
    title: "Vê o que é possível — e simula o teu próprio rendimento.",
    intro: "Ouve quem já está no terreno e usa a calculadora baseada em dados reais da FigueiraHome para perceberes o esforço que precisas para chegar ao teu objetivo.",
    quote: "“Comecei sem experiência. Hoje tenho método, ferramentas e uma equipa que me empurra para crescer.”",
    quoteAuthor: "— Consultor(a) FigueiraHome",
    desired: "Rendimento líquido desejado",
    perYear: "/ano",
    perMonth: "/mês",
    sliderLabel: "Rendimento líquido desejado por ano",
    listings: "Angariação — vendedores",
    coldCalls: "Cold calls / dia",
    cmi: "CMI (angariações) / mês",
    sales: "Venda — compradores",
    leads: "Leads / mês",
    viewings: "Visitas / mês",
    offers: "Propostas / mês",
    deals: "Negócios / ano",
    net: "Rendimento líq. / ano",
    paceTitle: "Atenção ao ritmo:",
    perWeek: "h/semana",
    pace: ["Ritmo sustentável a longo prazo.", "Ritmo exigente, mas ainda gerível com boa organização.", "Este objetivo exige dedicação intensa. É exequível, mas requer foco total e boa gestão do tempo."],
    teamTitle: "Considera constituir uma equipa.",
    teamBody: " Dividir o trabalho de prospeção e acompanhamento entre consultores é a forma mais eficaz de escalar o rendimento sem sacrificar a qualidade de vida.",
    projection: "Projeção 3 anos · mesmo esforço",
    year: "Ano",
    netShort: "Líquido",
    disclaimer: "Valores estimados com base em rácios internos FigueiraHome · 2025. Não constituem garantia de resultados.",
    cta: "Quero esta oportunidade"
  },
  commission: {
    eyebrow: "Plano de comissionamento",
    title: "Quanto mais produzes, mais recebes.",
    intro: "O teu patamar sobe com a tua faturação anual. Quanto mais negócios fechas, maior a percentagem que recebes de cada transação.",
    headers: ["Patamar", "Faturação bruta / ano", "Fee mensal", "Fee por CMI"],
    tiers: [
      ["40%", "até € 50 000", "—", "—"],
      ["50%", "€ 50 001 – € 70 000", "—", "—"],
      ["60%", "€ 70 001 – € 80 000", "€100/mês", "€100/CMI"],
      ["70%", "€ 80 001 – € 100 000", "€200/mês", "€200/CMI"],
      ["80%", "acima de € 100 000", "€300/mês", "€300/CMI"]
    ],
    note: "Reset anual — a faturação conta desde a data de aniversário do teu contrato. Em cada aniversário o contador reinicia: no 1.º ano começas nos 40%; a partir do 2.º ano começas diretamente nos 50%. Os valores dos fees podem ser revistos em função de alterações nos preços praticados pelos portais imobiliários ou outros prestadores de serviços incluídos."
  },
  founder: {
    role: "Fundador da FigueiraHome · ~20 anos no imobiliário",
    eyebrow: "Mensagem do fundador",
    title: "Já estive exatamente onde tu estás hoje. E sei como te levar onde queres chegar.",
    // p = parágrafo, h = subtítulo, q = citação, end = frase final.
    body: [
      ["p", "Em 2005, tinha aquilo que muitos considerariam um “bom emprego”. Trabalhava numa empresa pública em Lisboa, tinha estabilidade e uma posição confortável. Mas havia algo que me consumia por dentro: o teto."],
      ["p", "Por mais que me esforçasse, por mais horas que dedicasse ou por melhor que fosse o meu trabalho, o meu rendimento estava bloqueado. Eu tinha um preço/hora estabelecido e não havia forma de o ultrapassar. Sentir que o meu esforço não tinha impacto direto na minha vida financeira era algo que me frustrava profundamente."],
      ["p", "Foi numa conversa com uma amiga que o mercado imobiliário surgiu no meu radar. Percebi rapidamente: se tivesse as ferramentas certas e o apoio adequado, o meu crescimento dependeria apenas de mim. Não hesitei. Despedi-me, deixei o “seguro” para trás e abri a minha primeira agência imobiliária, sem qualquer experiência prévia no setor."],
      ["h", "O poder do método e do acompanhamento"],
      ["p", "No início, liguei-me a uma marca forte que me deu um apoio incansável. O meu “segredo”? Apenas pus em prática, à risca, aquilo que me ensinaram. O resultado foi explosivo: em apenas dois anos, cheguei ao Top 10 Nacional. Fui a prova viva de que, com direção, a falta de experiência não é um obstáculo."],
      ["p", "Mas a vida de empresário não é feita só de vitórias. A crise de 2008 atingiu o mercado com violência. Foi um período duríssimo, mas que me obrigou a reinventar. Nessa altura, adquiri a agência na Figueira da Foz. Mesmo no meio da tempestade, continuámos a fechar negócios e a fazer crescer a equipa."],
      ["p", "Mais tarde, um revés financeiro inesperado voltou a testar a minha resiliência. Foram momentos de grande pressão, em que tive de reconstruir muito do que tinha criado. Mas se há algo de que me orgulho é que nunca baixei os braços e nunca deixei de apoiar quem trabalhava comigo."],
      ["h", "A minha visão para o consultor de hoje"],
      ["p", "Se no passado uma grande marca me ajudou a alcançar o sucesso, hoje defendo algo diferente: cada consultor deve ser conhecido pelo seu próprio nome. Esse é que é a sua verdadeira marca."],
      ["p", "A pegada que construíres com clientes satisfeitos deve ficar associada a ti — ao teu nome, aos teus valores, ao teu empenho e à tua credibilidade. Não à marca para a qual trabalhas. Porque as marcas mudam, as agências mudam, mas a confiança que os clientes depositam em ti é tua para sempre."],
      ["p", "O meu papel não é dar-te uma agência luxuosa ou uma localização premium. O cliente não vai à tua agência ver casas num computador — isso já foi. Hoje tens redes sociais, portais imobiliários e ferramentas digitais que chegam ao cliente onde ele está."],
      ["p", "O meu papel é criar as condições, as ferramentas, os recursos e o acompanhamento diário para que te possas focar no teu caminho e encurtares o tempo que te leva ao sucesso. Para que não te preocupes com a preparação de um processo para escritura, com o marketing do imóvel, com as campanhas nas redes sociais, nem com o desenvolvimento de ferramentas de inteligência artificial que te apoiem no dia a dia."],
      ["q", "“Eu sou como uma rede que te ampara e não te deixa cair.”"],
      ["h", "A minha missão hoje: o teu sucesso"],
      ["p", "Ao longo destes quase 20 anos, vi dezenas de consultores passarem por mim. Muitos deles continuam no mercado hoje, com carreiras sólidas e de sucesso. Posso dizer com orgulho que não há ninguém que tenha trabalhado lado a lado comigo, que se tenha deixado ajudar, e que não tenha alcançado bons resultados."],
      ["p", "Hoje, a minha dedicação não está apenas em fechar as minhas vendas. Está em fechar as tuas."],
      ["p", "Sou obcecado pelo sucesso de quem trabalha comigo. Faço questão de estar presente no terreno: acompanho-te nas tuas primeiras prospeções, vou contigo às primeiras angariações e estou ao teu lado nas negociações e fechos de venda. Faço isto porque sei o que é começar do zero. Sei o que é o medo de falhar. E sei exatamente o que é preciso fazer para transformar esse medo numa carreira altamente rentável."],
      ["p", "Se tens vontade de aprender e recusas-te a baixar os braços, eu dou-te o método, a experiência e o acompanhamento."],
      ["end", "O teu teto acaba aqui."]
    ],
    cta: "Vamos começar? Candidatar-me agora"
  },
  process: {
    eyebrow: "Processo",
    title: "Como funciona o processo",
    steps: [
      ["Preenches o formulário", "Partilhas os teus dados e o motivo pelo qual estás a considerar uma mudança."],
      ["Falamos contigo", "Fazemos uma conversa inicial para perceber o teu perfil, motivação e objetivos."],
      ["Apresentamos a oportunidade", "Explicamos como trabalhamos, o que valorizamos e como apoiamos quem está a começar."],
      ["Decidimos o próximo passo", "Se houver alinhamento, avançamos para uma fase seguinte com mais detalhe."]
    ],
    note: "Sem pressão. Sem promessas vazias. Apenas uma conversa séria para perceber se faz sentido."
  },
  doubts: {
    eyebrow: "Dúvidas comuns",
    title: "Talvez estejas a pensar...",
    items: [
      ["“Mas eu não tenho experiência.”", "Não. Valorizamos mais perfil, atitude, vontade de aprender e capacidade de evoluir."],
      ["“E se eu não conseguir?”", "Ninguém entra sozinho nem sem preparação — tens formação estruturada, acompanhamento próximo e um método testado. O risco de tentares com essa base é muito menor do que tentares sozinho."],
      ["“Vou estar sozinho no início?”", "Não. Um dos pontos fortes da proposta é a proximidade no acompanhamento."],
      ["“E se isto não for para mim?”", "É exatamente para perceberes isso que existe uma conversa inicial, sem compromisso. Não tens de decidir uma carreira — só de dar o primeiro passo."],
      ["“Tenho de decidir já?”", "Não. O primeiro passo é só uma conversa. A decisão de avançar é sempre tua, com toda a informação que precisares."]
    ]
  },
  form: {
    eyebrow: "Vamos conversar",
    title: "Se procuras uma nova carreira e sentes que tens o perfil certo, vamos conversar.",
    intro: "Se estás cansado de continuar no mesmo ponto, se queres mais autonomia, mais crescimento e uma oportunidade séria para começar no imobiliário, este pode ser o momento certo para dares o primeiro passo.",
    perks: ["Conversa inicial sem compromisso", "Resposta personalizada em 48h úteis", "Acompanhamento real desde o primeiro dia"],
    successEyebrow: "Candidatura recebida",
    successTitle: "Obrigado por dares este passo.",
    successBody: "A nossa equipa vai analisar a candidatura e entrar em contacto através do canal que indicaste.",
    home: "Voltar ao início",
    name: "Nome *",
    phone: "Telefone *",
    email: "Email *",
    location: "Localidade *",
    situation: "Situação profissional atual",
    situationPlaceholder: "Ex.: empregado por conta de outrem",
    motivation: "Porque estás a considerar mudar de carreira?",
    time: "Melhor horário para falar",
    // O valor enviado à API fica sempre em português (TIME_OPTIONS); isto são só os rótulos.
    timeOptions: ["Manhã (9h-13h)", "Tarde (14h-18h)", "Fim de dia (após 18h)", "Qualquer horário"],
    whatsapp: "Autorizo o contacto por WhatsApp para agendamento da conversa inicial.",
    consent: ["Autorizo o tratamento dos meus dados pessoais para fins de recrutamento, de acordo com a ", "Política de Privacidade", ". *"],
    error: "Não foi possível enviar a candidatura. Confirme os dados e tente novamente.",
    sending: "A enviar...",
    submit: "Quero ser contactado",
    disclaimer: "Ao submeteres este formulário, estás apenas a demonstrar interesse em perceber melhor a oportunidade. Entraremos em contacto contigo para uma conversa inicial."
  },
  faq: {
    eyebrow: "FAQ",
    title: "Perguntas frequentes",
    items: [
      ["Preciso de experiência no imobiliário?", "Não. Valorizamos mais perfil, atitude, vontade de aprender e capacidade de evoluir."],
      ["Vou ter formação?", "Sim. A integração assenta em acompanhamento, orientação prática e formação complementar."],
      ["Esta oportunidade é para toda a gente?", "Não. É uma atividade exigente e com responsabilidade. Faz mais sentido para pessoas ambiciosas, consistentes e com gosto por trabalhar com pessoas."],
      ["Vou estar sozinho no início?", "Não. Um dos pontos fortes da proposta é a proximidade no acompanhamento."],
      ["O que valorizam num candidato?", "Ambição, compromisso, capacidade de aprender, responsabilidade, comunicação e vontade real de construir uma nova carreira."],
      ["Quero mudar de área, mas ainda tenho dúvidas. Faz sentido falar convosco?", "Sim. Muitas vezes, o primeiro passo certo é apenas uma conversa clara e sem compromisso."]
    ]
  },
  diagram: {
    title: ["O que faz a diferença não é só a formação.", "É ter alguém ao teu lado para aplicar o que aprendes."],
    training: ["Formação", "dá conhecimento"],
    support: ["Acompanhamento", "transforma em resultados"]
  },
  final: {
    title: "Talvez não precises de outro emprego. Talvez precises de uma nova direção.",
    body: "Se tens ambição, vontade de aprender e sentes que está na altura de construir uma nova fase profissional, começa por uma conversa.",
    note: "Vagas limitadas para garantir acompanhamento próximo."
  }
};

export type RecruitmentDict = typeof recruitment;
export default recruitment;
