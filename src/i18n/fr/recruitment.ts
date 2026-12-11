import type { RecruitmentDict } from "@/i18n/pt/recruitment";

// Rascunho fr (protótipo + complementos), tutoiement como no original: rever com o cliente, sobretudo números, comissões e condições.
const recruitment: RecruitmentDict = {
  metaTitle: "Recrutement",
  metaDescription: "L'immobilier peut changer ta vie. Recrutement chez Figueira Home : méthode, accompagnement et formation, même sans expérience.",
  hero: {
    badge: "Recrutement · Sans expérience requise · Figueira da Foz",
    title: ["L'immobilier peut ", "changer", " ta vie."],
    intro: "Si tu as de l'ambition, l'envie de progresser et que tu es las de stagner au même point, cela peut être la bonne occasion pour commencer, même sans expérience.",
    quizCta: "Découvrir si j'ai le profil",
    talkCta: "Nous parler",
    timing: "Cela prend moins d'une minute. Sans engagement.",
    limited: "Places limitées",
    deals: "transactions conclues",
    commissions: "de commissions facturées",
    imageAlt: "Équipe FigueiraHome en séance de formation sur le marché immobilier",
    caption: "Commence avec une méthode, pas seul."
  },
  fit: {
    title: "Cette opportunité peut être pour toi si...",
    intro: "Tous ceux qui entrent dans l'immobilier ne viennent pas de l'immobilier. Souvent, les bonnes personnes arrivent d'autres domaines, à un moment où elles ont déjà compris qu'elles veulent davantage de leur vie professionnelle.",
    items: [
      ["Tu es insatisfait de ton travail actuel", "Tu travailles beaucoup, mais tu ressens peu de reconnaissance, peu de marge de progression ou peu de perspectives d'évolution."],
      ["Tu veux changer de carrière", "Tu sens que tu es prêt à entamer une nouvelle étape, mais tu n'as pas encore trouvé le contexte adéquat pour franchir ce pas."],
      ["Tu veux gagner davantage", "Tu recherches une activité dans laquelle tes performances peuvent avoir davantage d'impact sur tes revenus et sur ton avenir."],
      ["Tu accordes de la valeur à l'autonomie", "Tu veux une carrière offrant plus de liberté, davantage de responsabilités et un plus grand contrôle sur ta journée."],
      ["Tu n'as pas d'expérience, mais tu as de l'ambition", "Tu sais que tu as encore beaucoup à apprendre, mais tu as l'envie, l'énergie et l'engagement nécessaires pour construire quelque chose de nouveau."]
    ]
  },
  direction: {
    lead: "Si tu te reconnais dans ce moment de vie, cette page a été conçue pour toi.",
    title: ["La plupart des gens ne restent pas bloqués par manque de capacités.", "Ils restent bloqués par manque de direction."],
    body: "Dans l'immobilier, cela se remarque encore davantage. Certains entrent et se retrouvent perdus. D'autres entrent avec méthode, accompagnement et un plan clair pour progresser.",
    highlight: "La différence ne tient pas seulement à l'expérience. Elle tient au contexte dans lequel tu commences.",
    cta: "Je veux commencer avec une direction"
  },
  differentiation: {
    eyebrow: "Notre différence",
    title: "Ici, tu n'entres pas pour te retrouver perdu. Tu entres pour être accompagné.",
    intro: "Il existe des structures où l'on entre et où l'on n'est qu'un parmi d'autres. Notre proposition est différente : nous voulons construire une équipe solide, moderne et prête à grandir, et cela commence par accorder une attention réelle aux bonnes personnes.",
    items: [
      ["Accompagnement de proximité", "Contact direct, orientation et soutien réel dès le début."],
      ["Leadership expérimenté", "Tu apprends auprès de personnes qui connaissent le secteur et savent former des consultants."],
      ["Formation continue", "Soutien interne et accès à des contenus de formation complémentaires."],
      ["Technologie et IA", "Outils modernes pour accroître la productivité et l'efficacité."],
      ["Espace pour grandir", "Nous recherchons des personnes motivées, capables de construire des résultats avec constance."]
    ]
  },
  quiz: {
    eyebrow: "Questionnaire de profil",
    title: "As-tu le profil pour construire une carrière dans l'immobilier ?",
    intro: "Réponds à 10 questions rapides et découvre ton niveau d'adéquation avec cette opportunité.",
    timing: "Moins de 2 minutes",
    question: "Question",
    of: "sur",
    previous: "Précédent",
    result: "Ton résultat",
    points: "/ 30 points",
    tiers: [
      { title: "Ton profil correspond très bien à cette opportunité", body: "Tes réponses montrent plusieurs caractéristiques que l'on retrouve souvent chez les personnes au fort potentiel pour construire une carrière dans l'immobilier : ambition, envie d'apprendre, orientation résultats et confiance dans sa propre progression.", cta: "Je veux vous parler" },
      { title: "Tu as un bon potentiel pour ce domaine", body: "Tes réponses montrent que tu as une base intéressante pour envisager cette opportunité. Avec la bonne orientation, il est utile d'approfondir et de voir si c'est le bon contexte pour toi.", cta: "Je veux mieux comprendre l'opportunité" },
      { title: "Tu as peut-être du potentiel, mais cette étape mérite réflexion", body: "Tu as quelques traits positifs, mais il existe aussi des doutes ou des facteurs qu'il vaut mieux clarifier. Un échange peut t'aider à voir si cette carrière a vraiment du sens pour toi à ce stade.", cta: "Je veux lever mes doutes" },
      { title: "Pour l'instant, ton profil semble moins aligné", body: "D'après tes réponses, tu ne cherches peut-être pas encore le type d'autonomie, d'exigence ou d'engagement que cette carrière demande habituellement. Si tu es sincèrement curieux, un échange peut toutefois t'aider à mieux comprendre la réalité du métier.", cta: "Je veux en savoir plus avant de décider" }
    ],
    reportSent: "Rapport envoyé. Vérifie ta boîte mail.",
    reportSpam: "Tu ne trouves pas l'email ? Vérifie le dossier spam ou courrier indésirable.",
    reportTitle: "Reçois ton rapport de profil par email",
    reportIntro: "Nous t'envoyons un rapport personnalisé qui analyse tes réponses, avec les prochaines étapes recommandées.",
    reportLanguage: "Le rapport et l'email sont rédigés en portugais.",
    name: "Nom",
    namePlaceholder: "Ton nom",
    email: "Email *",
    emailPlaceholder: "ton@email.com",
    reportConsent: ["J'autorise le traitement de mes données pour recevoir ce rapport et les communications associées, conformément à la ", "politique de confidentialité (en portugais)", ". *"],
    reportError: "Le rapport n'a pas pu être envoyé. Réessaie.",
    sending: "Envoi en cours...",
    sendReport: "Recevoir mon rapport",
    restart: "Recommencer le questionnaire",
    questions: [
      { text: "Tu t'imagines dans ta profession actuelle dans 5 ou 10 ans ?", measures: "Réelle envie de changement", options: ["Non. Je sens clairement que j'ai besoin d'un changement de carrière", "J'ai beaucoup de doutes et je pense que je vais changer", "Peut-être, mais je n'ai pas encore la certitude", "Oui. Je me vois parfaitement continuer là où je suis"] },
      { text: "Qu'est-ce qui te ferait le plus changer de profession en ce moment ?", measures: "Motivation principale", options: ["Un revenu plus élevé, une croissance plus forte et plus d'autonomie", "Davantage de perspectives d'évolution et un travail qui ait plus de sens", "Plus de temps et moins de stress, même sans grande ambition de croissance", "Chercher quelque chose de plus prévisible et moins exigeant"] },
      { text: "Dans quelle mesure valorises-tu l'autonomie dans ton quotidien professionnel ?", measures: "Adéquation avec le mode de travail", options: ["J'accorde beaucoup de valeur au fait de travailler avec autonomie et responsabilité", "J'aime une certaine autonomie, à condition qu'il y ait une orientation", "Je préfère des fonctions très structurées et bien définies", "Je n'aime pas l'autonomie ; je préfère des instructions constantes"] },
      { text: "Comment réagis-tu quand tu dois apprendre quelque chose de complètement nouveau ?", measures: "Ouverture à l'apprentissage", options: ["Ça m'enthousiasme et j'aime apprendre rapidement", "Je m'adapte bien, même si j'ai besoin d'un peu de temps", "J'éprouve une résistance initiale, mais j'essaie de m'adapter", "J'évite de sortir de ma zone de confort"] },
      { text: "Comment te décris-tu dans tes relations avec les autres ?", measures: "Aisance relationnelle", options: ["J'aime communiquer, créer des liens et traiter avec des personnes différentes", "Je me sens à l'aise pour communiquer et rencontrer de nouvelles personnes", "Je communique bien, mais seulement dans des contextes plus familiers", "Je n'aime pas beaucoup le contact fréquent avec les gens"] },
      { text: "Comment gères-tu les objectifs et la performance ?", measures: "Orientation résultats", options: ["J'aime travailler avec des objectifs et cela me motive", "Je peux travailler avec des objectifs, à condition d'être accompagné", "Je préfère des fonctions où il n'y a pas de pression sur les résultats", "Je n'aime ni travailler avec des objectifs ni être évalué sur ma performance"] },
      { text: "Si tu avais une semaine difficile ou que tu entendais plusieurs « non », comment réagirais-tu ?", measures: "Résilience", options: ["Je garderais le cap, j'apprendrais de la situation et je continuerais", "J'en serais affecté, mais je me relèverais et j'essaierais à nouveau", "Je me démotiverais facilement et j'aurais besoin de temps pour me remettre", "Je perdrais rapidement l'envie et me demanderais si cela vaut la peine de continuer"] },
      { text: "Quelle importance accordes-tu à la formation et au développement personnel ?", measures: "Importance de la formation", options: ["Très élevée ; je cherche à apprendre en permanence", "Je considère cela comme important et je le valorise lorsqu'il existe une bonne formation", "Je trouve cela utile, mais je ne le recherche pas activement", "Je n'accorde pas beaucoup de valeur à la formation ni au développement continu"] },
      { text: "Dans quelle mesure as-tu le sentiment que ton revenu actuel limite la vie que tu veux construire ?", measures: "Ambition financière", options: ["Il me limite beaucoup et je veux clairement augmenter mon potentiel de revenus", "Il me limite en partie et je voudrais avoir davantage de marge de progression", "Ce n'est pas idéal, mais ce n'est pas une priorité forte pour moi", "Je suis à l'aise et je n'accorde pas particulièrement d'importance à l'augmentation de mes revenus"] },
      { text: "Penses-tu que tu pourrais avoir de bonnes performances si tu avais la formation, l'accompagnement et les bons outils ?", measures: "Confiance en son potentiel", options: ["Oui, je crois beaucoup en mon potentiel lorsque j'ai un cadre pour progresser", "Oui, je pense que je pourrais bien m'adapter", "Peut-être, mais j'ai quelques doutes sur moi-même", "Non. Je pense que ce ne serait probablement pas un domaine pour moi"] }
    ]
  },
  academy: {
    eyebrow: "Académie FigueiraHome",
    title: "Tu ne commenceras pas seul. Tu commenceras avec une formation de haut niveau.",
    intro: "Au-delà de l'accompagnement direct, tu auras accès à une académie proposant des contenus pratiques, actuels et orientés vers les résultats dans l'immobilier.",
    bullets: ["Formation pratique appliquée au quotidien du consultant", "Contenus sur la captation, la négociation, le CRM et l'IA", "Accès à une connaissance actualisée du marché", "Complément direct à l'accompagnement interne"],
    cardTitle: "Académie FigueiraHome",
    cardSubtitle: "Ton parcours",
    cardStatus: "EN COURS",
    cardStats: ["Modules", "Inclus", "Certificat"],
    cardModules: [
      ["Prospection et canaux d'acquisition", "Module 03 · tous les canaux"],
      ["Captation", "Module 06 · l'argumentaire de valeur"],
      ["Négociation et signature", "Module 09 · de l'offre à l'acte"],
      ["Outils, CRM et IA", "Module 01 · Nouveau contenu"]
    ],
    cardUpdated: "Mis à jour chaque mois",
    cardNew: "Nouveaux contenus"
  },
  plan: {
    badge: "Plan de formation FigueiraHome",
    title: ["11 modules qui te font passer de ", "zéro à ta première affaire."],
    intro: "Un parcours structuré, de l'onboarding à la fidélisation, développé en interne pour les consultants FigueiraHome. Formation pratique, orientée vers des résultats réels.",
    modules: ["Fondamentaux FigueiraHome", "Outils et technologie", "Génération d'attention", "Prospection et canaux d'acquisition", "Qualification du vendeur", "Réunion au domicile du propriétaire", "Captation", "Mise en valeur du bien", "Gestion des acquéreurs", "Négociation et signature", "Après-vente et fidélisation"]
  },
  partner: {
    badge: "Formation complémentaire",
    title: ["En plus de l'accompagnement, tu as un accès inclus à une ", "académie de formation", " qui complète ton intégration."],
    intro: "Nous travaillons en partenariat avec l'Academia Novo Imobiliário, un programme de formation en ligne structuré qui sert de base de connaissances à tous ceux qui nous rejoignent. C'est un complément à ton évolution, conçu pour accélérer l'apprentissage dès le départ.",
    bullets: ["Formation en ligne avec des cours structurés, disponibles quand tu en as besoin", "Tu apprends à ton rythme, où que tu sois", "Des contenus pratiques applicables au quotidien du consultant", "Un complément direct à l'accompagnement chez FigueiraHome", "Accès à une base structurée qui accélère ton apprentissage"],
    included: "Accès inclus dans ton intégration",
    formula: ["Ce qui accélère les résultats, ce n'est pas seulement de suivre une formation. ", "C'est la formation + l'accompagnement pour la mettre en pratique."],
    steps: [["FigueiraHome", "Accompagnement pratique au quotidien"], ["Academia Novo Imobiliário", "Formation structurée en ligne"], ["Résultat", "Une progression plus rapide et plus régulière"]],
    note: ["La plupart des personnes qui entrent dans l'immobilier n'ont pas de base de formation structurée. ", "Ici, cette base fait partie de ton point de départ."],
    topicsEyebrow: "Academia Novo Imobiliário",
    topicsTitle: "Des contenus qui te préparent au marché réel.",
    topicsIntro: "L'Academia Novo Imobiliário complète ton parcours avec une formation pratique, actualisée et orientée vers les défis réels du quotidien.",
    topics: ["Leads « mortes » : opportunités mal exploitées", "Consultants désorganisés, affaires perdues", "CPCV : une méthode qui transforme l'éthique en résultats", "Juridique dans l'immobilier : éthique et cadre légal", "Intégrité et commission", "PNL dans la captation", "Intelligence artificielle dans l'immobilier", "La nouvelle ère du CRM", "Durabilité dans l'activité", "Gestion des risques et résultats", "LinkedIn avec l'IA pour générer des clients", "Communication professionnelle dans l'immobilier"]
  },
  trainers: {
    eyebrow: "Formateurs",
    title: "Apprends auprès de ceux qui sont déjà sur le terrain",
    intro: "Une formation avec des professionnels qui travaillent chaque jour sur le marché.",
    hint: "Clique sur un formateur pour en savoir plus",
    close: "Fermer",
    items: [
      ["Juridique et cadre légal dans l'immobilier", "Rafael Parreira (Forbes 30 Under 30) est Managing Partner de P&A Legal et mentor en affaires, titulaire d'une formation en solicitadoria. Cláudio Alfaiate est Partner chez P&A Legal et CEO de Legal Factor. Ensemble, ils enseignent le cadre juridique essentiel dans l'immobilier : CPCV, contrats et protection juridique dans les transactions."],
      ["CPCV et résultats", "Spécialiste de la communication et du marketing immobilier, fondateur de Novo Imobiliário® et de la Comunidade Mais Imobiliário®. Créateur de la Mentoria CPCV®, il aide les consultants à conclure davantage d'affaires en toute sécurité et avec des résultats mesurables."],
      ["PNL dans la captation", "Fort d'environ 30 ans d'expérience dans le secteur immobilier et de plus de 20 ans en tant que formateur spécialisé. Coach certifié à l'international, Master Practitioner en PNL et évaluateur immobilier agréé CMVM. Coordinateur d'un MBA en stratégie et médiation immobilière."],
      ["LinkedIn et génération de clients", "Plus de 15 ans en tant que formateur, consultant et mentor en stratégie LinkedIn B2B. Plus de 1 500 keynotes et 4 500 heures de formation en IA et ChatGPT. Spécialiste du social selling, du personal branding et de la génération de leads qualifiés pour le marché immobilier."],
      ["Intelligence artificielle", "CEO de NILG.AI, entreprise spécialisée dans l'intelligence artificielle pour les entreprises. Passionné par la recherche de moyens innovants d'appliquer la science des données et l'IA à différents secteurs, y compris l'immobilier."],
      ["Leads et opportunités", "Spécialiste de la récupération de ventes et de la gestion de leads. A créé un système hybride associant contact humain et automatisation par IA afin de convertir les opportunités perdues en chiffre d'affaires réel, sur la base de résultats, sans frais fixes."],
      ["Organisation et productivité", "Life Coach avec plus de 20 ans dans le secteur immobilier et plus de 20 000 heures de conseil. Certification internationale en coaching délivrée par l'ICL. Aide les consultants à structurer leur activité, à améliorer leur productivité et à obtenir des résultats constants."],
      ["Intégrité et commission", "Mentor de consultants immobiliers et créatrice du Modelo Sem Limites, un système de croissance fondé sur la stratégie, les systèmes et la prise de décision. Créatrice du Summit Imobiliário Portugal et animatrice du podcast Conversas Imobiliárias."]
    ]
  },
  method: {
    eyebrow: "La différence, c'est la méthode",
    quote: ["La plupart des gens entrent dans l'immobilier sans méthode.", "Ici, tu entres avec ", "formation + accompagnement", "."]
  },
  benefits: {
    eyebrow: "Avantages",
    title: "Ce que tu trouveras chez nous",
    items: [
      ["Commencer sans te sentir perdu", "Tu disposes d'une orientation pratique pour comprendre le chemin dès le départ."],
      ["Gagner en confiance plus vite", "Grâce à l'accompagnement, tu évites beaucoup d'erreurs courantes de ceux qui commencent seuls."],
      ["Apprendre avec méthode", "Tu ne dépends pas seulement de l'essai-erreur."],
      ["Utiliser des outils actuels", "Nous travaillons avec la technologie, le CRM, l'automatisation et l'intelligence artificielle."],
      ["Avoir une culture de croissance", "L'ambition, la responsabilité et l'amélioration continue font partie de notre façon de travailler."],
      ["Construire une carrière prometteuse", "Ton effort peut avoir un impact direct sur tes revenus et ton évolution."]
    ],
    closing: ["Nous ne promettons pas de facilités.", "Nous promettons une opportunité sérieuse à ceux qui veulent apprendre, passer à l'action et grandir."]
  },
  chart: {
    eyebrow: "Potentiel",
    title: "Le salaire minimum augmente de façon prévisible. Ton potentiel peut augmenter bien davantage.",
    intro: "Les premiers mois, la simulation part de zéro. Ensuite, avec méthode, régularité et accompagnement, la croissance peut s'accélérer.",
    totalWage: "Salaire minimum · 5 ans",
    totalSim: "Simulation immobilière · 5 ans",
    wage: "Salaire minimum",
    sim: "Simulation immobilière",
    ariaLabel: "Graphique interactif comparant le salaire minimum et une simulation immobilière sur 5 ans",
    year: "Année",
    crosses: "↑ dépasse",
    difference: "Différence",
    months: ["Janv.", "Févr.", "Mars", "Avr.", "Mai", "Juin", "Juil.", "Août", "Sept.", "Oct.", "Nov.", "Déc."],
    note: "Simulation à titre indicatif. Les résultats dépendent de la performance individuelle, de la régularité, du marché et de l'accompagnement. Le salaire minimum portugais est projeté avec une hausse hypothétique de 50 € par an.",
    cta: "Je veux comprendre mon potentiel"
  },
  howWeWork: {
    eyebrow: "Notre façon de travailler",
    title: "Ce n'est pas de la chance. C'est de la méthode, de l'accompagnement et les bons outils.",
    items: [
      ["Méthode commerciale", "Prospection, suivi, argumentation, propositions et négociation, avec un processus clair."],
      ["Formation appliquée", "Un apprentissage lié au travail réel du consultant, et pas seulement à la théorie."],
      ["Technologie et IA", "CRM, automatisations, analyse de données, contenus et suivi."],
      ["Mentorat de proximité", "Un accompagnement pour comprendre quoi faire, quand le faire et comment corriger plus rapidement."],
      ["Marque personnelle", "Une aide pour mieux communiquer, mieux te mettre en valeur et bâtir une autorité locale."],
      ["Culture d'exécution", "L'ambition sans exécution ne suffit pas. Nous valorisons l'action, la responsabilité et la constance."]
    ]
  },
  caseStudy: {
    eyebrow: "Preuve concrète",
    title: "Les résultats commencent là où il y a méthode, accompagnement et engagement.",
    badge: "Cas réel · 2025",
    body: "Une consultante est entrée sur le marché local sans expérience, sans réseau de contacts consolidé et sans connaissance préalable du secteur. Grâce à l'accompagnement, à la méthode et à la régularité, elle a su progresser et obtenir des résultats significatifs en peu de temps.",
    deals: "transactions conclues en 2025",
    turnover: "chiffre d'affaires généré"
  },
  simulator: {
    eyebrow: "Témoignage + simulateur",
    title: "Vois ce qui est possible — et simule ton propre revenu.",
    intro: "Écoute ceux qui sont déjà sur le terrain et utilise le calculateur basé sur des données réelles de FigueiraHome pour comprendre l'effort nécessaire pour atteindre ton objectif.",
    quote: "« J'ai commencé sans expérience. Aujourd'hui, j'ai une méthode, des outils et une équipe qui me pousse à grandir. »",
    quoteAuthor: "— Consultant(e) FigueiraHome",
    desired: "Revenu net souhaité",
    perYear: "/an",
    perMonth: "/mois",
    sliderLabel: "Revenu net annuel souhaité",
    listings: "Captation — vendeurs",
    coldCalls: "Appels de prospection / jour",
    cmi: "CMI (mandats) / mois",
    sales: "Vente — acquéreurs",
    leads: "Leads / mois",
    viewings: "Visites / mois",
    offers: "Offres / mois",
    deals: "Transactions / an",
    net: "Revenu net / an",
    paceTitle: "Attention au rythme :",
    perWeek: "h/semaine",
    pace: ["Un rythme durable à long terme.", "Un rythme exigeant, mais encore gérable avec une bonne organisation.", "Cet objectif exige un engagement intense. Il est réalisable, mais demande une concentration totale et une bonne gestion du temps."],
    teamTitle: "Envisage de constituer une équipe.",
    teamBody: " Répartir le travail de prospection et de suivi entre consultants est le moyen le plus efficace de faire croître ton revenu sans sacrifier ta qualité de vie.",
    projection: "Projection sur 3 ans · même effort",
    year: "Année",
    netShort: "Net",
    disclaimer: "Valeurs estimées sur la base des ratios internes FigueiraHome · 2025. Elles ne constituent pas une garantie de résultats.",
    cta: "Cette opportunité m'intéresse"
  },
  commission: {
    eyebrow: "Plan de commissions",
    title: "Plus tu produis, plus tu gagnes.",
    intro: "Ton palier augmente avec ton chiffre d'affaires annuel. Plus tu conclus d'affaires, plus le pourcentage que tu perçois sur chaque transaction est élevé.",
    headers: ["Palier", "Chiffre d'affaires brut / an", "Frais mensuels", "Frais par CMI"],
    tiers: [
      ["40%", "jusqu'à € 50 000", "—", "—"],
      ["50%", "€ 50 001 – € 70 000", "—", "—"],
      ["60%", "€ 70 001 – € 80 000", "€100/mois", "€100/CMI"],
      ["70%", "€ 80 001 – € 100 000", "€200/mois", "€200/CMI"],
      ["80%", "au-delà de € 100 000", "€300/mois", "€300/CMI"]
    ],
    note: "Réinitialisation annuelle — le chiffre d'affaires est comptabilisé à partir de la date anniversaire de ton contrat. À chaque anniversaire, le compteur repart de zéro : la 1re année, tu commences à 40 % ; à partir de la 2e année, tu commences directement à 50 %. Le montant des frais peut être révisé en fonction de l'évolution des tarifs des portails immobiliers ou d'autres prestataires de services inclus."
  },
  founder: {
    role: "Fondateur de FigueiraHome · ~20 ans dans l'immobilier",
    eyebrow: "Message du fondateur",
    title: "J'ai déjà été exactement là où tu te trouves aujourd'hui. Et je sais comment t'emmener là où tu veux aller.",
    body: [
      ["p", "En 2005, j'avais ce que beaucoup considéreraient comme un « bon emploi ». Je travaillais dans une entreprise publique à Lisbonne, j'avais la stabilité et une position confortable. Mais il y avait quelque chose qui me rongeait de l'intérieur : le plafond."],
      ["p", "Quels que soient mes efforts, quelles que soient les heures que je consacrais ou la qualité de mon travail, mes revenus étaient bloqués. J'avais un taux horaire fixé et il n'y avait aucun moyen de le dépasser. Sentir que mon effort n'avait aucun impact direct sur ma situation financière me frustrait profondément."],
      ["p", "C'est lors d'une conversation avec une amie que le marché immobilier est apparu sur mon radar. J'ai vite compris que, si j'avais les bons outils et le soutien adéquat, ma croissance ne dépendrait que de moi. Je n'ai pas hésité. J'ai quitté mon emploi, laissé la « sécurité » derrière moi et ouvert ma première agence immobilière, sans aucune expérience préalable dans le secteur."],
      ["h", "La puissance de la méthode et de l'accompagnement"],
      ["p", "Au début, je me suis rattaché à une marque forte qui m'a apporté un soutien infatigable. Mon « secret » ? J'ai simplement appliqué, à la lettre, ce qu'on m'a enseigné. Le résultat a été explosif : en seulement deux ans, je suis arrivé dans le Top 10 national. J'ai été la preuve vivante qu'avec une direction, le manque d'expérience n'est pas un obstacle."],
      ["p", "Mais la vie d'entrepreneur ne se résume pas aux victoires. La crise de 2008 a frappé le marché avec violence. Ce fut une période très difficile, mais qui m'a obligé à me réinventer. C'est à ce moment-là que j'ai acquis l'agence de Figueira da Foz. Même au cœur de la tempête, nous avons continué à conclure des affaires et à faire grandir l'équipe."],
      ["p", "Plus tard, un revers financier inattendu a de nouveau mis ma résilience à l'épreuve. Ce furent des moments de forte pression, durant lesquels j'ai dû reconstruire une grande partie de ce que j'avais créé. Mais si je suis fier de quelque chose, c'est de n'avoir jamais baissé les bras et de n'avoir jamais cessé de soutenir ceux qui travaillaient avec moi."],
      ["h", "Ma vision du consultant d'aujourd'hui"],
      ["p", "Si, par le passé, une grande marque m'a aidé à réussir, je défends aujourd'hui autre chose : chaque consultant doit être connu par son propre nom. C'est là sa véritable marque."],
      ["p", "L'empreinte que tu construiras auprès de clients satisfaits doit t'être associée — à ton nom, à tes valeurs, à ton engagement et à ta crédibilité. Et non à la marque pour laquelle tu travailles. Car les marques changent, les agences changent, mais la confiance que les clients placent en toi t'appartient pour toujours."],
      ["p", "Mon rôle n'est pas de t'offrir une agence luxueuse ou un emplacement premium. Le client ne se rend plus à ton agence pour regarder des maisons sur un ordinateur — ça, c'est révolu. Aujourd'hui, tu disposes de réseaux sociaux, de portails immobiliers et d'outils numériques qui atteignent le client là où il se trouve."],
      ["p", "Mon rôle est de créer les conditions, les outils, les ressources et l'accompagnement quotidien pour que tu puisses te concentrer sur ton parcours et raccourcir le temps qui te sépare du succès. Pour que tu n'aies pas à te soucier de la préparation du dossier pour l'acte de vente, du marketing du bien, des campagnes sur les réseaux sociaux, ni du développement d'outils d'intelligence artificielle qui t'aident au quotidien."],
      ["q", "« Je suis comme un filet qui te soutient et ne te laisse pas tomber. »"],
      ["h", "Ma mission aujourd'hui : ta réussite"],
      ["p", "Au fil de ces presque 20 ans, j'ai vu des dizaines de consultants travailler à mes côtés. Beaucoup d'entre eux exercent encore aujourd'hui, avec des carrières solides et réussies. Je peux dire avec fierté qu'il n'y a personne qui ait travaillé à mes côtés, qui se soit laissé accompagner, et qui n'ait pas obtenu de bons résultats."],
      ["p", "Aujourd'hui, mon engagement ne consiste pas seulement à conclure mes propres ventes. Il consiste à conclure les tiennes."],
      ["p", "Je suis obsédé par la réussite de ceux qui travaillent avec moi. Je tiens à être présent sur le terrain : je t'accompagne lors de tes premières prospections, je viens avec toi aux premières prises de mandat et je suis à tes côtés lors des négociations et des conclusions de ventes. Je fais cela parce que je sais ce que c'est que de partir de zéro. Je sais ce qu'est la peur de l'échec. Et je sais exactement ce qu'il faut faire pour transformer cette peur en une carrière hautement rentable."],
      ["p", "Si tu as envie d'apprendre et que tu refuses de baisser les bras, je te donne la méthode, l'expérience et l'accompagnement."],
      ["end", "Ton plafond s'arrête ici."]
    ],
    cta: "On commence ? Je postule maintenant"
  },
  process: {
    eyebrow: "Processus",
    title: "Comment se déroule le processus",
    steps: [
      ["Tu remplis le formulaire", "Tu partages tes coordonnées et la raison pour laquelle tu envisages un changement."],
      ["Nous échangeons avec toi", "Nous menons un premier échange pour comprendre ton profil, ta motivation et tes objectifs."],
      ["Nous présentons l'opportunité", "Nous expliquons notre façon de travailler, ce que nous valorisons et comment nous accompagnons ceux qui débutent."],
      ["Nous décidons de la prochaine étape", "Si nous sommes alignés, nous passons à une étape suivante, avec davantage de détails."]
    ],
    note: "Sans pression. Sans promesses vides. Simplement un échange sérieux pour voir si cela a du sens."
  },
  doubts: {
    eyebrow: "Doutes fréquents",
    title: "Tu te dis peut-être...",
    items: [
      ["« Mais je n'ai pas d'expérience. »", "Ce n'est pas un problème. Nous valorisons davantage le profil, l'attitude, l'envie d'apprendre et la capacité à évoluer."],
      ["« Et si je n'y arrive pas ? »", "Personne n'entre seul ni sans préparation — tu bénéficies d'une formation structurée, d'un accompagnement de proximité et d'une méthode éprouvée. Le risque d'essayer avec cette base est bien moindre que d'essayer seul."],
      ["« Je vais être seul au début ? »", "Non. L'un des points forts de la proposition est la proximité de l'accompagnement."],
      ["« Et si ce n'est pas pour moi ? »", "C'est justement pour le savoir qu'existe un premier échange, sans engagement. Tu n'as pas à décider d'une carrière — seulement à faire le premier pas."],
      ["« Dois-je décider tout de suite ? »", "Non. La première étape n'est qu'une conversation. La décision d'aller de l'avant t'appartient toujours, avec toutes les informations dont tu as besoin."]
    ]
  },
  form: {
    eyebrow: "Parlons-en",
    title: "Si tu cherches une nouvelle carrière et que tu sens que tu as le bon profil, parlons-en.",
    intro: "Si tu es las de stagner au même point, si tu veux plus d'autonomie, plus de croissance et une opportunité sérieuse pour débuter dans l'immobilier, c'est peut-être le bon moment pour faire le premier pas.",
    perks: ["Premier échange sans engagement", "Réponse personnalisée sous 48 h ouvrées", "Un vrai accompagnement dès le premier jour"],
    successEyebrow: "Candidature reçue",
    successTitle: "Merci d'avoir fait ce pas.",
    successBody: "Notre équipe va examiner ta candidature et te contacter par le canal que tu as indiqué.",
    home: "Retour à l'accueil",
    name: "Nom *",
    phone: "Téléphone *",
    email: "Email *",
    location: "Localité *",
    situation: "Situation professionnelle actuelle",
    situationPlaceholder: "Ex. : salarié",
    motivation: "Pourquoi envisages-tu de changer de carrière ?",
    time: "Meilleur moment pour échanger",
    timeOptions: ["Matin (9h–13h)", "Après-midi (14h–18h)", "Fin de journée (après 18h)", "À tout moment"],
    whatsapp: "J'autorise le contact par WhatsApp pour organiser le premier échange.",
    consent: ["J'autorise le traitement de mes données personnelles à des fins de recrutement, conformément à la ", "politique de confidentialité (en portugais)", ". *"],
    error: "La candidature n'a pas pu être envoyée. Vérifie tes informations et réessaie.",
    sending: "Envoi en cours...",
    submit: "Je souhaite être contacté",
    disclaimer: "En envoyant ce formulaire, tu manifestes simplement ton intérêt pour en savoir plus sur l'opportunité. Nous te contacterons pour un premier échange."
  },
  faq: {
    eyebrow: "FAQ",
    title: "Questions fréquentes",
    items: [
      ["Faut-il avoir de l'expérience dans l'immobilier ?", "Non. Nous valorisons davantage le profil, l'attitude, l'envie d'apprendre et la capacité à évoluer."],
      ["Vais-je recevoir une formation ?", "Oui. L'intégration repose sur un accompagnement, une orientation pratique et une formation complémentaire."],
      ["Cette opportunité est-elle pour tout le monde ?", "Non. C'est une activité exigeante et responsable. Elle convient surtout aux personnes ambitieuses, constantes et qui aiment travailler avec les gens."],
      ["Vais-je être seul au début ?", "Non. L'un des points forts de la proposition est la proximité de l'accompagnement."],
      ["Que recherchez-vous chez un candidat ?", "L'ambition, l'engagement, la capacité d'apprendre, le sens des responsabilités, la communication et la réelle envie de construire une nouvelle carrière."],
      ["Je veux changer de domaine, mais j'ai encore des doutes. Est-ce utile de vous en parler ?", "Oui. Souvent, le bon premier pas est simplement une conversation claire et sans engagement."]
    ]
  },
  diagram: {
    title: ["Ce qui fait la différence, ce n'est pas seulement la formation.", "C'est d'avoir quelqu'un à tes côtés pour appliquer ce que tu apprends."],
    training: ["Formation", "apporte les connaissances"],
    support: ["Accompagnement", "les transforme en résultats"]
  },
  final: {
    title: "Tu n'as peut-être pas besoin d'un autre emploi. Tu as peut-être besoin d'une nouvelle direction.",
    body: "Si tu as de l'ambition, l'envie d'apprendre et le sentiment qu'il est temps d'ouvrir un nouveau chapitre professionnel, commence par une conversation.",
    note: "Places limitées pour garantir un accompagnement de proximité."
  }
};

export default recruitment;
