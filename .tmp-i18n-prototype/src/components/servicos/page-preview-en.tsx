// Generated partial preview; source and drafts are validated at build time.

import { Fragment } from "react";
import Image from "next/image";
import Link from "next/link";
import "../../app/(pt)/servicos/servicos.css";
import { ServicosScrollEffects } from "@/components/servicos/scroll-effects";
import { VideoLightboxProvider, VideoCard, CaseFilmButton } from "@/components/servicos/video-lightbox";
import { ServicosContactForm } from "@/components/servicos/contact-form";



const metrics = [
  { value: 8, suffix: " in 10", label: "Listings sold", note: "Of the properties we take on, 8 in 10 end up sold. Last 12 months." },
  { value: 62, suffix: " days", label: "Time to accepted offer", note: "Median over the last 24 months, from listing to accepted offer." },
  { value: 3, suffix: "", label: "Viewings to close", note: "Average per property, across the 2026 deeds. The 3D virtual tour screens buyers before the in-person viewing." },
  { value: 0, suffix: "", label: "Failed deeds", note: "Legal and documentary support from start to finish of the process." }
];

const steps = [
  { title: "Expectations Analysis", text: "We listen to you first: target price, urgency, financial commitments and your specific situation. The strategy is built around you.", icon: <><path d="M21 12a8 8 0 0 1-11.7 7.1L4 20.5l1.4-5A8 8 0 1 1 21 12Z" /><path d="M9 12h.01M12 12h.01M15 12h.01" /></> },
  { title: "Market Study", text: "Recent transactions, direct competition, area trends and local knowledge. We arrive at a fair price, and we defend it with data.", icon: <><path d="M4 4v16h16" /><path d="M8 20v-6M12.5 20v-10M17 20v-4" /><path d="m7 11 4-4 3 2.5 5-4.5" /></> },
  { title: "Documentation Review", text: "Caderneta predial, land registry record, usage licence and energy certificate. We resolve outstanding issues before going to market, not at the notary's door.", icon: <><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8Z" /><path d="M14 3v5h5" /><path d="m9 14.5 2 2 4-4" /></> },
  { title: "Marketing", text: "Professional photography and video, 3D virtual tour, paid campaigns, national and international property portals and a shop-window display on Avenida Marginal.", icon: <><path d="M4 10v4a1 1 0 0 0 1 1h2l5 4V5L7 9H5a1 1 0 0 0-1 1Z" /><path d="M16.5 8.5a5 5 0 0 1 0 7M19.5 6a9 9 0 0 1 0 12" /></> },
  { title: "Buyer Qualification", text: "Before any viewing, we verify motivation, budget, financing needs and decision timeframe. Fewer viewings, higher quality.", icon: <><path d="M11 10.5a3.2 3.2 0 1 0 0-6.4 3.2 3.2 0 0 0 0 6.4Z" /><path d="M4.2 19.5a6.9 6.9 0 0 1 10.4-5.9" /><path d="m14.5 18 2 2 4-4.3" /></> },
  { title: "Offer Negotiation", text: "Each offer is analysed and presented with context. We do not give way under pressure; we only concede when the data justifies it.", icon: <><path d="M12 4.5V20M8.5 20h7M4 8.5h16" /><path d="M4 8.5v3.9M20 8.5v3.9" /><path d="M1.6 12.4h4.8a2.4 2.4 0 0 1-4.8 0ZM17.6 12.4h4.8a2.4 2.4 0 0 1-4.8 0Z" /></> },
  { title: "Preparing for Completion", text: "CPCV, financing, IMT and coordination with lawyers, banks, solicitors and notary offices. No last-minute surprises.", icon: <><path d="M3.5 10h17M4 10 12 4.5 20 10" /><path d="M6.5 10v8M10 10v8M14 10v8M17.5 10v8" /><path d="M3 21h18" /></> },
  { title: "Completion", text: "We see the process through to the end. You receive the proceeds of your sale securely, transparently and in the shortest time possible.", icon: <><path d="M6 3h8.5L19 7.5V20a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Z" /><path d="M14.5 3v4.5H19" /><path d="M12 14.2a2.2 2.2 0 1 0 0-4.4 2.2 2.2 0 0 0 0 4.4Z" /><path d="m10.5 13.8-.5 3.7 2-1.1 2 1.1-.5-3.7" /></> },
  { title: "After-Sales Support", text: "Our relationship does not end at the signing. We help transfer the water, electricity, gas and telecommunications contracts and recommend trusted companies for removals, cleaning and renovation works. We remain available for whatever you need.", icon: <><path d="M3.5 10.6 12 4l8.5 6.6V20a1 1 0 0 1-1 1h-15a1 1 0 0 1-1-1Z" /><path d="M12 18.2s-2.7-1.7-2.7-3.5a1.65 1.65 0 0 1 2.7-1.25 1.65 1.65 0 0 1 2.7 1.25c0 1.8-2.7 3.5-2.7 3.5Z" /></> }
];

const pillars = [
  { icon: <path d="M12 3v3M5.6 5.6l2.1 2.1M3 12h3M18 12h3M16.3 7.7l2.1-2.1M9 17h6M10 21h4M8.5 17a5.5 5.5 0 1 1 7 0" />, title: "Storytelling with AI", text: "We bring the potential of your property to life: the garden with a pool on a summer afternoon, the terrace at the end of the day with the sun setting over the sea. The buyer does not see rooms; they imagine their life there.", tag: "Imagine before you visit" },
  { icon: <><rect x="2.5" y="6" width="13" height="12" rx="2.5" /><path d="M15.5 10.5 21.5 7v10l-6-3.5z" /></>, title: "Mini-Films with Consultants", text: "The consultant presents the property on video and shows the surroundings: access, shops, proximity to the sea. Subtitled in Portuguese, English and French, for Instagram, Facebook, YouTube, TikTok and LinkedIn.", tag: "Face and trust" },
  { icon: <><path d="M3 11v2a1 1 0 0 0 1 1h2.5L13 18.5v-13L6.5 10H4a1 1 0 0 0-1 1z" /><path d="M17 9.2a4 4 0 0 1 0 5.6M19.6 6.6a7.5 7.5 0 0 1 0 10.8" /></>, title: "Paid Campaigns on Social Media", text: "Advertising targeted by location, age, interests and search behaviour. Real investment to put your property in front of those with a genuine intention to buy.", tag: "Targeted reach" },
  { icon: <path d="m12 3 2.6 5.6 6.1.8-4.5 4.2 1.2 6-5.4-3-5.4 3 1.2-6L3.3 9.4l6.1-.8z" />, title: "Featured on Idealista", text: "We position your property in the top spots of the country's largest portal. In the first positions, you receive enquiries; on the fourth page, you receive silence.", tag: "Top positions" }
];

const flowSteps = [
  ["Profile Matching", "The AI analyses the entire portfolio and identifies the clients whose preferences match your property. In minutes, not days."],
  ["Proactive Contact", "Hundreds of buyers contacted simultaneously, in a personalised and prioritised way, with none left unanswered."],
  ["Final Qualification by the Consultant", "Those who show genuine interest are passed to the consultant, who validates motivation, budget and timeline before arranging the viewing."]
];

const vsteps = [
  ["Identifying the Potential", "Before filming, we analyse your property and identify the strengths that will resonate with the right buyer. A garden becomes a family afternoon. A terrace, a moment of peace at the end of the day. A spacious living room, a family gathered together."],
  ["Producing the Mini-Film", "The consultant presents the property on video, in the first person. Artificial Intelligence completes the scenes of everyday life: a pool in the garden, a barbecue at the weekend, someone reading on the terrace late in the afternoon. Content with immediate emotional impact, which few are yet producing in Portugal."],
  ["Paid Campaign on Social Media", "Instagram, Facebook, YouTube, TikTok and LinkedIn. Paid, targeted campaigns that reach thousands of potential buyers, including those who were not even looking for a home. The more people see your property, the easier it is to achieve the value you have in mind."]
];

const cases = [
  { ref: "FH2560", title: "T1 Apartment in a Prime Location · Figueira da Foz", badge: "sold", badgeLabel: "✓ Sold", metrics: [["121", "leads generated", true], ["8", "days until offer accepted", true], ["1", "in-person viewing", false], ["0%", "negotiation · sold at asking price", false]], neverPortals: true, note: "A single in-person viewing was enough to generate the offer.", videoId: "d2JKQDHVWlA", filmLabel: "The campaign that sold this property" },
  { ref: "FH2562", title: "Apartment · Holiday Opportunity", badge: "sold", badgeLabel: "✓ Sold", metrics: [["193", "leads generated", true], ["15", "days until offer accepted", true], ["1", "in-person viewing", false], ["-9,4%", "negotiation against advertised value", false]], neverPortals: true, note: "193 leads and a single in-person viewing were enough to close within 15 days.", videoId: "Zlvdk9bXINo", filmLabel: "The campaign that sold this property" },
  { ref: "FH2520", title: "T4 Floor of a House with Garage and Annex", badge: "sold", badgeLabel: "Reserved", metrics: [["350", "leads generated", true], ["92", "days until offer accepted", true], ["3", "in-person viewings", false], ["-5,5%", "negotiation against advertised value", false]], neverPortals: false, note: "A more complex property — nevertheless, negotiation below the market average, which ranges between 3% and 10%.", videoId: "OxEWkBn9_MA", filmLabel: "The campaign that led to the reservation" },
  { ref: "FH2550", title: "Renovated T3 with Garage · Praia de Buarcos", badge: "live", badgeLabel: "Live campaign", metrics: [["691", "leads generated", true], ["49", "campaign days", true], ["6", "in-person visits", false, true]], neverPortals: false, note: "In pre-sale stage on social media, before listing on the property portals.", videoId: "BKgx7KK7Eaw", filmLabel: "The campaign currently live" },
  { ref: "FH2573", title: "T2 Sea View · Luxury Condominium · Beachfront", badge: "live", badgeLabel: "Live campaign", metrics: [["344", "leads generated", true], ["34", "campaign days", true], ["420.000 €", "asking price", false, true]], neverPortals: false, note: "Luxury property — 344 qualified leads in 34 days, in exclusive pre-sale.", videoId: "zFIIaplJ3Pc", filmLabel: "The campaign currently live" },
  { ref: "FH2578", title: "T2 in Figueira da Foz City Centre · Move-in Ready", badge: "live", badgeLabel: "Live campaign", metrics: [["276", "leads generated", true], ["27", "campaign days", true], ["2", "in-person visits", false, true]], neverPortals: false, note: "In buyer qualification stage before listing on the property portals.", videoId: "H4rUsvUGo5g", filmLabel: "The campaign currently live" }
] as const;

const videos = [
  { id: "EMpiceuEeOw", ref: "FH2581", title: "T5 House with Independent Studio · Quinta da Borloteira" },
  { id: "OOFDXHvgfdY", ref: "FH2283DN", title: "Bellevue · Shops and Offices in Bairro Novo" },
  { id: "CH1rrammR68", ref: "FH2572", title: "T4 in the City with Garage · Excellent Condition" },
  { id: "aG-n_M70cq4", ref: "FH2571", title: "T2 with Terrace in the City Centre · Move-in Ready" },
  { id: "zFzWfBXrERg", ref: "FH2450B", title: "Renovated T2+T2 House · 100 m from Buarcos Beach" },
  { id: "LMtjiYwZG8A", ref: "FH2580", title: "New T3 to Let · Buarcos", flag: "Reserved" }
] as const;

// Bandeiras como imagens WebP de <1KB em public/servicos/flags/<iso2>.webp (de flagcdn.com).
// Antes eram emoji com a fonte Noto Color Emoji (~900KiB no caminho crítico: FCP 5,9s e
// LCP 7,0s no PageSpeed mobile, 2026-10-09).
function Flag({ code, name }: { code: string; name?: string }) {
  return <Image src={`/servicos/flags/${code}.webp`} alt="" width={24} height={16} title={name} />;
}

const countries = [
  { flags: ["pt"], name: "Portugal", portals: ["Figueira Home", "Supercasa", "Idealista", "Imovirtual", "Casas na Web", "Net Anúncio", "Mitula", "OLX"] },
  { flags: ["gb"], name: "United Kingdom", portals: ["propertiesinportugal.uk", "Zoopla", "Primelocation"], soon: "Rightmove — under review" },
  { flags: ["fr"], name: "France", portals: ["immobilierportugal.fr", "Propriétés Le Figaro"] },
  { flags: ["de", "at"], name: "Germany / Austria", portals: ["Immowelt", "Immonet"] },
  { flags: ["us"], name: "United States", portals: ["Realtor.com"] },
  { flags: ["br"], name: "Brazil", portals: ["portugalcasas.com.br"] }
] as const;

const properstarFlags = [
  ["Belgium", "be"], ["Netherlands", "nl"], ["Switzerland", "ch"], ["Poland", "pl"], ["Romania", "ro"], ["Greece", "gr"],
  ["Cyprus", "cy"], ["Sweden", "se"], ["Denmark", "dk"], ["Luxembourg", "lu"], ["Canada", "ca"], ["Mexico", "mx"],
  ["China", "cn"], ["India", "in"], ["Japan", "jp"], ["Singapore", "sg"], ["Malaysia", "my"], ["United Arab Emirates", "ae"],
  ["Qatar", "qa"], ["Hong Kong", "hk"], ["Philippines", "ph"], ["Australia", "au"], ["New Zealand", "nz"], ["South Africa", "za"], ["Mauritius", "mu"]
] as const;

const techCards = [
  { icon: <><path d="M3.5 8.5 12 4l8.5 4.5v7L12 20l-8.5-4.5z" /><path d="M12 12v8M3.5 8.5 12 12l8.5-3.5" /></>, title: "3D Virtual Tour", text: "Buyers can explore your property at any time, from anywhere in the world, and can measure spaces in the virtual environment to check whether furniture will fit, before even visiting." },
  { icon: <><circle cx="6" cy="7" r="2.5" /><circle cx="18" cy="17" r="2.5" /><path d="M8.5 7H13a3.5 3.5 0 0 1 3.5 3.5V15M15.5 17H11a3.5 3.5 0 0 1-3.5-3.5V9.5" /></>, title: "AI Matching", text: "Automatic cross-referencing between your property's features and the preferences of every buyer on our books. The right buyer may already be in our database." },
  { icon: <><rect x="4" y="7" width="16" height="12" rx="3.5" /><path d="M12 3v4M9 12v2M15 12v2M9.5 16.5h5" /></>, title: "AI Qualification", text: "Automatic screening of enquiries 24/7, in any language, collecting the essential information before contact reaches the consultant. No opportunity lost.", badge: "In development" },
  { icon: <><rect x="3" y="4" width="18" height="16" rx="2.5" /><path d="M3 9h18M7.5 13h4M7.5 16.5h7" /></>, title: "Owner Portal", text: "Everything being done for the property and what it has generated, in real time: campaigns running, enquiries generated, viewings carried out and what visitors have said about the home. No need to phone and ask.", badge: "Coming soon" }
];

const ai247Cards = [
  { icon: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5.2l3.2 2" /></>, title: "Instant Response", text: "The agent instantly answers any question about your property, including its features, price, location and availability for viewing." },
  { icon: <><circle cx="12" cy="12" r="9" /><path d="M3.2 12h17.6M12 3a15 15 0 0 1 0 18a15 15 0 0 1 0-18z" /></>, title: "Any Language", text: "British, French, German or Brazilian buyers receive the same quality of service as a Portuguese client." },
  { icon: <><rect x="3.5" y="5" width="17" height="15.5" rx="2.5" /><path d="M3.5 10h17M8 3v4M16 3v4M9.5 14.6l1.9 1.9 3.4-3.7" /></>, title: "Viewing Scheduling", text: "When the client is viable, the agent schedules the viewing with the consultant, without delay, without waiting and without lost opportunities." },
  { icon: <><circle cx="10.5" cy="10.5" r="6.5" /><path d="m15.5 15.5 5 5" /></>, title: "Proactive Contact", text: "As well as responding, the agent actively contacts hundreds of buyers from our database whose profile matches your property." }
];

const aboutStats = [
  { value: "+300 families", label: "Satisfied clients since 2009" },
  { value: "62 days", label: "Up to the accepted offer, at 97% of the asking price. Medians for the last 24 months" },
  { value: "0 failed deeds", label: "Documentation always in order for completion" }
];

const team = [
  { photo: "sofia-monteiro", role: "Partner and Manager", name: "Sofia Monteiro", bio: "Responsible for case management, documentation and preparation of the deeds." },
  { photo: "miguel-germano", role: "Sales Director", name: "Miguel Germano", bio: "Working in estate agency since 2006, with commercial experience and agency management." },
  { photo: "alexandra-santos", role: "Consultant", name: "Alexandra Santos", bio: "Trained in Communication Design and Audiovisual Production; combines closeness, listening and clear communication." },
  { photo: "giulia-almeida", role: "Audiovisual", name: "Giulia Almeida", bio: "Video editor with experience in audiovisual production for brands and technology projects." },
  { photo: "alexsandra-ferreira", role: "Consultant", name: "Alexsandra Ferreira", bio: "With sales experience, supports each client with transparency, honesty and dedication." },
  { photo: "sandra-silva", role: "Consultant", name: "Sandra Silva", bio: "Property consultant dedicated to simplifying every decision with closeness, trust and transparency." }
] as const;

const precoNums = [
  { value: "97%", label: "Of the asking price achieved", note: "Median over the last 24 months." },
  { value: "62 days", label: "Up to the accepted offer", note: "Median over the last 24 months, from listing to accepted offer." },
  { value: "8 in 10", label: "Listings sold", note: "Last 12 months." }
];

export default function ServicosPage() {
  return (
    <>
      <ServicosScrollEffects />
      <main className="servicos-page" id="top">
        <VideoLightboxProvider locale="en" contentTranslated>

          {/* 1. HERO */}
          <section className="hero">
            <span className="hero__aura" aria-hidden="true" />
            <span className="hero__aura hero__aura--2" aria-hidden="true" />
            <div className="wrap hero__inner">
              <div>
                <span className="eyebrow"><span className="dot" /> <span lang="en">{" Figueira da Foz · Property Brokerage"}</span></span>
                <h1><span lang="en">{"Your Property in the "}</span><em><span lang="en">{"Best Hands"}</span></em></h1>
                <p className="hero__sub"><span lang="en">{"The right strategy to sell well and quickly."}</span></p>
                <div className="hero__actions">
                  <a href="#contacto" className="btn btn--gold"><span lang="en">{"Speak to a consultant"}</span></a>
                  <a href="#resultados" className="btn btn--ghost"><span lang="en">{"See real results"}</span></a>
                </div>
                <a href="#contacto" className="hero__val" data-intent="avaliacao"><span className="hero__val__txt"><span lang="en">{" "}</span><b><span lang="en">{"Want to know the value of your property?"}</span></b><span lang="en">{" "}</span><i><span lang="en">{"Free, no-obligation valuation, provided by someone who follows the Figueira da Foz market every day."}</span></i><span lang="en">{" "}</span></span><span lang="en">{" "}</span><span className="btn btn--gold btn--sm"><span lang="en">{"Request a valuation"}</span></span></a>
                <div className="hero__badges">
                  <div className="hero__badge"><b>97%</b><span><span lang="en">{"Of asking price achieved"}</span></span></div>
                  <div className="hero__badge"><b><span lang="en">{"Since 2009"}</span></b><span><span lang="en">{"Local experience"}</span></span></div>
                  <div className="hero__badge"><b><span lang="en">{"+300 Families"}</span></b><span><span lang="en">{"Have already trusted us"}</span></span></div>
                </div>
              </div>
              <figure className="hero__foto">
                <Image lang="en" src="/servicos/hero-vendido.webp" alt={"A family shaking hands with two Figueira Home consultants at the door of a house, with a Sold sign in the garden"} width={720} height={857} priority />
                <figcaption><span lang="en">{"233 408 130 — cost of a call to a national landline operator."}</span></figcaption>
              </figure>
            </div>
            <div className="scroll-hint" aria-hidden="true"><span><span lang="en">{"Scroll down"}</span></span><i /></div>
          </section>

          {/* 2. MÉTRICAS */}
          <section className="section section--tight">
            <div className="wrap">
              <div className="section-head section-head--center reveal">
                <span className="eyebrow"><span className="dot" /> <span lang="en">{" Results"}</span></span>
                <h2><span lang="en">{"Numbers that speak for themselves"}</span></h2>
                <p className="lead"><span lang="en">{"Real indicators of our activity — what an owner can expect when they entrust their property to Figueira Home."}</span></p>
              </div>
              <div className="metrics">
                {metrics.map((m) => (
                  <article key={m.label} className="metric reveal">
                    <div lang="en" className="metric__value" data-count={m.value} data-suffix={m.suffix}>0</div>
                    <div className="metric__label"><span lang="en">{m.label}</span></div>
                    <p className="metric__note"><span lang="en">{m.note}</span></p>
                  </article>
                ))}
              </div>
            </div>
          </section>

          {/* 3. O NOSSO PROCESSO */}
          <section className="section section--soft" id="processo">
            <div className="wrap">
              <div className="section-head reveal">
                <span className="eyebrow"><span className="dot" /> <span lang="en">{" Our Process"}</span></span>
                <h2><span lang="en">{"Nine stages. Nothing left to chance."}</span></h2>
                <p className="lead"><span lang="en">{"From the first conversation to after-sales, each phase has clear objectives, defined responsibilities and timelines agreed with you."}</span></p>
              </div>
              <div className="steps">
                {steps.map((s, index) => (
                  <article key={s.title} className="step reveal">
                    <div className="step__head">
                      <div className="step__num">{String(index + 1).padStart(2, "0")}</div>
                      <span className="step__ico" aria-hidden="true"><svg viewBox="0 0 24 24">{s.icon}</svg></span>
                    </div>
                    <h3><span lang="en">{s.title}</span></h3>
                    <p><span lang="en">{s.text}</span></p>
                  </article>
                ))}
              </div>
            </div>
          </section>

          {/* 4. DIVULGAÇÃO EM DETALHE */}
          <section className="section dark" id="divulgacao">
            <div className="wrap">
              <div className="section-head reveal">
                <span className="eyebrow"><span className="dot" /> <span lang="en">{" Marketing in Detail"}</span></span>
                <h2><span lang="en">{"Your property seen by those who genuinely want to buy it"}</span></h2>
                <p className="lead"><span lang="en">{"Publishing alone is not enough. We build a narrative around your property and take it, with paid investment and technology, to the right buyer profile."}</span></p>
              </div>
              <div className="pillars">
                {pillars.map((p) => (
                  <article key={p.title} className="pillar reveal">
                    <div className="pillar__icon" aria-hidden="true"><svg viewBox="0 0 24 24">{p.icon}</svg></div>
                    <h3><span lang="en">{p.title}</span></h3>
                    <p><span lang="en">{p.text}</span></p>
                    <span className="tag"><span lang="en">{p.tag}</span></span>
                  </article>
                ))}
              </div>

              <div className="ai-block reveal">
                <div className="ai-block__head">
                  <span className="eyebrow"><span className="dot" /> <span lang="en">{" Active Database"}</span></span>
                  <h3><span lang="en">{"An AI agent that contacts hundreds of buyers simultaneously"}</span></h3>
                  <p><span lang="en">{"As soon as your property enters our portfolio, our AI cross-references the entire database of buyers and investors and contacts, within minutes, every compatible profile — even before publication on the property portals."}</span></p>
                </div>
                <div className="flow">
                  {flowSteps.map(([title, text], index) => (
                    <Fragment key={title}>
                      <div className="flow__step reveal">
                        <div className="flow__n">{index + 1}</div>
                        <h4><span lang="en">{title}</span></h4>
                        <p><span lang="en">{text}</span></p>
                      </div>
                      {index < flowSteps.length - 1 && <div className="flow__arrow" aria-hidden="true">→</div>}
                    </Fragment>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* 5. A DIFERENÇA */}
          <section className="section" id="diferenca">
            <div className="wrap">
              <div className="manifesto">
                <div className="reveal">
                  <span className="eyebrow"><span className="dot" /> <span lang="en">{" The Difference"}</span></span>
                  <p className="manifesto__quote"><span lang="en">{"Simple photos of the property on the portals or a short film with the consultant telling the story of what it is like to live there — which has more impact?"}</span></p>
                </div>
                <div className="manifesto__text reveal">
                  <p><span lang="en">{"The answer is simple: people "}</span><strong><span lang="en">{"connect with people"}</span></strong><span lang="en">{", not with photographs. When the consultant appears on video, they present the property with emotion and detail, and Artificial Intelligence transforms the space into realistic scenes of everyday life — the impact is unmatched."}</span></p>
                  <p><span lang="en">{"This is "}</span><strong><span lang="en">{"active marketing"}</span></strong><span lang="en">{". Your property reaches people who weren't even looking — but who, on watching the video, immediately picture themselves living there. This is how more offers and better sale values arise."}</span></p>
                  <span className="manifesto__hl"><span lang="en">{"Many of our properties are sold at this stage, without ever reaching the portals."}</span></span>
                </div>
              </div>
              <div className="vsteps">
                {vsteps.map(([title, text], index) => (
                  <article key={title} className="vstep reveal">
                    <div className="vstep__n">{String(index + 1).padStart(2, "0")}</div>
                    <h3><span lang="en">{title}</span></h3>
                    <p><span lang="en">{text}</span></p>
                  </article>
                ))}
              </div>
            </div>
          </section>

          {/* 6. RESULTADOS REAIS */}
          <section className="section section--soft" id="resultados">
            <div className="wrap">
              <div className="section-head section-head--center reveal">
                <span className="eyebrow"><span className="dot" /> <span lang="en">{" Real Results"}</span></span>
                <h2><span lang="en">{"What we are achieving — in real figures"}</span></h2>
                <p className="lead"><span lang="en">{"Data from 2026 deeds of sale. Every property, every deal — with results that speak for themselves."}</span></p>
              </div>

              <h3 className="leadbar__t"><span lang="en">{"How the buyer arrived"}</span></h3>
              <div className="leadbar reveal">
                <div className="leadbar__item">
                  <div className="leadbar__v" data-count="40" data-suffix="%">0</div>
                  <div className="leadbar__l"><span lang="en">{"Buyers from social media"}</span></div>
                  <div className="leadbar__c"><span lang="en">{"campaigns and our own website"}</span></div>
                </div>
                <div className="leadbar__item">
                  <div className="leadbar__v" data-count="40" data-suffix="%">0</div>
                  <div className="leadbar__l"><span lang="en">{"Buyers from the agency"}</span></div>
                  <div className="leadbar__c"><span lang="en">{"enquiries that come to the agency"}</span></div>
                </div>
                <div className="leadbar__item">
                  <div className="leadbar__v" data-count="20" data-suffix="%">0</div>
                  <div className="leadbar__l"><span lang="en">{"Walk-ins"}</span></div>
                  <div className="leadbar__c"><span lang="en">{"those who walk through the door"}</span></div>
                </div>
                <div className="leadbar__item">
                  <div className="leadbar__v" data-count="20" data-suffix="%">0</div>
                  <div className="leadbar__l"><span lang="en">{"Sold without portal contacts"}</span></div>
                  <div className="leadbar__c"><span lang="en">{"no contact came from a portal"}</span></div>
                </div>
              </div>

              <div className="cases">
                {cases.map((c) => (
                  <article key={c.ref} className="case reveal">
                    <div className="case__head">
                      <div className="case__ref">{c.ref}</div>
                      <div className="case__title"><span lang="en">{c.title}</span></div>
                      <span className={`case__badge case__badge--${c.badge}`}><span lang="en">{c.badgeLabel}</span></span>
                    </div>
                    <div className="case__body">
                      <div className="case__metrics">
                        {c.metrics.map(([v, l, hl, wide]) => (
                          <div key={l} className={`cm${hl ? " cm--hl" : ""}${wide ? " cm--wide" : ""}`}><div className="cm__v">{v}</div><div className="cm__l"><span lang="en">{l}</span></div></div>
                        ))}
                      </div>
                      {c.neverPortals && <div className="case__flag"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12.5 9 17.5 20 6.5" /></svg><span><span lang="en">{"The property never reached the portals"}</span></span></div>}
                      <p className="case__note"><span lang="en">{c.note}</span></p>
                      <CaseFilmButton id={c.videoId} reference={c.ref} label={c.filmLabel} />
                    </div>
                  </article>
                ))}
              </div>

              <div className="section-head section-head--center reveal videos-head">
                <span className="eyebrow"><span className="dot" /> <span lang="en">{" More Mini-Films"}</span></span>
                <h2><span lang="en">{"Other campaigns live now"}</span></h2>
                <p className="lead"><span lang="en">{"Each property has its own mini-film, recorded by the consultant who handles it. Press any one to watch. These are campaigns running right now."}</span></p>
              </div>
              <div className="videos">
                {videos.map((v) => <VideoCard key={v.ref} id={v.id} reference={v.ref} title={v.title} flag={"flag" in v ? v.flag : undefined} />)}
              </div>
            </div>
          </section>

          {/* 7. DUAS FASES */}
          <section className="section" id="fases">
            <div className="wrap">
              <div className="section-head reveal">
                <span className="eyebrow"><span className="dot" /> <span lang="en">{" Two-Phase Strategy"}</span></span>
                <h2><span lang="en">{"Two phases, one strategy, always with you in mind"}</span></h2>
                <p className="lead"><span lang="en">{"If your property sells during the social media phase, excellent. If not, we move on to the second phase, with the same quality and rigour."}</span></p>
              </div>
              <div className="phases">
                <article className="phase reveal">
                  <div className="phase__head">
                    <div className="phase__n">1</div>
                    <div><div className="phase__t"><span lang="en">{"Pre-Sale on Social Media"}</span></div><div className="phase__s"><span lang="en">{"Before Listing on Any Portal"}</span></div></div>
                  </div>
                  <ul className="phase__list">
                    <li><span lang="en">{"Analysis of potential and production of the mini-film with consultant and AI"}</span></li>
                    <li><span lang="en">{"Paid campaign on Instagram, Facebook, YouTube, TikTok and LinkedIn"}</span></li>
                    <li><span lang="en">{"AI agent actively contacting buyers from the database"}</span></li>
                    <li><span lang="en">{"Lead qualification and visit scheduling by the consultants"}</span></li>
                    <li><span lang="en">{"Exclusivity message — “Be the first to visit”"}</span></li>
                  </ul>
                </article>
                <article className="phase phase--2 reveal">
                  <div className="phase__head">
                    <div className="phase__n">2</div>
                    <div><div className="phase__t"><span lang="en">{"Open Market on the Portals"}</span></div><div className="phase__s"><span lang="en">{"If Required — With Guaranteed Prominence"}</span></div></div>
                  </div>
                  <ul className="phase__list">
                    <li><span lang="en">{"Publication in 33 countries and on more than 70 national and international portals"}</span></li>
                    <li><span lang="en">{"Top placement on Idealista — we pay so that it is seen first"}</span></li>
                    <li><span lang="en">{"Local flyers distributed in the area — the buyer often lives just two streets away"}</span></li>
                    <li><span lang="en">{"QR Code sign — point your phone and speak to our AI agent straight away"}</span></li>
                    <li><span lang="en">{"3D virtual tour available — the buyer can walk through the property before visiting"}</span></li>
                    <li><span lang="en">{"24/7 AI agent in any language — answers questions on the spot and, if there is genuine interest, refers the buyer to a consultant"}</span></li>
                  </ul>
                </article>
              </div>
            </div>
          </section>

          {/* 8. PRESENÇA INTERNACIONAL */}
          <section className="section section--soft" id="internacional">
            <div className="wrap">
              <div className="section-head section-head--center reveal">
                <span className="eyebrow"><span className="dot" /> <span lang="en">{" International Presence"}</span></span>
                <h2><span lang="en">{"Your property published in 33 countries"}</span></h2>
                <p className="lead"><span lang="en">{"Named portals, confirmed across the main buyer markets for Portuguese property, and 27 more countries through the global Properstar network."}</span></p>
              </div>

              <div className="intl-banner reveal">
                <div className="intl-banner__item"><b>33</b><span><span lang="en">{"Countries"}</span></span></div>
                <div className="intl-banner__item"><b>40+</b><span><span lang="en">{"Portals"}</span></span></div>
                <div className="intl-banner__item"><b>3</b><span><span lang="en">{"Languages in Campaigns"}</span></span></div>
                <div className="intl-banner__item"><b>24/7</b><span><span lang="en">{"Virtual Tour"}</span></span></div>
              </div>

              <div className="countries">
                {countries.map((c) => (
                  <article key={c.name} className="country reveal">
                    <div className="country__head">{c.flags.map((f) => <span key={f} className="country__flag"><Flag code={f} /></span>)}<span className="country__name"><span lang="en">{c.name}</span></span></div>
                    <ul className="portals">
                      {c.portals.map((p) => <li key={p}>{p}</li>)}
                      {"soon" in c && c.soon && <li className="is-soon"><span lang="en">{c.soon}</span></li>}
                    </ul>
                  </article>
                ))}

                <article className="country country--wide reveal">
                  <div className="country__head"><span className="country__flag"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" /></svg></span><span className="country__name"><span lang="en">{"27 More Countries via Properstar Global"}</span></span></div>
                  <p style={{ fontSize: ".89rem", color: "var(--muted-fg)", margin: 0 }}><span lang="en">{"A single listing, distributed automatically through the partner portals of the international Properstar network."}</span></p>
                  <div lang="en" className="flags" role="img" aria-label={"Flags of the countries in the Properstar Global network"}>
                    {properstarFlags.map(([name, code]) => <span key={name}><Flag code={code} name={name} /></span>)}
                  </div>
                  <div className="premium">
                    <span className="premium__label"><span lang="en">{"Global Premium Portals"}</span></span>
                    <div className="premium__items"><span>Luxury Estate</span><span>Property Portal</span></div>
                  </div>
                </article>
              </div>
            </div>
          </section>

          {/* 9. TECNOLOGIA */}
          <section className="section" id="tecnologia">
            <div className="wrap">
              <div className="section-head reveal">
                <span className="eyebrow"><span className="dot" /> <span lang="en">{" Technology"}</span></span>
                <h2><span lang="en">{"Tools working for you, 24 hours a day"}</span></h2>
                <p className="lead"><span lang="en">{"We invest in technology for one simple reason: to sell faster, with less hassle for you and with better-prepared buyers."}</span></p>
              </div>
              <div className="tech">
                {techCards.map((t) => (
                  <article key={t.title} className="tech__card reveal">
                    {t.badge && <span className="badge-soon"><span lang="en">{t.badge}</span></span>}
                    <div className="tech__icon" aria-hidden="true"><svg viewBox="0 0 24 24">{t.icon}</svg></div>
                    <h3><span lang="en">{t.title}</span></h3>
                    <p><span lang="en">{t.text}</span></p>
                  </article>
                ))}
              </div>
            </div>
          </section>

          {/* 10. AGENTE DE IA 24/7 */}
          <section className="section dark" id="ia-247">
            <div className="wrap">
              <div className="ai247">
                <div className="reveal">
                  <span className="eyebrow"><span className="dot" /> <span lang="en">{" Always Available"}</span></span>
                  <h2><span lang="en">{"At 4 a.m. or 4 p.m., you never lose a client"}</span></h2>
                  <p className="lead" style={{ marginTop: 18 }}><span lang="en">{"No enquiry goes unanswered. No client is lost for lack of availability. Our AI agent is always present, in any language, at any hour."}</span></p>
                </div>
                <div className="ai247__cards">
                  {ai247Cards.map((c) => (
                    <article key={c.title} className="ai247__card reveal">
                      <span className="ai247__ico" aria-hidden="true"><svg viewBox="0 0 24 24">{c.icon}</svg></span>
                      <div><h3><span lang="en">{c.title}</span></h3><p>{c.text}</p></div>
                    </article>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* 11. A NOSSA GARANTIA */}
          <section className="section guarantee" id="garantia">
            <div className="wrap guarantee__inner reveal">
              <div className="guarantee__seal" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M12 2.5 4.5 6v6.2c0 4.6 3.2 7.9 7.5 9.3 4.3-1.4 7.5-4.7 7.5-9.3V6z" /><path d="m8.8 12.2 2.2 2.2 4.3-4.6" /></svg></div>
              <span className="eyebrow"><span className="dot" /> <span lang="en">{" Our Guarantee"}</span></span>
              <h2><span lang="en">{"We commit in writing"}</span></h2>
              <p className="guarantee__text"><span lang="en">{"If any point of the agreed marketing plan is not delivered, you have the right to terminate the estate agency contract. No penalties, no argument."}</span></p>
              <p className="guarantee__quote"><span lang="en">{"Do not choose an agency for the brand it represents, but for the service it offers."}</span></p>
            </div>
          </section>

          {/* 12. QUEM SOMOS */}
          <section className="section section--soft" id="quem-somos">
            <div className="wrap">
              <div className="about">
                <div className="reveal">
                  <span className="eyebrow"><span className="dot" /> <span lang="en">{" About Us"}</span></span>
                  <h2><span lang="en">{"Local property agency, with a modern outlook"}</span></h2>
                  <p className="lead" style={{ marginTop: 18 }}><span lang="en">{"Figueira Home was founded in 2009 and is a local team, licensed by the IMPIC with AMI 7968, handling the buying, selling and letting of properties and, shortly, credit brokerage too. What sets us apart is how we do it: mini films and professional photography for every property, and artificial intelligence where it does the job best, such as enhancing images, preparing presentations, reading the market and responding quickly to enquiries."}</span></p>
                  <p className="lead"><span lang="en">{"We are among the first to adopt each new tool, but we only keep the ones that translate into a better service. And there is one line we do not cross: "}</span><b><span lang="en">{"a deal is only good if it serves both parties"}</span></b><span lang="en">{", the buyer and the seller. We would rather lose a deal than create a problem for a client."}</span></p>
                  <div className="about__stats">
                    {aboutStats.map((s) => (
                      <div key={s.value} className="about__stat"><b><span lang="en">{s.value}</span></b><span><span lang="en">{s.label}</span></span></div>
                    ))}
                  </div>
                </div>
                <div className="reveal">
                  <h3 className="team__title"><span lang="en">{"A team that knows your next step"}</span></h3>
                  <div className="team">
                    {team.map((t) => (
                      <article key={t.name} className="team__card">
                        <Image className="team__photo" src={`/servicos/team-${t.photo}.webp`} alt="" width={84} height={84} />
                        <div className="team__role"><span lang="en">{t.role}</span></div>
                        <div className="team__name">{t.name}</div>
                        <p className="team__bio"><span lang="en">{t.bio}</span></p>
                      </article>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 13. O PREÇO CERTO */}
          <section className="section dark" id="preco">
            <div className="wrap">
              <div className="section-head reveal" style={{ maxWidth: 820 }}>
                <span className="eyebrow"><span className="dot" /> <span lang="en">{" Before You Choose"}</span></span>
                <h2><span lang="en">{"The highest value you are promised is not the value someone will pay"}</span></h2>
                <p className="preco__quote"><span lang="en">{"The agency makes the promise. The buyer pays, and the buyer has never heard the promise."}</span></p>
              </div>

              <div className="preco__grid">
                <div className="preco__txt reveal">
                  <p><span lang="en">{"Some agencies present a value above the market to win the instruction, and then spend months bringing you offers well below it. Meanwhile your property loses what is most valuable about it: its novelty. By the time the price is finally reduced, everyone has already seen it as overpriced."}</span></p>
                  <p><span lang="en">{"We tell you the value the data supports, even when it is not what you would like to hear. "}</span><b><span lang="en">{"We set the right price from the outset, so that we do not have to reduce it at the end"}</span></b><span lang="en">{", and that is why our negotiations conclude close to the asking price, and swiftly."}</span></p>
                </div>

                <figure className="preco__foto reveal">
                  <Image lang="en" src="/servicos/preco-negociacao.webp" alt={"A seller says she wants to sell for 350,000 euros, a consultant proposes listing at 380,000 euros to leave room for negotiation, and the buyer replies that the bank valued the house at 290,000 euros."} width={760} height={760} /><div className="preco__translation" lang="en"><p><b>Seller:</b> “I want to sell for €350,000.”</p><p><b>Consultant:</b> “I suggest €380,000 to allow room for negotiation.”</p><p><b>Buyer:</b> “The bank valued the house at €290,000.”</p></div>
                  <figcaption><span lang="en">{"The price the agency agrees to advertise is not the price the buyer agrees to pay."}</span></figcaption>
                </figure>
              </div>

              <div className="preco__nums">
                {precoNums.map((n) => (
                  <article key={n.label} className="pnum reveal">
                    <div className="pnum__v"><span lang="en">{n.value}</span></div>
                    <div className="pnum__l"><span lang="en">{n.label}</span></div>
                    <p className="pnum__n"><span lang="en">{n.note}</span></p>
                  </article>
                ))}
              </div>
            </div>
          </section>

          {/* 14. FORMULÁRIO */}
          <section className="section contact" id="contacto">
            <div className="wrap">
              <div className="contact__grid">
                <div className="reveal">
                  <span className="eyebrow"><span className="dot" /> <span lang="en">{" Get in Touch"}</span></span>
                  <h2><span lang="en">{"Want to know what your property is worth?"}</span></h2>
                  <p className="lead" style={{ marginTop: 18 }}><span lang="en">{"Leave your details and a consultant will get in touch to arrange an expectations review meeting, with no obligation and at no cost."}</span></p>
                  <ul className="contact__list">
                    {["A well-founded market study of your property", "A marketing plan with defined actions and dates", "A review of the documentation before going to market", "A dedicated consultant from start to finish, right through to the deed"].map((item) => (
                      <li key={item}><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="m8.8 12.2 2.2 2.2 4.3-4.6" /></svg><span><span lang="en">{item}</span></span></li>
                    ))}
                  </ul>
                  <div className="contact__direct">
                    <a href="tel:+351233408130"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a1.5 1.5 0 0 1-1.7 1.5A16.5 16.5 0 0 1 3.5 5.7 1.5 1.5 0 0 1 5 4z" /></svg>233 408 130</a>
                    <a href="mailto:geral@figueirahome.pt"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2.5" /><path d="m3.5 7 8.5 6 8.5-6" /></svg>geral@figueirahome.pt</a>
                    <a href="https://wa.me/351913702002" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.5 11.7a8.5 8.5 0 0 1-12.6 7.5L3.5 20.5l1.4-4.3A8.5 8.5 0 1 1 20.5 11.7z" /><path d="M9 9.2c.3-.7.6-.7.9-.7h.7c.2 0 .5 0 .7.6l.7 1.7c0 .3 0 .5-.2.7l-.4.5c-.2.2-.3.4-.1.7a6 6 0 0 0 2.8 2.4c.3.1.5.1.7-.1l.6-.7c.2-.2.4-.2.6-.1l1.6.8c.3.1.4.3.4.5 0 .8-.6 1.6-1.4 1.8-1.6.4-4-.7-5.6-2.3-1.5-1.6-2.4-3.4-2-4.9z" /></svg>WhatsApp · 913 702 002</a>
                  </div>
                  <p className="contact__custo"><span lang="en">{"233 408 130 — cost of a call to a national landline operator."}</span><br /><span lang="en">{"913 702 002 — cost of a call to the national mobile network."}</span></p>
                </div>
                <div className="reveal">
                  <ServicosContactForm locale="en" />
                </div>
              </div>
            </div>
          </section>
        </VideoLightboxProvider>
      </main>

      {/* RODAPÉ */}
      <div className="servicos-page">
      <footer className="footer">
        <div className="wrap">
          <div className="footer__top">
            <div>
              <Link href="#top" aria-label="Figueira Home"><Image className="footer__logo" src="/logo-figueirahome-2026.webp" alt="Figueira Home" width={190} height={51} style={{ height: 38, width: "auto" }} /></Link>
              <p><span lang="en">{"Since 2009, supporting Figueira da Foz property owners in selling their property, with strategy, technology and transparency from the first contact through to the signing of the deed."}</span></p>
            </div>
            <div>
              <h4><span lang="en">{"Contacts"}</span></h4>
              <div className="footer__contact">
                <a href="tel:+351233408130">233 408 130</a>
                <a href="mailto:geral@figueirahome.pt">geral@figueirahome.pt</a>
              </div>
              <p className="footer__custo"><span lang="en">{"Cost of a call to a national landline operator."}</span></p>
              <p style={{ marginTop: 14 }}><span lang="en">{"Ondaveloz — Mediação Imobiliária, Lda."}</span><br /><span lang="en">{"Av. Brasil 48"}</span><br /><span lang="en">{"3080-353 Figueira da Foz"}</span></p>
            </div>
            <div>
              <h4><span lang="en">{"Navigation"}</span></h4>
              <div className="footer__nav">
                <a href="#processo"><span lang="en">{"Our Process"}</span></a>
                <a href="#divulgacao"><span lang="en">{"Promotion"}</span></a>
                <a href="#resultados"><span lang="en">{"Real Results"}</span></a>
                <a href="#fases"><span lang="en">{"Two Phases"}</span></a>
                <a href="#internacional"><span lang="en">{"International Presence"}</span></a>
                <a href="#ia-247"><span lang="en">{"24/7 AI Agent"}</span></a>
                <a href="#garantia"><span lang="en">{"Our Guarantee"}</span></a>
                <a href="#contacto"><span lang="en">{"Speak to a Consultant"}</span></a>
              </div>
            </div>
          </div>
          <div className="footer__bottom">
            <span>© {new Date().getFullYear()} <span lang="en">{" Figueira Home. All rights reserved."}</span></span>
            <span className="footer__ami"><span lang="en">{"Licença AMI 7968 · IMPIC"}</span></span>
          </div>
        </div>
      </footer>
      </div>
    </>
  );
}
