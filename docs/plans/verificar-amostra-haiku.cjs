// Verificações de triagem, não garantem fidelidade semântica.
const fs=require('fs');
const file=process.argv.includes('--termos')?'docs/plans/amostra-haiku-termos-resultados.json':process.argv.includes('--nova')?'docs/plans/amostra-haiku-nova-resultados.json':process.argv.includes('--glossario')?'docs/plans/amostra-haiku-independente-glossario.json':'docs/plans/amostra-haiku-independente-resultados.json';
const d=JSON.parse(fs.readFileSync(file,'utf8'));
function numeric(s){return (s.match(/\d+(?:[.,\u00a0\u202f ]\d{3})*(?:[.,]\d+)?/g)||[]).map(x=>x.replace(/[.,\u00a0\u202f ]/g,'')).sort();}
for(const run of d.runs){
 const errors=[],alerts=[]; let out;
 if(run.stop_reason!=='end_turn') errors.push(`stop_reason=${run.stop_reason}`);
 try{out=JSON.parse(run.content)}catch{errors.push('JSON inválido')}
 if(!Array.isArray(out)) errors.push('Não é uma lista');
 else{
  if(out.length!==d.source.length) errors.push('Quantidade de parágrafos incorreta');
  for(let i=0;i<d.source.length;i++){
   const src=d.source[i],dst=out[i];
   if(!dst||dst.id!==src.id||typeof dst.text!=='string'||!dst.text.trim()){errors.push(`ID ou texto inválido: ${src.id}`);continue}
   if(dst.text.includes('\n\n')) alerts.push(`${src.id}: parágrafo dividido`);
   const before=numeric(src.text),after=numeric(dst.text);
   if(JSON.stringify(before)!==JSON.stringify(after)) alerts.push(`${src.id}: números fonte ${before.join(',')} / tradução ${after.join(',')}`);
  }
 }
 console.log(JSON.stringify({locale:run.locale,errors,alerts}));
}
