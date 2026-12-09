/* eslint-disable @typescript-eslint/no-require-imports */
// Public copy omitted from previous passes: accessibility text, metric units and
// the four selling-form promises. Never extracts form inputs or customer data.
const crypto=require('node:crypto');
const ts=require('typescript');
function extract(source) {
  const ast=ts.createSourceFile('services.tsx',source,ts.ScriptTarget.Latest,true,ts.ScriptKind.TSX);
  if(ast.parseDiagnostics.length) throw new Error('Invalid source');
  const segments=[];
  const add=(id,node,kind) => {
    if(!node || !ts.isStringLiteral(node)) throw new Error('Unexpected source');
    const text=node.text.trim();
    if(!text) return;
    segments.push({id,text,kind,start:node.getStart(ast),end:node.end,
      leading:/^\s/.test(node.text),trailing:/\s$/.test(node.text)});
  };
  function visit(node) {
    if(ts.isJsxAttribute(node) && ['alt','aria-label'].includes(node.name.getText(ast)) && node.initializer && ts.isStringLiteral(node.initializer)) {
      const value=node.initializer.text;
      if(value && value !== 'Figueira Home') add(`attribute.${segments.length}`,node.initializer,'attribute');
    }
    if(ts.isVariableDeclaration(node) && ts.isIdentifier(node.name) && ['metrics','aboutStats','precoNums'].includes(node.name.text)) {
      const name=node.name.text;
      const init=node.initializer && ts.isAsExpression(node.initializer) ? node.initializer.expression : node.initializer;
      if(!init || !ts.isArrayLiteralExpression(init)) throw new Error('Unexpected data');
      init.elements.forEach((entry,index) => {
        if(!ts.isObjectLiteralExpression(entry)) throw new Error('Unexpected object');
        entry.properties.forEach(prop => {
          if(!ts.isPropertyAssignment(prop) || !ts.isIdentifier(prop.name)) return;
          const key=prop.name.text;
          if(((name==='metrics' && key==='suffix') || (name!=='metrics' && key==='value')) &&
            ts.isStringLiteral(prop.initializer) && /[A-Za-zÀ-ÿ]/.test(prop.initializer.text)) {
            add(`${name}.${index}.${key}`,prop.initializer,'data');
          }
        });
      });
    }
    if(ts.isCallExpression(node) && ts.isPropertyAccessExpression(node.expression) && node.expression.name.text==='map' &&
      ts.isArrayLiteralExpression(node.expression.expression)) {
      const arr=node.expression.expression;
      if(arr.elements.some(e => ts.isStringLiteral(e) && e.text==='Estudo de mercado fundamentado do seu imóvel')) {
        if(arr.elements.length!==4) throw new Error('Unexpected promises');
        arr.elements.forEach((entry,index) => add(`contact.${index}`,entry,'data'));
      }
    }
    ts.forEachChild(node,visit);
  }
  visit(ast);
  if(new Set(segments.map(s=>s.id)).size!==segments.length) throw new Error('Duplicate id');
  return {sourceSha256:crypto.createHash('sha256').update(source).digest('hex'),segments};
}
function apply(source,draft) {
  const current=extract(source);
  if(!draft || draft.sourceSha256!==current.sourceSha256 || !Array.isArray(draft.segments) || draft.segments.length!==current.segments.length) throw new Error('Source or coverage mismatch');
  const edits=current.segments.map((item,index) => {
    const translated=draft.segments[index];
    if(!translated || translated.id!==item.id || typeof translated.text!=='string' || !translated.text.trim() ||
       /[\r\n]/.test(translated.text) || JSON.stringify(item.text.match(/\d+/g)||[])!==JSON.stringify(translated.text.match(/\d+/g)||[])) throw new Error(`Invalid translation: ${item.id}`);
    const value=JSON.stringify((item.leading?' ':'')+translated.text.trim()+(item.trailing?' ':''));
    return {start:item.start,end:item.end,value:item.kind==='attribute'?`{${value}}`:value};
  });
  let output=source;
  for(const e of edits.reverse()) output=output.slice(0,e.start)+e.value+output.slice(e.end);
  if(ts.createSourceFile('services.tsx',output,ts.ScriptTarget.Latest,true,ts.ScriptKind.TSX).parseDiagnostics.length) throw new Error('Invalid result');
  return output;
}
if(require.main===module) {
  const result=extract(require('node:fs').readFileSync('src/app/servicos/page.tsx','utf8'));
  console.log(JSON.stringify(result.segments.map(({id,text,kind})=>({id,text,kind})),null,2));
}
module.exports={extract,apply};
