const assert = require('node:assert/strict');
async function main() {
  const slug = 'apartamento-t2-terraco-piscina-buarcos';
  for (const [locale, lang, notice, formLabel, sampleNotice] of [
    ['en', 'en-GB', 'The latest property description is currently available in Portuguese.', 'Send enquiry', 'Local preview: this is an example property.'],
    ['fr', 'fr-FR', 'La description actuelle du bien est disponible en portugais.', 'Envoyer la demande', 'Aperçu local : ce bien est un exemple.'],
  ]) {
    const listing = await fetch(`http://127.0.0.1:3127/${locale}/imoveis?tipo=Moradia&negocio=comprar`);
    const listingHtml = await listing.text();
    assert.equal(listing.status, 200);
    assert.ok(listingHtml.includes(`action="/${locale}/imoveis"`));
    assert.ok(listingHtml.includes('value="Moradia" selected=""'));
    assert.ok(listingHtml.includes(`/${locale}/imoveis/moradia-t3-quiaios-conforto?ref=p2`));
    assert.ok(!listingHtml.includes(`/${locale}/imoveis/apartamento-t2-terraco-piscina-buarcos?ref=p1`));
    const response = await fetch(`http://127.0.0.1:3127/${locale}/imoveis/${slug}?ref=p1`);
    const html = await response.text();
    assert.equal(response.status, 200);
    for (const expected of [`lang="${lang}"`, notice, sampleNotice, 'lang="pt-PT"', 'Terraço com piscina panorâmica', formLabel, 'name="privacy_consent"', 'name="robots" content="noindex, follow"']) {
      assert.ok(html.includes(expected), `${locale}: missing ${expected}`);
    }
    assert.ok(!html.includes('<img class="h-full w-full object-cover" src=""'));
    console.log(`${locale}: sample property, Portuguese fallback and translated form in SSR`);
  }
}
main().catch((error) => { console.error(error); process.exitCode = 1; });
