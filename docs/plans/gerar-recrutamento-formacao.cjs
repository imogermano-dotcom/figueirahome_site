/* eslint-disable @typescript-eslint/no-require-imports */
// Local preview only; a checkpoint keeps paid batches from being repeated.
const fs = require('node:fs');
const ts = require('typescript');
const {extract,validMarkers} = require('./extrair-servicos-inline.cjs');
const {capturePublicResponse} = require('./guardar-resposta-teste.cjs');
const read = name => fs.readFileSync(`src/lib/${name}.ts`,'utf8');
const compile = source => ts.transpileModule(source,{compilerOptions:{module:ts.ModuleKind.ESNext,target:ts.ScriptTarget.ES2022}}).outputText;
const url = source => `data:text/javascript;base64,${Buffer.from(source).toString('base64')}`;

async function main() {
  const args = process.argv.slice(2);
  if (args.length < 1 || args.length > 2 || !['en','fr'].includes(args[0]) || (args[1] && args[1] !== '--execute')) throw new Error('Usage: en|fr [--execute]');
  const locale = args[0];
  const sourceFile = 'src/app/recrutamento/page.tsx';
  const data = extract(fs.readFileSync(sourceFile,'utf8'), {decodeEntities:true, filter:item => ['segment.21','segment.22','segment.23','segment.24','segment.25','segment.32','segment.33','segment.34','segment.35','segment.37','segment.38','segment.70'].includes(item.id)});
  const plain = data.segments.map(({id,text}) => ({id,text}));
  const contract = url(compile(read('translation-contract')));
  const batchesModule = url(compile(read('translation-batches')).replace('./translation-contract',contract));
  const {splitTranslationBatches} = await import(batchesModule);
  const batches = splitTranslationBatches(plain,15,6000);
  console.log(`${locale}: ${plain.length} fields, ${batches.length} batches; draft requires review.`);
  if (!args.includes('--execute')) return;
  if (process.env.TRANSLATION_LOCAL_TEST_BUDGET !== '1' || !process.env.ANTHROPIC_API_KEY) throw new Error('Local test ledger required');
  const output = `src/content/site-translations/recrutamento-formacao-${locale}.json`;
  const directory = '.translation-work/site';
  fs.mkdirSync(directory,{recursive:true});
  const checkpoint = `${directory}/recrutamento-formacao-${locale}-checkpoint.json`;
  const rejected = `${directory}/recrutamento-formacao-${locale}-rejected.json`;
  const lock = `${directory}/recrutamento-formacao.lock`;
  if (fs.existsSync(output) || fs.existsSync(rejected)) throw new Error('Existing candidate requires review');
  const fd = fs.openSync(lock,'wx');
  try {
    const state = fs.existsSync(checkpoint) ? JSON.parse(fs.readFileSync(checkpoint,'utf8')) : {locale,sourceSha256:data.sourceSha256,segments:[]};
    if (state.locale !== locale || state.sourceSha256 !== data.sourceSha256 || !Array.isArray(state.segments)) throw new Error('Checkpoint mismatch');
    const prefix = batches.slice(0,batches.findIndex((_,i) => batches.slice(0,i+1).flat().length >= state.segments.length)+1).flat();
    const {validateTranslationOutput} = await import(contract);
    if (state.segments.length && (prefix.length !== state.segments.length ||
      !validateTranslationOutput(prefix,state.segments,'end_turn') ||
      prefix.some((item,i) => !validMarkers(item.text,state.segments[i].text) || JSON.stringify(item.text.match(/\d+/g)||[]) !== JSON.stringify(state.segments[i].text.match(/\d+/g)||[])))) throw new Error('Invalid checkpoint');
    const cost = url(compile(read('translation-cost')));
    const budget = url(compile(read('translation-budget')).replace('./translation-cost',cost));
    const provider = url(compile(read('translation-provider')).replace('import "server-only";','').replace('./translation-budget',budget).replace('./translation-contract',contract));
    const {translatePublicSegments} = await import(provider);
    const local = await require('./orcamento-local.cjs').openLocalTestBudget();
    try {
      let offset = 0;
      for (const batch of batches) {
        if (offset < state.segments.length) { offset += batch.length; continue; }
        const receipt = `${directory}/recrutamento-formacao-${locale}-response-${offset}.json`;
        if (fs.existsSync(receipt) || fs.existsSync(`${receipt}.tmp`)) throw new Error('Existing response requires review');
        const originalFetch = globalThis.fetch;
        let result;
        try {
          globalThis.fetch = (input, options) => capturePublicResponse(originalFetch, input, options, receipt, {locale,sourceSha256:data.sourceSha256,offset,source:batch});
          result = await translatePublicSegments(local.client,'test',locale,'site-markup',batch,process.env.ANTHROPIC_API_KEY);
        } finally { globalThis.fetch = originalFetch; }
        if (result.kind !== 'translated') throw new Error('Budget unavailable');
        const invalid = batch.filter((item,i) => !validMarkers(item.text,result.segments[i].text) || JSON.stringify(item.text.match(/\d+/g)||[]) !== JSON.stringify(result.segments[i].text.match(/\d+/g)||[])).map(item => item.id);
        if (invalid.length) {
          fs.writeFileSync(rejected,JSON.stringify({locale,sourceSha256:data.sourceSha256,batch,segments:result.segments,invalid},null,2)+'\n',{flag:'wx'});
          throw new Error('Numbers require review');
        }
        state.segments.push(...result.segments);
        const tmp = checkpoint + '.tmp';
        fs.writeFileSync(tmp,JSON.stringify(state,null,2)+'\n',{flag:'wx'});
        fs.renameSync(tmp,checkpoint);
        offset += batch.length;
        console.log(`Saved ${offset}/${plain.length} fields.`);
      }
    } finally { await local.close(); }
    if (extract(fs.readFileSync(sourceFile,'utf8'), {decodeEntities:true, filter:item => ['segment.21','segment.22','segment.23','segment.24','segment.25','segment.32','segment.33','segment.34','segment.35','segment.37','segment.38','segment.70'].includes(item.id)}).sourceSha256 !== data.sourceSha256) throw new Error('Source changed');
    fs.writeFileSync(output,JSON.stringify({...state,reviewed:false},null,2)+'\n',{flag:'wx'});
    console.log('Draft saved; not integrated or published.');
  } finally { fs.closeSync(fd); fs.unlinkSync(lock); }
}
main().catch(error => {
  const safe = /^Invalid translation output: (incomplete response|missing content|malformed JSON|segment validation failed)$/.test(error?.message);
  console.error(safe || ['Budget unavailable','Numbers require review','Source changed','Usage: en|fr [--execute]'].includes(error.message) ? error.message : 'Stopped: inspect the checkpoint and budget ledger before retrying.');
  process.exitCode=1;
});
