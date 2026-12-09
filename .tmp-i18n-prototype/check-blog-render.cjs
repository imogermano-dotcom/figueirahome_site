// Read-only local SSR check; never submits a form or contacts external services.
const assert = require('node:assert/strict');
const translated = 'comprar-ou-arrendar-casa-saiba-qual-a-melhor-opcao-para-si';
const fallback = 'faca-pequenas-reparacoes';
async function check(locale) {
  const response = await fetch(`http://127.0.0.1:3127/${locale}/blog/${translated}`);
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(html, /noindex/);
  assert.ok(html.includes(locale === 'en' ? 'This translated article is a draft' : 'Cet article traduit est provisoire'));
  assert.ok(html.includes(locale === 'en' ? 'Buying or renting a home' : 'Acheter ou louer un logement'));
  assert.ok(html.includes(locale === 'en' ? 'All articles' : 'Tous les articles'));
  const missing = await fetch(`http://127.0.0.1:3127/${locale}/blog/${fallback}`);
  assert.equal(missing.status, 200);
  const fallbackHtml = await missing.text();
  assert.ok(fallbackHtml.includes(locale === 'en' ? 'This article is currently available in Portuguese.' : 'Cet article est actuellement disponible en portugais.'));
  assert.match(fallbackHtml, /lang="pt-PT"/);
}
Promise.all(['en','fr'].map(check)).then(() => console.log('Translated and fallback blog pages: local SSR checks passed.')).catch((error) => { console.error(error); process.exitCode = 1; });
