const assert = require('node:assert/strict');

async function main() {
  for (const [locale, lang, notice] of [
    ['en', 'en-GB', 'This policy is currently available in Portuguese'],
    ['fr', 'fr-FR', 'Cette politique est actuellement disponible en portugais'],
  ]) {
    for (const slug of ['politica-privacidade', 'politica-cookies']) {
      const response = await fetch(`http://127.0.0.1:3127/${locale}/${slug}`);
      const html = await response.text();
      assert.equal(response.status, 200);
      for (const expected of [`lang="${lang}"`, '<main lang="pt-PT"', notice, 'name="robots" content="noindex, follow"', `rel="canonical" href="https://figueirahome.pt/${slug}"`]) {
        assert.ok(html.includes(expected), `${locale}/${slug}: missing ${expected}`);
      }
      if (slug === 'politica-cookies') assert.ok(!html.includes('incluindo o do seletor de idioma (Google Translate)'));
      console.log(`${locale}/${slug}: Portuguese fallback labelled and excluded from indexing`);
    }
  }
}
main().catch((error) => { console.error(error); process.exitCode = 1; });
