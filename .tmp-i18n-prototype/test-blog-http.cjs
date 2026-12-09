const assert = require('node:assert/strict');

async function main() {
  const slug = 'tudo-o-que-voce-precisa-saber-sobre-herancas-em-portugal';
  for (const [locale, notice] of [['en', 'This article is currently available in Portuguese.'], ['fr', 'Cet article est actuellement disponible en portugais.']]) {
    const index = await fetch(`http://127.0.0.1:3127/${locale}/blog`);
    const indexHtml = await index.text();
    assert.equal(index.status, 200);
    assert.ok(indexHtml.includes(`/${locale}/blog/${slug}`));
    assert.ok(indexHtml.includes('lang="pt-PT"'));
    assert.ok(indexHtml.includes('name="robots" content="noindex, follow"'));
    const article = await fetch(`http://127.0.0.1:3127/${locale}/blog/${slug}`);
    const html = await article.text();
    assert.equal(article.status, 200);
    for (const expected of [notice, '<main lang="pt-PT"', 'name="robots" content="noindex, follow"', `rel="canonical" href="https://figueirahome.pt/blog/${slug}"`, `href="/${locale}/blog"`, `href="/${locale}/contacto"`]) {
      assert.ok(html.includes(expected), `${locale}: missing ${expected}`);
    }
    const missing = await fetch(`http://127.0.0.1:3127/${locale}/blog/artigo-inexistente`);
    assert.equal(missing.status, 404);
    console.log(`${locale}: index, current Portuguese article and missing article verified`);
  }
}
main().catch((error) => { console.error(error); process.exitCode = 1; });
