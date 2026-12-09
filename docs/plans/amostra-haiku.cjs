// Avaliação pontual: apenas excertos públicos. Não contém dados de formulários.
const fs = require('fs');
const samples = [
['imovel','Moradia T2+T2 renovada a 100m da praia de Buarcos na Figueira da Foz'],
['imovel','Apresentamos-lhe um excelente apartamento T2+2, localizado na prestigiada e procurada zona histórica das muralhas de Buarcos, na Figueira da Foz.'],
['imovel','Possibilidade de transformar em 2 apartamentos: T2 (60 m²) T2+1 (90 m², com sótão)'],
['imovel','Investimento estimado: Compra: 190.000 € Obras: 195.000 € Total: 385.000 € Venda estimada: 500.500 € Rentabilidade estimada: 30%'],
['imovel','Área Útil'],
['servicos','Mediana dos últimos 24 meses, da angariação até à proposta aceite.'],
['servicos','Caderneta, registo, licença de utilização e certificado energético. Resolvemos pendências antes de ir a mercado, não à porta do cartório.'],
['servicos','CPCV, financiamento, IMT e articulação com advogados, bancos, solicitadores e cartórios. Sem surpresas de última hora.'],
['servicos','Dos imóveis que angariamos, 8 em cada 10 acabam vendidos. Últimos 12 meses.'],
['menu','Comprar'], ['menu','Arrendar'], ['formulario','Nome'],
['contacto','Contacte a Figueira Home para comprar, vender, arrendar ou pedir avaliação gratuita.'],
['quiz','Imaginas-te na tua profissão atual daqui a 5 ou 10 anos?'],
['quiz','Se tivesses uma semana difícil ou ouvisses vários “nãos”, como reagias?'],
['quiz','Mantinha o foco, aprendia com a situação e continuava'],
['blog','Tudo o que Você Precisa Saber Sobre Heranças em Portugal'],
['blog','Quando falamos de hereditariedade em Portugal, é essencial saber como funciona. Isso inclui as regras legais e fiscais. Em Portugal, a herança segue regras claras. Elas estão no Código Civil e em regulamentos notariais.'],
['legal','Os cookies necessários ao funcionamento do website podem ser utilizados; os restantes dependem da sua aceitação, quando legalmente exigida.'],
['legal','Pode solicitar acesso, retificação, apagamento, limitação do tratamento, oposição e portabilidade dos seus dados, bem como retirar o consentimento quando esse for o fundamento do tratamento.']
].map(([category,pt],i)=>({id:i+1,category,pt}));
const env = fs.readFileSync('.env.local','utf8');
const match = env.match(/^\s*ANTHROPIC_API_KEY\s*=\s*(.+)\s*$/m);
if (!match) throw new Error('Chave Anthropic não encontrada');
const key = match[1].trim().replace(/^['"]|['"]$/g,'');
async function run() {
  const contextual = process.argv.includes('--contexto');
  const retry = process.argv.includes('--correcao');
  const selected = retry ? samples.filter(x => [1,2,3,8,16,19].includes(x.id)) : samples;
  const result = {model:'claude-haiku-5-5', samples:selected, runs:[]};
  for (const [locale, language] of [['en','British English'],['fr','French as used in France']]) {
    const start = Date.now();
    const context = contextual ? 'Context: item 16 is a first-person hypothetical answer option to item 15 in a recruitment quiz; translate them together and retain that perspective and conditional meaning. Glossary: preserve T2, T2+1, CPCV and IMT as written; do not explain or expand them. Translate área útil as net usable area in English and surface utile in French; angariação as property listing in English and prise de mandat in French; certificado energético as energy performance certificate in English and certificat énergétique in French. Keep Figueira da Foz unchanged.' : '';
    const response = await fetch('https://api.anthropic.com/v1/messages', {method:'POST',headers:{'content-type':'application/json','anthropic-version':'2023-06-01','x-api-key':key},body:JSON.stringify({model:result.model,max_tokens:4000,system:'You are a professional real-estate translator. Translate faithfully, never add or omit facts. Preserve numbers, units, place names verbatim, acronyms, and Portuguese property typologies such as T2 and T2+1. Do not infer detached, converted or habitable from house or attic. Preserve conditional tense. Do not add qualifiers such as strictly. Retain CPCV and IMT as written. Do not infer that notary offices are land registry offices. Preserve legal meaning. Return only a JSON array of objects with id and translation, exactly one per input, in order, with no markdown fences.',messages:[{role:'user',content:`Translate to ${language}. ${context} Source: ${JSON.stringify(selected.map(({id,pt})=>({id,pt})))}`} ]})});
    if (!response.ok) throw new Error(`Anthropic HTTP ${response.status}`);
    const data = await response.json();
    const content = data.content.filter(x=>x.type==='text').map(x=>x.text).join('');
    result.runs.push({locale,seconds:(Date.now()-start)/1000,usage:data.usage,stop_reason:data.stop_reason,content});
    fs.writeFileSync(contextual ? 'docs/plans/amostra-haiku-contexto.json' : retry ? 'docs/plans/amostra-haiku-correcao.json' : 'docs/plans/amostra-haiku-resultados.json',JSON.stringify(result,null,2)+'\n');
  }
}
run().catch(e=>{console.error(e.message);process.exitCode=1});
