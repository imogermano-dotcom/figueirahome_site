import type { RecruitmentDict } from "@/i18n/pt/recruitment";

// Rascunho en (protótipo + complementos): rever com o cliente, sobretudo números, comissões e condições.
const recruitment: RecruitmentDict = {
  metaTitle: "Careers",
  metaDescription: "Real estate can change your life. Careers at Figueira Home: method, support and training, even with no experience.",
  hero: {
    badge: "Careers · No experience needed · Figueira da Foz",
    title: ["Real estate can ", "change", " your life."],
    intro: "If you are ambitious, eager to grow and tired of staying in the same place, this may be the right opportunity to start, even without experience.",
    quizCta: "Find out if I have the profile",
    talkCta: "Talk to us",
    timing: "It takes less than 1 minute. No commitment.",
    limited: "Limited places",
    deals: "deals closed",
    commissions: "in commission billed",
    imageAlt: "FigueiraHome team in a training session on the property market",
    caption: "Start with a method, not on your own."
  },
  fit: {
    title: "This opportunity may be for you if...",
    intro: "Not everyone who gets into real estate comes from real estate. Often, the right people arrive from other fields, at a moment when they have already realised they want more from their professional life.",
    items: [
      ["You are dissatisfied with your current job", "You work hard, but you feel little recognition, limited room for growth or few prospects for progression."],
      ["You want to change career", "You feel ready to start a new chapter, but you have not yet found the right setting to take that step."],
      ["You want to earn more", "You are looking for an activity where your performance can have a greater impact on your income and your future."],
      ["You value autonomy", "You want a career with more freedom, more responsibility and greater control over your day."],
      ["You have no experience, but you have ambition", "You know there is still a lot to learn, but you have the drive, energy and commitment to build something new."]
    ]
  },
  direction: {
    lead: "If you recognise yourself in this stage of life, this page was made for you.",
    title: ["Most people don't stand still due to a lack of ability.", "They stand still due to a lack of direction."],
    body: "In real estate, this is even more noticeable. Some people come in and get lost. And others come in with method, support and a clear plan to progress.",
    highlight: "The difference isn't just in experience. It lies in the context where you start.",
    cta: "I want to start with direction"
  },
  differentiation: {
    eyebrow: "What sets us apart",
    title: "You don't come here to get lost. You come here to be supported.",
    intro: "There are structures where you join and are just one more. Our proposal is different: we want to build a strong, modern team prepared to grow, and that starts by giving real attention to the right people.",
    items: [
      ["Close support", "Direct contact, guidance and genuine support from the start."],
      ["Experienced leadership", "You learn from people who know the sector and know how to train consultants."],
      ["Ongoing training", "In-house support and access to additional training content."],
      ["Technology and AI", "Modern tools to boost productivity and effectiveness."],
      ["Room to grow", "We look for people with the right attitude to build consistent results."]
    ]
  },
  quiz: {
    eyebrow: "Profile questionnaire",
    title: "Do you have the profile to build a career in real estate?",
    intro: "Answer 10 quick questions and discover how well you align with this opportunity.",
    timing: "Takes less than 2 minutes",
    question: "Question",
    of: "of",
    previous: "Previous",
    result: "Your result",
    points: "/ 30 points",
    tiers: [
      { title: "Your profile is closely aligned with this opportunity", body: "Your answers show several traits that are usually present in people with strong potential to build a career in real estate: ambition, willingness to learn, a focus on results and belief in their own growth.", cta: "I want to talk to you" },
      { title: "You have good potential for this field", body: "Your answers show you have an interesting foundation for considering this opportunity. With the right guidance, it makes sense to go further and see whether this is the right setting for you.", cta: "I want to understand the opportunity better" },
      { title: "You may have potential, but this step deserves some thought", body: "You have some positive traits, but there are also doubts or factors worth clarifying. A conversation can help you see whether this career really makes sense for you at this stage.", cta: "I want to clear up my doubts" },
      { title: "Right now, your profile seems less aligned", body: "Your answers suggest you may not yet be looking for the kind of autonomy, demands or commitment this career usually requires. Even so, if you are genuinely curious, a conversation can help you understand the reality of the role.", cta: "I want to know more before deciding" }
    ],
    reportSent: "Report sent. Please check your email.",
    reportSpam: "Can't find the email? Check your spam or junk folder.",
    reportTitle: "Receive your profile report by email",
    reportIntro: "We send a personalised report analysing your answers, with recommended next steps.",
    reportLanguage: "The report and the email are written in Portuguese.",
    name: "Name",
    namePlaceholder: "Your name",
    email: "Email *",
    emailPlaceholder: "your@email.com",
    reportConsent: ["I consent to my data being processed to receive this report and related communications, in accordance with the ", "Privacy Policy (in Portuguese)", ". *"],
    reportError: "The report could not be sent. Please try again.",
    sending: "Sending...",
    sendReport: "Get my report",
    restart: "Retake the questionnaire",
    questions: [
      { text: "Can you picture yourself in your current profession in 5 or 10 years' time?", measures: "Real desire for change", options: ["No. I clearly feel I need a career change", "I have many doubts and I believe I will change", "Maybe, but I'm not sure yet", "Yes. I can see myself carrying on exactly where I am"] },
      { text: "What would most make you change profession right now?", measures: "Main motivation", options: ["Higher income, greater growth and more autonomy", "Better prospects for development and more meaningful work", "More time and less stress, even without much ambition for growth", "Looking for something more predictable and less demanding"] },
      { text: "To what extent do you value autonomy in your day-to-day work?", measures: "Fit with the way we work", options: ["I value working with autonomy and responsibility very much", "I like some autonomy, as long as there is guidance", "I prefer very structured and well-defined roles", "I don't like autonomy; I prefer constant instructions"] },
      { text: "How do you react when you have to learn something completely new?", measures: "Openness to learning", options: ["It excites me and I enjoy learning quickly", "I adapt well, even if it takes some time", "I feel initial resistance, but I try to adapt", "I avoid leaving my comfort zone"] },
      { text: "How would you describe yourself in your relationships with other people?", measures: "Ease with people", options: ["I enjoy communicating, building relationships and dealing with different people", "I feel comfortable communicating and getting to know new people", "I communicate well, but only in more familiar settings", "I don't much enjoy frequent contact with people"] },
      { text: "How do you deal with objectives and performance?", measures: "Results orientation", options: ["I enjoy working towards objectives and that motivates me", "I can work with objectives, as long as there is support", "I prefer roles where there is no pressure for results", "I don't like working with targets or performance appraisal"] },
      { text: "If you had a difficult week or heard several “no”s, how would you react?", measures: "Resilience", options: ["I would keep my focus, learn from the situation and carry on", "I'd be affected, but would recover and try again", "I would lose motivation easily and would need time to recover", "I would quickly lose the will and question whether it was worth carrying on"] },
      { text: "What importance do you give to training and personal development?", measures: "Value placed on training", options: ["Very high; I seek to keep learning continuously", "I consider it important and value it when good training exists", "I find it useful, but I don't actively seek it out", "I don't place much value on training or ongoing development"] },
      { text: "To what extent do you feel your current income limits the life you want to build?", measures: "Financial ambition", options: ["It limits me a great deal and I clearly want to increase my earning potential", "It limits me in part and I would like more room for growth", "It's not ideal, but it's not a strong priority for me", "I'm comfortable and don't particularly value increasing my income"] },
      { text: "Do you believe you could perform strongly if you had the right training, support and tools?", measures: "Belief in your own potential", options: ["Yes, I strongly believe in my potential when I have structure to grow", "Yes, I believe I could adapt well", "Maybe, but I have some doubts about myself", "No. I think it probably wouldn't be an area for me"] }
    ]
  },
  academy: {
    eyebrow: "FigueiraHome Academy",
    title: "You won't start alone. You'll start with high-level training.",
    intro: "In addition to direct support, you'll have access to an academy with practical, up-to-date content geared towards results in real estate.",
    bullets: ["Practical training applied to a consultant's day-to-day work", "Content on listings, negotiation, CRM and AI", "Access to up-to-date market knowledge", "A direct complement to in-house support"],
    cardTitle: "FigueiraHome Academy",
    cardSubtitle: "Your journey",
    cardStatus: "IN PROGRESS",
    cardStats: ["Modules", "Included", "Certificate"],
    cardModules: [
      ["Prospecting and Acquisition Channels", "Module 03 · every channel"],
      ["Listing Acquisition", "Module 06 · the value pitch"],
      ["Negotiation and Closing", "Module 09 · from offer to deed"],
      ["Tools, CRM and AI", "Module 01 · New content"]
    ],
    cardUpdated: "Updated monthly",
    cardNew: "New content"
  },
  plan: {
    badge: "FigueiraHome training plan",
    title: ["11 modules that take you from ", "zero to your first deal."],
    intro: "A structured journey, from onboarding to retention, developed in-house for FigueiraHome consultants. Practical training, geared towards real results.",
    modules: ["FigueiraHome Fundamentals", "Tools and Technology", "Attention Generation", "Prospecting and Acquisition Channels", "Seller Qualification", "Meeting at the Owner's Home", "Listing Acquisition", "Property Marketing", "Buyer Management", "Negotiation and Closing", "After-Sales and Client Retention"]
  },
  partner: {
    badge: "Additional training",
    title: ["In addition to the support, you get included access to a ", "training academy", " that complements your onboarding."],
    intro: "We work in partnership with the Academia Novo Imobiliário, a structured online training programme that serves as a knowledge base for anyone joining us. It is a complement to your development, designed to accelerate learning from the very start.",
    bullets: ["Online training with structured lessons, available whenever you need them", "Learn at your own pace, from anywhere", "Practical content you can apply to a consultant's day-to-day work", "A direct complement to the support at FigueiraHome", "Access to a structured foundation that speeds up your learning"],
    included: "Access included in your onboarding",
    formula: ["What accelerates results is not just having training. ", "It is having training + support to apply it."],
    steps: [["FigueiraHome", "Daily hands-on support"], ["Academia Novo Imobiliário", "Structured online training"], ["Result", "Faster, more consistent progress"]],
    note: ["Most people enter real estate without a structured training foundation. ", "Here, that foundation is part of your starting point."],
    topicsEyebrow: "Academia Novo Imobiliário",
    topicsTitle: "Content that prepares you for the real market.",
    topicsIntro: "The Academia Novo Imobiliário complements your journey with practical, up-to-date training geared towards the real challenges of day-to-day work.",
    topics: ["Dead leads: poorly handled opportunities", "Disorganised consultants, lost deals", "CPCV: a method that turns ethics into results", "Legal aspects of real estate: ethics and regulatory framework", "Integrity and commission", "NLP in listing acquisition", "Artificial intelligence in real estate", "The new era of CRM", "Sustainability in business", "Risk management and results", "LinkedIn with AI to generate clients", "Professional communication in real estate"]
  },
  trainers: {
    eyebrow: "Trainers",
    title: "Learn from people already in the field",
    intro: "Training with professionals who work in the market every day.",
    hint: "Click on any trainer to find out more",
    close: "Close",
    items: [
      ["Legal framework in real estate", "Rafael Parreira (Forbes 30 Under 30) is Managing Partner at P&A Legal and a business mentor with a background in Solicitadoria. Cláudio Alfaiate is Partner at P&A Legal and CEO of Legal Factor. Together, they teach the essential legal framework for real estate: CPCV, contracts and legal protection in transactions."],
      ["CPCV and results", "Specialist in Real Estate Communication and Marketing, founder of Novo Imobiliário® and of Comunidade Mais Imobiliário®. Creator of the Mentoria CPCV®, he helps agents close more deals with confidence and measurable results."],
      ["NLP in listing acquisition", "With around 30 years of experience in the real estate sector and over 20 years as a specialised trainer. Internationally certified coach, Master Practitioner in NLP and Real Estate Appraiser certified by the CMVM. Coordinator of an MBA in Strategy and Real Estate Mediation."],
      ["LinkedIn and client generation", "Over 15 years as a trainer, consultant and mentor in B2B LinkedIn strategy. Over 1,500 keynotes and 4,500 hours of training in AI & ChatGPT. Specialist in social selling, personal branding and the generation of qualified leads for the real estate market."],
      ["Artificial intelligence", "CEO of NILG.AI, a company specialising in Artificial Intelligence for business. Passionate about finding innovative ways to apply data science and AI across different sectors, including real estate."],
      ["Leads and opportunities", "Specialist in sales recovery and lead management. Created a hybrid system that combines human contact with AI-powered automation to convert lost opportunities into actual revenue, based on results, with no fixed cost."],
      ["Organisation and productivity", "Life Coach with over 20 years in the real estate market and more than 20,000 hours of consultancy. International Coaching Certification from the ICL. Helps agents structure their business, improve productivity and achieve consistent results."],
      ["Integrity and commission", "Mentor to real estate agents and creator of the Modelo Sem Limites, a growth system based on strategy, systems and decision-making. Creator of the Summit Imobiliário Portugal and host of the podcast Conversas Imobiliárias."]
    ]
  },
  method: {
    eyebrow: "The difference is the method",
    quote: ["Most people enter real estate without a method.", "Here you come in with ", "training + support", "."]
  },
  benefits: {
    eyebrow: "Benefits",
    title: "What you'll find with us",
    items: [
      ["Getting started without feeling lost", "You get practical guidance to understand the way forward from the start."],
      ["Building confidence faster", "With support, you avoid many common mistakes made by those who start on their own."],
      ["Learning with method", "You don't rely solely on trial and error."],
      ["Using up-to-date tools", "We work with technology, CRM, automation and artificial intelligence."],
      ["Having a culture of growth", "Ambition, accountability and continuous improvement are part of how we work."],
      ["Building a career with potential", "Your effort can have a direct impact on your income and development."]
    ],
    closing: ["We make no promises of an easy ride.", "We promise a serious opportunity for those who want to learn, execute and grow."]
  },
  chart: {
    eyebrow: "Potential",
    title: "The minimum wage grows predictably. Your potential can grow much more.",
    intro: "In the first few months, the simulation starts at zero. Then, with method, consistency and support, growth can accelerate.",
    totalWage: "Minimum wage · 5 years",
    totalSim: "Real estate simulation · 5 years",
    wage: "Minimum wage",
    sim: "Real estate simulation",
    ariaLabel: "Interactive chart comparing the minimum wage with a real estate simulation over 5 years",
    year: "Year",
    crosses: "↑ overtakes",
    difference: "Difference",
    months: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
    note: "Illustrative simulation. Results depend on individual performance, consistency, the market and support. The Portuguese minimum wage is projected with a hypothetical increase of €50 a year.",
    cta: "I want to understand my potential"
  },
  howWeWork: {
    eyebrow: "How we work",
    title: "It is not luck. It is method, support and the right tools.",
    items: [
      ["Sales method", "Prospecting, follow-up, argumentation, proposals and negotiation with a clear process."],
      ["Applied training", "Learning linked to the consultant's real work, not just theory."],
      ["Technology and AI", "CRM, automations, data analysis, content and follow-up."],
      ["Close mentoring", "Support to understand what to do, when to do it and how to correct things more quickly."],
      ["Personal brand", "Help to communicate better, stand out better and build local authority."],
      ["Culture of execution", "Ambition without execution is not enough. We value action, accountability and consistency."]
    ]
  },
  caseStudy: {
    eyebrow: "Real proof",
    title: "Results begin when there is method, support and commitment.",
    badge: "Real case · 2025",
    body: "A consultant entered the local market with no experience, no established network of contacts and no prior knowledge of the sector. With support, method and consistency, she was able to progress and achieve significant results in a short space of time.",
    deals: "deals closed in 2025",
    turnover: "turnover generated"
  },
  simulator: {
    eyebrow: "Testimonial + simulator",
    title: "See what is possible — and simulate your own income.",
    intro: "Listen to those already in the field and use the calculator, based on real FigueiraHome data, to understand the effort you need to reach your goal.",
    quote: "“I started with no experience. Today I have a method, tools and a team that pushes me to grow.”",
    quoteAuthor: "— FigueiraHome consultant",
    desired: "Desired net income",
    perYear: "/year",
    perMonth: "/month",
    sliderLabel: "Desired annual net income",
    listings: "Listings — vendors",
    coldCalls: "Cold calls / day",
    cmi: "CMI (listings) / month",
    sales: "Sales — buyers",
    leads: "Leads / month",
    viewings: "Viewings / month",
    offers: "Offers / month",
    deals: "Deals / year",
    net: "Net income / year",
    paceTitle: "A note on workload:",
    perWeek: "h/week",
    pace: ["A sustainable pace in the long term.", "A demanding pace, but still manageable with good organisation.", "This goal requires intense dedication. It is achievable, but requires full focus and good time management."],
    teamTitle: "Consider setting up a team.",
    teamBody: " Dividing prospecting and follow-up work between consultants is the most effective way to scale income without sacrificing quality of life.",
    projection: "3-year projection · same effort",
    year: "Year",
    netShort: "Net",
    disclaimer: "Estimated values based on FigueiraHome internal ratios · 2025. They do not constitute a guarantee of results.",
    cta: "I want this opportunity"
  },
  commission: {
    eyebrow: "Commission plan",
    title: "The more you produce, the more you earn.",
    intro: "Your tier rises with your annual billing. The more deals you close, the higher the percentage you receive from each transaction.",
    headers: ["Tier", "Gross annual billing", "Monthly fee", "Fee per CMI"],
    tiers: [
      ["40%", "up to € 50 000", "—", "—"],
      ["50%", "€ 50 001 – € 70 000", "—", "—"],
      ["60%", "€ 70 001 – € 80 000", "€100/month", "€100/CMI"],
      ["70%", "€ 80 001 – € 100 000", "€200/month", "€200/CMI"],
      ["80%", "above € 100 000", "€300/month", "€300/CMI"]
    ],
    note: "Annual reset — billing counts from the anniversary date of your contract. On each anniversary the counter resets: in the 1st year you start at 40%; from the 2nd year you start directly at 50%. Fee amounts may be revised in line with changes to the prices charged by property portals or other included service providers."
  },
  founder: {
    role: "Founder of FigueiraHome · ~20 years in real estate",
    eyebrow: "A message from the founder",
    title: "I've been exactly where you are today. And I know how to take you where you want to go.",
    body: [
      ["p", "In 2005, I had what many would consider a “good job”. I worked for a public company in Lisbon, had stability and a comfortable position. But there was something eating away at me inside: the ceiling."],
      ["p", "No matter how hard I tried, no matter how many hours I put in or how good my work was, my income was capped. I had a set hourly rate and there was no way to break through it. Feeling that my effort had no direct impact on my financial life frustrated me deeply."],
      ["p", "It was during a conversation with a friend that the property market came onto my radar. I quickly realised: if I had the right tools and adequate support, my growth would depend only on me. I didn't hesitate. I resigned, left the “safe option” behind and opened my first real estate agency, with no prior experience in the sector."],
      ["h", "The power of method and support"],
      ["p", "At the start, I joined a strong brand that gave me tireless support. My “secret”? I simply applied, to the letter, what I had been taught. The result was explosive: in just two years, I reached the National Top 10. I was living proof that, with direction, lack of experience is not an obstacle."],
      ["p", "But the life of an entrepreneur is not made up only of victories. The 2008 crisis hit the market hard. It was a gruelling period, but it forced me to reinvent myself. At that time, I acquired the agency in Figueira da Foz. Even in the middle of the storm, we kept closing deals and growing the team."],
      ["p", "Later on, an unexpected financial setback tested my resilience once again. There were moments of great pressure, when I had to rebuild much of what I had created. But if there is one thing I am proud of, it is that I never gave up and never stopped supporting the people who worked with me."],
      ["h", "My vision for today's consultant"],
      ["p", "If in the past a big brand helped me achieve success, today I advocate something different: each consultant should be known by their own name. That is their true brand."],
      ["p", "The footprint you build with satisfied clients should be associated with you: with your name, your values, your commitment and your credibility. Not with the brand you work for. Because brands change and agencies change, but the trust clients place in you is yours forever."],
      ["p", "My role is not to give you a luxurious agency or a premium location. Clients don't go to your agency to look at houses on a computer; that's a thing of the past. Today you have social media, property portals and digital tools that reach clients wherever they are."],
      ["p", "My role is to create the conditions, the tools, the resources and the daily support so that you can focus on your path and shorten the time it takes to reach success. So that you don't have to worry about preparing the paperwork for completion, marketing the property, running social media campaigns or developing artificial intelligence tools to support you day to day."],
      ["q", "“I am like a safety net that holds you up and won't let you fall.”"],
      ["h", "My mission today: your success"],
      ["p", "Over these almost 20 years, I have seen dozens of consultants work with me. Many of them are still in the market today, with solid and successful careers. I can say with pride that there is no one who has worked side by side with me, who has allowed themselves to be helped, and who has not achieved good results."],
      ["p", "Today, my dedication is not only about closing my own sales. It is about closing yours."],
      ["p", "I am obsessed with the success of those who work with me. I make a point of being present on the ground: I accompany you on your first prospecting, I go with you to your first listing appointments, and I stand by your side in negotiations and sales closings. I do this because I know what it means to start from scratch. I know what the fear of failing feels like. And I know exactly what needs to be done to turn that fear into a highly profitable career."],
      ["p", "If you have the desire to learn and refuse to give up, I will give you the method, the experience and the support."],
      ["end", "Your ceiling ends here."]
    ],
    cta: "Shall we start? Apply now"
  },
  process: {
    eyebrow: "Process",
    title: "How the process works",
    steps: [
      ["You fill in the form", "You share your details and the reason you are considering a change."],
      ["We speak with you", "We have an initial conversation to understand your profile, motivation and goals."],
      ["We present the opportunity", "We explain how we work, what we value and how we support those who are just starting out."],
      ["We decide on the next step", "If there is alignment, we move on to a next phase with more detail."]
    ],
    note: "No pressure. No empty promises. Just a serious conversation to see whether it makes sense."
  },
  doubts: {
    eyebrow: "Common doubts",
    title: "You may be thinking...",
    items: [
      ["“But I don't have any experience.”", "That's fine. We place greater value on profile, attitude, willingness to learn and the ability to grow."],
      ["“What if I can't manage it?”", "Nobody starts on their own or without preparation — you get structured training, close support and a proven method. The risk of trying with this foundation is much lower than trying on your own."],
      ["“Will I be on my own at the start?”", "No. One of the strengths of the opportunity is the close support provided."],
      ["“What if this isn't for me?”", "That is exactly why there is an initial conversation, with no commitment. You don't have to decide on a career — only take the first step."],
      ["“Do I have to decide now?”", "No. The first step is simply a conversation. The decision to go ahead is always yours, with all the information you need."]
    ]
  },
  form: {
    eyebrow: "Let's talk",
    title: "If you're looking for a new career and feel you have the right profile, let's talk.",
    intro: "If you're tired of staying in the same place, if you want more autonomy, more growth and a serious opportunity to start in real estate, this may be the right moment to take the first step.",
    perks: ["Initial conversation with no commitment", "Personal reply within 48 working hours", "Real support from day one"],
    successEyebrow: "Application received",
    successTitle: "Thank you for taking this step.",
    successBody: "Our team will review your application and get in touch through the channel you chose.",
    home: "Back to the home page",
    name: "Name *",
    phone: "Phone *",
    email: "Email *",
    location: "Town / city *",
    situation: "Current professional situation",
    situationPlaceholder: "E.g. employed",
    motivation: "Why are you considering a career change?",
    time: "Best time to talk",
    timeOptions: ["Morning (9am–1pm)", "Afternoon (2pm–6pm)", "Evening (after 6pm)", "Any time"],
    whatsapp: "I consent to being contacted on WhatsApp to arrange the initial conversation.",
    consent: ["I consent to my personal data being processed for recruitment purposes, in accordance with the ", "Privacy Policy (in Portuguese)", ". *"],
    error: "The application could not be sent. Please check your details and try again.",
    sending: "Sending...",
    submit: "I'd like to be contacted",
    disclaimer: "By submitting this form, you are simply expressing interest in finding out more about the opportunity. We will contact you for an initial conversation."
  },
  faq: {
    eyebrow: "FAQ",
    title: "Frequently asked questions",
    items: [
      ["Do I need experience in real estate?", "No. We place greater value on profile, attitude, willingness to learn and the ability to grow."],
      ["Will I receive training?", "Yes. Onboarding is based on support, practical guidance and additional training."],
      ["Is this opportunity for everyone?", "No. It is a demanding activity that carries responsibility. It makes most sense for ambitious, consistent people who enjoy working with others."],
      ["Will I be on my own at the start?", "No. One of the strengths of the opportunity is the close support provided."],
      ["What do you look for in a candidate?", "Ambition, commitment, ability to learn, responsibility, communication and a genuine desire to build a new career."],
      ["I want to change field, but I still have doubts. Does it make sense to talk to you?", "Yes. Very often, the right first step is simply a clear conversation with no commitment."]
    ]
  },
  diagram: {
    title: ["What makes the difference is not just training.", "It's having someone by your side to apply what you learn."],
    training: ["Training", "builds knowledge"],
    support: ["Support", "turns it into results"]
  },
  final: {
    title: "Maybe you don't need another job. Maybe you need a new direction.",
    body: "If you're ambitious, keen to learn and feel it's time to build a new chapter in your career, start with a conversation.",
    note: "Limited places, so we can support each person closely."
  }
};

export default recruitment;
