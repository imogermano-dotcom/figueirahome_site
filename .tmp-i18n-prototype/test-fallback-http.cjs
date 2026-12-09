const assert = require('node:assert/strict');
async function main() {
  for (const [locale, lang, notice] of [['en','en-GB','This page is currently available in Portuguese.'],['fr','fr-FR','Cette page est actuellement disponible en portugais.']]) {
    for (const path of ['', '/quem-somos', '/servicos', '/empreendimentos', '/consultores/miguel-germano']) {
      const response = await fetch(`http://127.0.0.1:3127/${locale}${path}`);
      const html = await response.text();
      assert.equal(response.status, 200, `${locale}${path}`);
      for (const expected of [`lang="${lang}"`, 'lang="pt-PT"', notice, 'name="robots" content="noindex, follow"']) assert.ok(html.includes(expected), `${locale}${path}: ${expected}`);
      console.log(`${locale}${path || '/'}: labelled Portuguese fallback`);
    }
  }
}
main().catch((error) => { console.error(error); process.exitCode = 1; });
