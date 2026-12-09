/* eslint-disable @typescript-eslint/no-require-imports */
// Creates isolated partial preview components from the current source and drafts.
// It does not alter production routes, deploy, or mark drafts as reviewed.
const fs = require('node:fs');
const path = require('node:path');
const ts = require('typescript');
const {applyPartial} = require('./aplicar-servicos-parcial.cjs');
process.chdir(path.resolve(__dirname,'../..'));
const source = fs.readFileSync('src/app/servicos/page.tsx','utf8');
const fields = new Set(['m.label','m.note','s.title','s.text','p.title','p.text','p.tag',
  'title','text','c.title','c.badgeLabel','l','c.note','c.name','c.soon',
  't.badge','t.title','t.text','s.label','s.value','t.role','t.bio','n.label','n.note','n.value','item']);

function component(locale) {
  const read = kind => JSON.parse(fs.readFileSync(`src/content/site-translations/servicos-${kind}-${locale}.json`,'utf8'));
  let code = applyPartial(source,read('dados'),read('inline'),read('acoes'),true,read('rotulos'),read('restantes'));
  let ast = ts.createSourceFile('services.tsx',code,ts.ScriptTarget.Latest,true,ts.ScriptKind.TSX);
  const edits = [];
  function visit(node) {
    if (ts.isVariableStatement(node) && node.declarationList.declarations.some(d => ts.isIdentifier(d.name) && d.name.text === 'metadata')) {
      edits.push({start:node.getStart(ast),end:node.end,value:''});
      return;
    }
    if (ts.isImportDeclaration(node) && node.moduleSpecifier.getText(ast) === '"next"' && node.importClause?.isTypeOnly) {
      edits.push({start:node.getStart(ast),end:node.end,value:''});
    }
    if (ts.isImportDeclaration(node) && node.moduleSpecifier.getText(ast) === '"./servicos.css"') {
      edits.push({start:node.moduleSpecifier.getStart(ast),end:node.moduleSpecifier.end,value:'"../../app/(pt)/servicos/servicos.css"'});
    }
    if (ts.isJsxExpression(node) && node.expression && ts.isJsxElement(node.parent)) {
      const value=node.expression.getText(ast);
      if (fields.has(value)) edits.push({start:node.getStart(ast),end:node.end,value:`<span lang="${locale}">{${value}}</span>`});
    }
    if (ts.isJsxOpeningElement(node) && node.tagName.getText(ast) === 'VideoLightboxProvider') {
      edits.push({start:node.tagName.end,end:node.tagName.end,value:` locale="${locale}" contentTranslated`});
    }
    if ((ts.isJsxOpeningElement(node) || ts.isJsxSelfClosingElement(node)) &&
        node.attributes.properties.some(prop => ts.isJsxAttribute(prop) &&
          ((['alt','aria-label'].includes(prop.name.getText(ast)) && prop.initializer && ts.isJsxExpression(prop.initializer) && prop.initializer.expression && ts.isStringLiteral(prop.initializer.expression)) ||
           (prop.name.getText(ast)==='className' && prop.initializer && ts.isStringLiteral(prop.initializer) && prop.initializer.text==='metric__value')))) {
      edits.push({start:node.tagName.end,end:node.tagName.end,value:` lang="${locale}"`});
    }
    if (ts.isJsxSelfClosingElement(node) && node.tagName.getText(ast) === 'ServicosContactForm') {
      edits.push({start:node.tagName.end,end:node.tagName.end,value:` locale="${locale}"`});
    }
    if (ts.isJsxSelfClosingElement(node) && node.tagName.getText(ast) === 'Image' &&
        node.attributes.properties.some(prop => ts.isJsxAttribute(prop) && prop.name.getText(ast)==='src' &&
          prop.initializer && ts.isStringLiteral(prop.initializer) && prop.initializer.text==='/servicos/preco-negociacao.webp')) {
      const translation = locale === 'en'
        ? '<div className="preco__translation" lang="en"><p><b>Seller:</b> “I want to sell for €350,000.”</p><p><b>Consultant:</b> “I suggest €380,000 to allow room for negotiation.”</p><p><b>Buyer:</b> “The bank valued the house at €290,000.”</p></div>'
        : '<div className="preco__translation" lang="fr"><p><b>Vendeuse :</b> « Je veux vendre pour 350 000 € ».</p><p><b>Conseiller :</b> « Je propose 380 000 € pour négocier ».</p><p><b>Acheteur :</b> « La banque a estimé la maison à 290 000 € ».</p></div>';
      edits.push({start:node.end,end:node.end,value:translation});
    }
    ts.forEachChild(node,visit);
  }
  visit(ast);
  if (edits.filter(e => e.value.startsWith('<span lang=')).length < 20 ||
      edits.filter(e => e.value.includes('contentTranslated')).length !== 1 ||
      edits.filter(e => e.value === ` locale="${locale}"`).length !== 1 ||
      edits.filter(e => e.value.includes('preco__translation')).length !== 1) throw new Error('Unexpected services page structure');
  for (const edit of edits.sort((a,b) => b.start-a.start)) code=code.slice(0,edit.start)+edit.value+code.slice(edit.end);
  ast=ts.createSourceFile('services.tsx',code,ts.ScriptTarget.Latest,true,ts.ScriptKind.TSX);
  if (ast.parseDiagnostics.length) throw new Error('Invalid preview source');
  return '// Generated partial preview; source and drafts are validated at build time.\n'+code;
}

for (const locale of ['en','fr']) {
  const path=`.tmp-i18n-prototype/src/components/servicos/page-preview-${locale}.tsx`;
  const content=component(locale);
  if (process.argv.includes('--write')) fs.writeFileSync(path,content);
  else if (!fs.existsSync(path) || fs.readFileSync(path,'utf8') !== content) throw new Error(`Services preview ${locale} is stale`);
}
console.log('Partial services previews: current');
