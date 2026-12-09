/* eslint-disable @typescript-eslint/no-require-imports */
// Local, incomplete preview; translate selected static copy and preserve live data.
const fs=require('node:fs');
const path=require('node:path');
const ts=require('typescript');
const inline=require('./extrair-servicos-inline.cjs');
const data=require('./extrair-home-dados.cjs');
process.chdir(path.resolve(__dirname,'../..'));
const source=fs.readFileSync('src/app/page.tsx','utf8');
function generate(locale) {
  const draft=JSON.parse(fs.readFileSync(`src/content/site-translations/home-inline-${locale}.json`,'utf8'));
  const dataDraft=JSON.parse(fs.readFileSync(`src/content/site-translations/home-dados-${locale}.json`,'utf8'));
  if(draft.locale!==locale || draft.reviewed!==false || dataDraft.locale!==locale || dataDraft.reviewed!==false) throw new Error('Invalid home draft');
  data.apply(source,dataDraft);
  let code=inline.apply(source,draft,{language:locale});
  const before=data.extract(source), after=data.extract(code);
  if(before.segments.length!==after.segments.length || before.segments.some((item,i)=>item.id!==after.segments[i].id || item.text!==after.segments[i].text)) throw new Error('Inline changes affected home data');
  code=data.apply(code,{...dataDraft,sourceSha256:after.sourceSha256});
  function replaceOnce(before,after) {
    const first=code.indexOf(before);
    if(first<0 || code.indexOf(before,first+before.length)!==-1) throw new Error('Unexpected home team structure');
    code=code.slice(0,first)+after+code.slice(first+before.length);
  }
  replaceOnce('  return (\n    <>',`  const localizedTeam = await getLocalizedTeam(figueiraTeam, "${locale}", "v1");\n\n  return (\n    <>`);
  replaceOnce('figueiraTeam.map((member) => (','localizedTeam.map(({ member, translated }) => (');
  replaceOnce('translate="no">{member.role}',`lang={translated ? "${locale}" : "pt-PT"}>{member.role}`);
  const labels = locale === 'en' ? {
    allProperties:'View all properties',
    map:'Map of Figueira da Foz with a house, drone and virtual tour',
    portrait:'Portrait of ',
  } : {
    allProperties:'Voir tous les biens',
    map:'Carte de Figueira da Foz avec une maison, un drone et une visite virtuelle',
    portrait:'Portrait de ',
  };
  replaceOnce('Ver Todos os Imóveis (',`<span lang="${locale}">${labels.allProperties}</span> (`);
  replaceOnce('alt="Mapa da Figueira da Foz com uma casa, drone e visita virtual"',`lang="${locale}" alt=${JSON.stringify(labels.map)}`);
  replaceOnce('alt={`Retrato de ${member.name}`}',`lang="${locale}" alt={${JSON.stringify(labels.portrait)} + member.name}`);
  const ast=ts.createSourceFile('home.tsx',code,ts.ScriptTarget.Latest,true,ts.ScriptKind.TSX);
  const edits=[];
  function visit(node) {
    if(ts.isVariableStatement(node) && node.declarationList.declarations.some(d=>ts.isIdentifier(d.name)&&d.name.text==='metadata')) {
      edits.push({start:node.getStart(ast),end:node.end,value:''}); return;
    }
    if(ts.isImportDeclaration(node) && node.moduleSpecifier.getText(ast)==='"next"' && node.importClause?.isTypeOnly) {
      edits.push({start:node.getStart(ast),end:node.end,value:''});
    }
    if(ts.isJsxSelfClosingElement(node) && ['HeroExperience','QuickSearch','PropertyCard'].includes(node.tagName.getText(ast))) {
      edits.push({start:node.tagName.end,end:node.tagName.end,value:` locale="${locale}"`});
    }
    if(ts.isJsxAttribute(node) && node.name.getText(ast)==='href' && node.initializer) {
      const initializer=node.initializer;
      if(ts.isStringLiteral(initializer) && initializer.text.startsWith('/')) {
        edits.push({start:initializer.getStart(ast),end:initializer.end,value:JSON.stringify('/'+locale+initializer.text)});
      } else if(ts.isJsxExpression(initializer) && initializer.expression) {
        const value=initializer.expression.getText(ast);
        if(value==='String(href)') edits.push({start:initializer.expression.getStart(ast),end:initializer.expression.end,value:`localizeHref(String(href), "${locale}")`});
        else if(value.startsWith('`/consultores/')) edits.push({start:initializer.expression.getStart(ast)+1,end:initializer.expression.getStart(ast)+1,value:'/'+locale});
      }
    }
    if(ts.isJsxExpression(node) && node.expression && ts.isJsxElement(node.parent) &&
       ['String(title)','String(desc)','String(cta)','label','date','text'].includes(node.expression.getText(ast))) {
      edits.push({start:node.getStart(ast),end:node.end,value:`<span lang="${locale}">{${node.expression.getText(ast)}}</span>`});
    }
    if(ts.isJsxAttribute(node) && node.name.getText(ast)==='aria-label' && node.initializer &&
       ts.isStringLiteral(node.initializer) && node.initializer.text==='5 estrelas') {
      edits.push({start:node.initializer.getStart(ast),end:node.initializer.end,value:JSON.stringify(locale==='en'?'5 stars':'5 étoiles')});
    }
    if(ts.isJsxOpeningElement(node) && node.attributes.properties.some(prop=>ts.isJsxAttribute(prop) &&
       prop.name.getText(ast)==='aria-label' && prop.initializer && ts.isStringLiteral(prop.initializer) && prop.initializer.text==='5 estrelas')) {
      edits.push({start:node.tagName.end,end:node.tagName.end,value:` lang="${locale}"`});
    }
    ts.forEachChild(node,visit);
  }
  visit(ast);
  if(edits.filter(e=>e.value===` locale="${locale}"`).length!==3) throw new Error('Unexpected home source structure');
  for(const edit of edits.sort((a,b)=>b.start-a.start)) code=code.slice(0,edit.start)+edit.value+code.slice(edit.end);
  code='import { getLocalizedTeam } from "@/lib/translation-team-server";\nimport { localizedPath } from "@/lib/translation-routing";\n'+code;
  code+='\nfunction localizeHref(href: string, locale: "en" | "fr") { const u = new URL(href, "https://local.invalid"); return localizedPath(u.pathname,u.search,locale); }\n';
  if(ts.createSourceFile('home.tsx',code,ts.ScriptTarget.Latest,true,ts.ScriptKind.TSX).parseDiagnostics.length) throw new Error('Invalid preview source');
  return '// Generated partial preview; drafts remain unreviewed.\n'+code;
}
for(const locale of ['en','fr']) {
  const file=`.tmp-i18n-prototype/src/components/home-page-preview-${locale}.tsx`, code=generate(locale);
  if(process.argv.includes('--write')) fs.writeFileSync(file,code);
  else if(!fs.existsSync(file) || fs.readFileSync(file,'utf8')!==code) throw new Error(`Home preview ${locale} is stale`);
}
console.log('Partial home previews: current');
