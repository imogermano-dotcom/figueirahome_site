/* eslint-disable @typescript-eslint/no-require-imports */
// Extract static headings/paragraphs with protected inline markup. This is an
// offline preparation tool, not a renderer or an invitation to send form data.
const fs = require('node:fs');
const crypto = require('node:crypto');
const ts = require('typescript');

function extract(input, options = {}) {
  const ast = ts.createSourceFile('servicos.tsx',input,ts.ScriptTarget.Latest,true,ts.ScriptKind.TSX);
  if (ast.parseDiagnostics.length) throw new Error('Invalid TSX');
  const segments = [], unsupported = [];
  const containers = new Set(options.containers || ['h1','h2','h3','h4','p']);
  const inline = new Set(['span','strong','em','b','i','small']);
  function normalizeText(value) {
    let text = value.replace(/\\u([0-9a-f]{4})/gi,(_match,hex) => String.fromCharCode(parseInt(hex,16))).replace(/\s+/g,' ');
    if (options.decodeEntities) {
      const entities = {ldquo:'“',rdquo:'”',amp:'&'};
      text = text.replace(/&([a-z]+|#\d+);/gi,(_whole,name) => {
        if (!Object.hasOwn(entities,name)) throw new Error('Unsupported HTML entity');
        return entities[name];
      });
    }
    return text;
  }
  function serialize(children, marks) {
    return children.map((child) => {
      if (ts.isJsxText(child)) {
        if (/[⟦⟧]/.test(child.text)) throw new Error('Reserved marker');
        return normalizeText(child.text);
      }
      if (ts.isJsxExpression(child) && !child.expression) return '';
      if (ts.isJsxExpression(child) && child.expression && ts.isStringLiteral(child.expression)) {
        if (/[⟦⟧]/.test(child.expression.text)) throw new Error('Reserved marker');
        return child.expression.text.replace(/\\u([0-9a-f]{4})/gi,(_match,hex) => String.fromCharCode(parseInt(hex,16)));
      }
      if (ts.isJsxSelfClosingElement(child) && child.tagName.getText(ast) === 'br') {
        const index=marks.length; marks.push({tag:'br',source:child.getText(ast)}); return `⟦${index}⟧`;
      }
      if (!ts.isJsxElement(child) || !inline.has(child.openingElement.tagName.getText(ast))) throw new Error('Unsupported JSX');
      const index=marks.length;
      marks.push({tag:child.openingElement.tagName.getText(ast),open:child.openingElement.getText(ast),close:child.closingElement.getText(ast)});
      return `⟦${index}⟧${serialize(child.children,marks)}⟦/${index}⟧`;
    }).join('');
  }
  function visit(node) {
    if (ts.isJsxElement(node) && containers.has(node.openingElement.tagName.getText(ast))) {
      const marks=[];
      const line=ast.getLineAndCharacterOfPosition(node.getStart(ast)).line+1;
      try {
        const text=serialize(node.children,marks).trim();
        if (text) segments.push({id:`segment.${segments.length}`,line,tag:node.openingElement.tagName.getText(ast),text,marks,start:node.openingElement.end,end:node.closingElement.getStart(ast)});
      } catch {
        unsupported.push({line,tag:node.openingElement.tagName.getText(ast)});
        if (options.recurseUnsupported) ts.forEachChild(node,visit);
      }
      return; // unsupported elements require review as a whole, never partial extraction
    }
    ts.forEachChild(node,visit);
  }
  visit(ast);
  return {sourceSha256:crypto.createHash('sha256').update(input).digest('hex'),segments:options.filter ? segments.filter(options.filter) : segments,unsupported};
}

function validMarkers(original, translated) {
  if (typeof translated !== 'string' || !translated.trim()) return false;
  const markers=(text) => text.match(/⟦\/?\d+⟧/g) || [];
  return JSON.stringify(markers(original)) === JSON.stringify(markers(translated)) && !/[⟦⟧]/.test(translated.replace(/⟦\/?\d+⟧/g,''));
}

// Markup and its attributes always come from source. Model output is emitted
// exclusively as JS string expressions, never as JSX or executable HTML.
function apply(input, candidate, options) {
  const source = extract(input,options);
  if (!candidate || candidate.sourceSha256 !== source.sourceSha256 || !Array.isArray(candidate.segments) ||
      candidate.segments.length !== source.segments.length) throw new Error('Source or coverage mismatch');
  const edits = source.segments.map((item,index) => {
    const result = candidate.segments[index];
    if (!result || result.id !== item.id || !validMarkers(item.text,result.text) ||
        JSON.stringify(item.text.match(/\d+/g) || []) !== JSON.stringify(result.text.match(/\d+/g) || [])) {
      throw new Error(`Invalid translation: ${item.id}`);
    }
    const parts = result.text.split(/(⟦\/?\d+⟧)/g).filter(Boolean);
    const value = parts.map(part => {
      const marker = /^⟦(\/)?(\d+)⟧$/.exec(part);
      if (!marker) {
        const escaped = `{${JSON.stringify(part)}}`;
        if (options?.language) {
          if (!['en','fr'].includes(options.language)) throw new Error('Invalid language');
          return `<span lang="${options.language}">${escaped}</span>`;
        }
        return escaped;
      }
      const mark = item.marks[Number(marker[2])];
      if (!mark) throw new Error('Unknown marker');
      if (mark.tag === 'br') {
        if (marker[1]) throw new Error('Invalid line break marker');
        return mark.source;
      }
      return marker[1] ? mark.close : mark.open;
    }).join('');
    return {start:item.start,end:item.end,value};
  });
  let result = input;
  for (const edit of edits.reverse()) result = result.slice(0,edit.start) + edit.value + result.slice(edit.end);
  if (ts.createSourceFile('services.tsx',result,ts.ScriptTarget.Latest,true,ts.ScriptKind.TSX).parseDiagnostics.length) throw new Error('Invalid result');
  return result;
}
if (require.main === module) {
  if (process.argv.slice(2).some((arg) => arg !== '--write')) throw new Error('Usage: node extrair-servicos-inline.cjs [--write]');
  const result=extract(fs.readFileSync('src/app/servicos/page.tsx','utf8'));
  console.log(JSON.stringify({staticGroups:result.segments.length,unsupportedGroups:result.unsupported.length,warning:'Arrays, forms and unsupported JSX still require explicit handling.'},null,2));
  if (process.argv.includes('--write')) {
    fs.mkdirSync('.translation-work/site',{recursive:true});
    fs.writeFileSync('.translation-work/site/servicos-inline.json',JSON.stringify(result,null,2)+'\n');
    console.log('Local extraction saved.');
  }
}
module.exports={extract,validMarkers,apply};
