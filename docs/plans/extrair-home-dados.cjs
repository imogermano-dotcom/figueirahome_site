/* eslint-disable @typescript-eslint/no-require-imports */
const crypto=require('node:crypto');
const ts=require('typescript');
function extract(source) {
  const ast=ts.createSourceFile('home.tsx',source,ts.ScriptTarget.Latest,true,ts.ScriptKind.TSX);
  if(ast.parseDiagnostics.length) throw new Error('Invalid source');
  const segments=[];
  const add=(id,node)=>{
    if(!node || !ts.isStringLiteral(node) || !node.text.trim()) throw new Error('Unexpected copy');
    segments.push({id,text:node.text,start:node.getStart(ast),end:node.end});
  };
  function visit(node) {
    if(ts.isCallExpression(node) && ts.isPropertyAccessExpression(node.expression) && node.expression.name.text==='map' &&
       ts.isArrayLiteralExpression(node.expression.expression)) {
      const rows=node.expression.expression.elements;
      if(rows.length && rows.every(ts.isArrayLiteralExpression)) {
        const first=rows[0].elements;
        let kind, indices;
        if(first.length===2 && ts.isNumericLiteral(first[0])) {kind='stats';indices=[1];}
        else if(first.length===3 && ts.isIdentifier(first[0])) {kind='features';indices=[1,2];}
        else if(first.length===6 && ts.isIdentifier(first[0])) {kind='services';indices=[1,2,3];}
        else if(first.length===3 && first.every(ts.isStringLiteral)) {kind='testimonials';indices=[1,2];}
        if(kind) rows.forEach((row,i)=>indices.forEach(field=>add(`${kind}.${i}.${field}`,row.elements[field])));
      }
    }
    ts.forEachChild(node,visit);
  }
  visit(ast);
  if(new Set(segments.map(x=>x.id)).size!==segments.length) throw new Error('Duplicate segment');
  return {sourceSha256:crypto.createHash('sha256').update(source).digest('hex'),segments};
}
function apply(source,draft) {
  const current=extract(source);
  if(!draft || draft.sourceSha256!==current.sourceSha256 || !Array.isArray(draft.segments) || draft.segments.length!==current.segments.length) throw new Error('Source or coverage mismatch');
  const edits=current.segments.map((item,i)=>{
    const value=draft.segments[i];
    if(!value || value.id!==item.id || typeof value.text!=='string' || !value.text.trim() || /[\r\n]/.test(value.text) ||
       JSON.stringify(item.text.match(/\d+/g)||[])!==JSON.stringify(value.text.match(/\d+/g)||[])) throw new Error('Invalid translation');
    return {start:item.start,end:item.end,value:JSON.stringify(value.text)};
  });
  let output=source;
  for(const edit of edits.reverse()) output=output.slice(0,edit.start)+edit.value+output.slice(edit.end);
  if(ts.createSourceFile('home.tsx',output,ts.ScriptTarget.Latest,true,ts.ScriptKind.TSX).parseDiagnostics.length) throw new Error('Invalid output');
  return output;
}
if(require.main===module) {
  const result=extract(require('node:fs').readFileSync('src/app/page.tsx','utf8'));
  console.log(JSON.stringify(result.segments.map(({id,text})=>({id,text})),null,2));
}
module.exports={extract,apply};
