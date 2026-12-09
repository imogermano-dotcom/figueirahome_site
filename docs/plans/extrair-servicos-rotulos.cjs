/* eslint-disable @typescript-eslint/no-require-imports */
const crypto = require('node:crypto');
const ts = require('typescript');
const inline = require('./extrair-servicos-inline.cjs');
const actions = require('./extrair-servicos-acoes.cjs');

function extract(source) {
  const ast=ts.createSourceFile('services.tsx',source,ts.ScriptTarget.Latest,true,ts.ScriptKind.TSX);
  if (ast.parseDiagnostics.length) throw new Error('Invalid TSX');
  const covered=[...inline.extract(source).segments,...actions.extract(source).segments];
  const segments=[];
  function visit(node) {
    if (ts.isJsxText(node) && !covered.some(c => node.getStart(ast) >= c.start && node.end <= c.end)) {
      const raw=node.text;
      const text=raw.replace(/\s+/g,' ').trim();
      if (/[A-Za-zÀ-ÿ]/.test(text) && !/[&⟦⟧]/.test(text) &&
          !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(text) &&
          !/^(Luxury Estate|Property Portal|WhatsApp · 913 702 002)$/.test(text)) {
        segments.push({id:`label.${segments.length}`,text,start:node.getStart(ast),end:node.end,
          leading:/^\s/.test(raw) && !/^[\r\n]/.test(raw),trailing:/\s$/.test(raw) && !/[\r\n]\s*$/.test(raw)});
      }
    }
    ts.forEachChild(node,visit);
  }
  visit(ast);
  return {sourceSha256:crypto.createHash('sha256').update(source).digest('hex'),segments};
}

function apply(source,draft,language) {
  const data=extract(source);
  if (!draft || draft.sourceSha256 !== data.sourceSha256 || !Array.isArray(draft.segments) ||
      draft.segments.length !== data.segments.length || !['en','fr'].includes(language)) throw new Error('Source or coverage mismatch');
  const edits=data.segments.map((item,index) => {
    const value=draft.segments[index];
    if (!value || value.id !== item.id || typeof value.text !== 'string' || !value.text.trim() ||
        JSON.stringify(item.text.match(/\d+/g)||[]) !== JSON.stringify(value.text.match(/\d+/g)||[])) throw new Error('Invalid label');
    const text=(item.leading ? ' ' : '') + value.text.trim() + (item.trailing ? ' ' : '');
    return {start:item.start,end:item.end,value:`<span lang="${language}">{${JSON.stringify(text)}}</span>`};
  });
  let output=source;
  for(const edit of edits.reverse()) output=output.slice(0,edit.start)+edit.value+output.slice(edit.end);
  if(ts.createSourceFile('services.tsx',output,ts.ScriptTarget.Latest,true,ts.ScriptKind.TSX).parseDiagnostics.length) throw new Error('Invalid result');
  return output;
}
if (require.main === module) {
  const fs=require('node:fs');
  const result=extract(fs.readFileSync('src/app/servicos/page.tsx','utf8'));
  console.log(JSON.stringify(result.segments.map(({id,text})=>({id,text})),null,2));
}
module.exports={extract,apply};
