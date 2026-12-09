/* eslint-disable @typescript-eslint/no-require-imports */
// Generate a review-only preview. The calculator logic remains from the source.
const fs = require('node:fs');
const path = require('node:path');
const inline = require('./extrair-servicos-inline.cjs');
const ts = require('typescript');
process.chdir(path.resolve(__dirname, '../..'));
const source = fs.readFileSync('src/components/recruitment/income-simulator.tsx', 'utf8');
for (const locale of ['en', 'fr']) {
  const draft = JSON.parse(fs.readFileSync(`src/content/site-translations/simulador-inline-${locale}.json`, 'utf8'));
  if (draft.locale !== locale || draft.reviewed !== false || draft.segments?.length !== 9) throw new Error('Invalid simulator draft');
  let code = inline.apply(source, draft, { decodeEntities:true, language:locale });
  const labels = locale === 'en' ? {
    banner:'Testimonial + simulator', cite:'— FigueiraHome consultant', year:'/year', month:'/month',
    range:'Desired annual net income', cold:'Cold calls / day', cmi:'CMI (listings) / month', leads:'Leads / month', visits:'Viewings / month', proposals:'Offers / month', deals:'Deals / year', net:'Net income / year',
    attention:'A note on workload:', hours:'h/week', sustainable:'A sustainable pace in the long term.', demanding:'A demanding pace, but still manageable with good organisation.', intense:'This goal requires intense dedication. It is achievable, but requires full focus and good time management.',
    tableYear:'Year', tableNet:'Net', cta:'I want this opportunity',
  } : {
    banner:'Témoignage + simulateur', cite:'— Consultant(e) FigueiraHome', year:'/an', month:'/mois',
    range:'Revenu net annuel souhaité', cold:'Appels de prospection / jour', cmi:'CMI (mandats) / mois', leads:'Prospects / mois', visits:'Visites / mois', proposals:'Offres / mois', deals:'Transactions / an', net:'Revenu net / an',
    attention:'Attention au rythme :', hours:'h/semaine', sustainable:'Un rythme durable à long terme.', demanding:'Un rythme exigeant, mais encore gérable avec une bonne organisation.', intense:'Cet objectif exige un engagement intense. Il est réalisable, mais demande une concentration totale et une bonne gestion du temps.',
    tableYear:'Année', tableNet:'Net', cta:'Cette opportunité m’intéresse',
  };
  function replaceOnce(before, after) {
    const index = code.indexOf(before);
    if (index < 0 || code.indexOf(before, index + before.length) !== -1) throw new Error(`Unexpected simulator text: ${before}`);
    code = code.slice(0, index) + after + code.slice(index + before.length);
  }
  const span = value => `<span lang="${locale}">{${JSON.stringify(value)}}</span>`;
  for (const [before, after] of [
    ['Testemunho + simulador', labels.banner], ['— Consultor(a) FigueiraHome', labels.cite],
    ['/ano', labels.year], ['/mês', labels.month],
    ['Atenção ao ritmo:', labels.attention], ['h/semana', labels.hours],
    ['Ano</th>', `${labels.tableYear}</th>`], ['Líquido</th>', `${labels.tableNet}</th>`],
    ['Quero esta oportunidade', labels.cta],
  ]) {
    if (before.endsWith('</th>')) replaceOnce(before, span(after.slice(0, -5)) + '</th>');
    else replaceOnce(before, span(after));
  }
  for (const [before, after] of [
    ['Rendimento líquido desejado por ano', labels.range], ['Cold calls / dia', labels.cold],
    ['CMI (angariações) / mês', labels.cmi], ['Leads / mês', labels.leads], ['Visitas / mês', labels.visits],
    ['Propostas / mês', labels.proposals], ['Negócios / ano', labels.deals], ['Rendimento líq. / ano', labels.net],
  ]) replaceOnce(JSON.stringify(before), JSON.stringify(after));
  for (const [before, after] of [
    ['Ritmo sustentável a longo prazo.', labels.sustainable],
    ['Ritmo exigente, mas ainda gerível com boa organização.', labels.demanding],
    ['Este objetivo exige dedicação intensa. É exequível, mas requer foco total e boa gestão do tempo.', labels.intense],
  ]) replaceOnce(JSON.stringify(before), JSON.stringify(after));
  replaceOnce('{hoursNote}', `<span lang="${locale}">{hoursNote}</span>`);
  replaceOnce('<p className="text-xs font-semibold text-[var(--r-muted-fg)]">{label}</p>', `<p lang="${locale}" className="text-xs font-semibold text-[var(--r-muted-fg)]">{label}</p>`);
  replaceOnce(`aria-label=${JSON.stringify(labels.range)}`, `lang="${locale}" aria-label=${JSON.stringify(labels.range)}`);
  if (ts.createSourceFile('simulator.tsx', code, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX).parseDiagnostics.length) throw new Error('Invalid simulator preview');
  code = '// Generated simulator preview; drafts require review.\n' + code;
  const output = `.tmp-i18n-prototype/src/components/recruitment/income-simulator-preview-${locale}.tsx`;
  if (process.argv.includes('--write')) fs.writeFileSync(output, code);
  else if (!fs.existsSync(output) || fs.readFileSync(output, 'utf8') !== code) throw new Error(`Simulator preview ${locale} is stale`);
}
console.log('Partial simulator previews: current');
