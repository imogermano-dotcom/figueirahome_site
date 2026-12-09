// One-time rewrite of the isolated prototype; refuses unexpected source structure.
const fs = require('node:fs');
const ts = require('typescript');
const file = 'src/components/about-page-content.tsx';
const code = fs.readFileSync(file,'utf8');
if (code.includes('getAboutCopy')) throw new Error('Prototype already localized');
const draft = JSON.parse(fs.readFileSync('src/content/site-translations/quem-somos-en.json','utf8'));
const source = new Set(draft.source.map((item) => item.text));
const normalize = (text) => text.replace(/\\u([0-9a-f]{4})/gi,(_m,hex) => String.fromCharCode(parseInt(hex,16))).trim();
const ast = ts.createSourceFile(file,code,ts.ScriptTarget.Latest,true,ts.ScriptKind.TSX);
const edits = [];
const found = new Set();
function visit(node) {
  let target, raw, wrap;
  if (ts.isJsxText(node)) { target=node; raw=node.text; wrap=true; }
  else if (ts.isJsxExpression(node) && node.expression && ts.isStringLiteral(node.expression)) { target=node.expression; raw=node.expression.text; wrap=false; }
  else if (ts.isJsxAttribute(node) && node.name.getText(ast)==='alt' && node.initializer && ts.isStringLiteral(node.initializer)) { target=node.initializer; raw=node.initializer.text; wrap=true; }
  if (target) {
    const value=normalize(raw);
    if (source.has(value)) { found.add(value); edits.push({start:target.getStart(ast),end:target.end,text:`${wrap?'{':''}tr(${JSON.stringify(value)})${wrap?'}':''}`}); }
  }
  ts.forEachChild(node,visit);
}
visit(ast);
// The principle and metric arrays remain data; their display values use tr().
for (const value of draft.source.slice(0,8).concat(draft.source.slice(16,19))) found.add(value.text);
if (found.size !== source.size) throw new Error(`Missing copy: ${[...source].filter((item) => !found.has(item)).join(' | ')}`);
let result=code;
for (const edit of edits.sort((a,b)=>b.start-a.start)) result=result.slice(0,edit.start)+edit.text+result.slice(edit.end);
const replacements = [
  ['import { getLocalizedTeam }', 'import { getAboutCopy } from "@/lib/about-copy";\nimport { getLocalizedTeam }'],
  ['  const localizedTeam =', '  const tr = getAboutCopy(locale);\n  const localizedTeam ='],
  ['{title}</h3>', '{tr(title)}</h3>'],
  ['{description}</p>', '{tr(description)}</p>'],
  ['{label}</div>', '{tr(label)}</div>'],
  ['<main className="about-page">', '<main className="about-page">\n        {locale !== "pt" && <p role="status" className="container mt-24 rounded-md border border-[var(--border)] p-4">{locale === "en" ? "This page is a draft translation awaiting review." : "Cette page est une traduction provisoire en attente de révision."}</p>}'],
  ['alt={`Retrato de ${member.name}`}', 'alt={`${locale === "en" ? "Portrait of" : locale === "fr" ? "Portrait de" : "Retrato de"} ${member.name}`}'],
];
for (const [before,after] of replacements) {
  if (!result.includes(before)) throw new Error(`Expected prototype marker missing: ${before}`);
  result=result.replaceAll(before,after);
}
fs.writeFileSync(file,result);
console.log(`Localized ${edits.length} text nodes in the isolated prototype.`);
