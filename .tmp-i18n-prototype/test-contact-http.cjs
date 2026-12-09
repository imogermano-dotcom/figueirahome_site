// HTTP checks only: this does not exercise browser hydration or form submission.
const assert = require('node:assert/strict');

async function main() {
  for (const [locale, lang, title] of [['pt', 'pt-PT', 'Enviar pedido'], ['en', 'en-GB', 'Send enquiry'], ['fr', 'fr-FR', 'Envoyer la demande']]) {
    const response = await fetch(`http://127.0.0.1:3129${locale === 'pt' ? '' : `/${locale}`}/contacto`);
    const html = await response.text();
    assert.equal(response.status, 200);
    for (const expected of [`lang="${lang}"`, 'name="request_type"', 'name="privacy_consent"', 'value="avaliacao"', title, 'hrefLang="en-GB"', 'hrefLang="fr-FR"']) {
      assert.ok(html.includes(expected), `${locale}: missing ${expected}`);
    }
    console.log(`${locale}: SSR contact fields and language metadata present`);
  }
  const invalid = await fetch('http://127.0.0.1:3129/api/leads', {
    method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ name: 'unexpected' }),
  });
  assert.equal(invalid.status, 400);
  console.log('Local proxy rejects an unexpected payload');
}
main().catch((error) => { console.error(error); process.exitCode = 1; });
