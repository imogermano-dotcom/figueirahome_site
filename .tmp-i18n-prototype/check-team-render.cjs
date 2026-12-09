// Read-only checks against the local prototype; no form submissions.
const assert = require('node:assert/strict');
const fs = require('node:fs');

async function main() {
  for (const locale of ['en','fr']) {
    const drafts = JSON.parse(fs.readFileSync(`src/content/team-translations/${locale}.json`, 'utf8'));
    assert.equal(Object.keys(drafts).length, 7);
    for (const [id, draft] of Object.entries(drafts)) {
      const response = await fetch(`http://127.0.0.1:3127/${locale}/consultores/${id}`);
      assert.equal(response.status, 200, `${locale}/${id}`);
      const html = await response.text();
      assert.ok(html.includes(draft.segments[0].text), `${locale}/${id}: role`);
      assert.ok(html.includes(locale === 'en' ? 'Draft translation' : 'Traduction provisoire'), `${locale}/${id}: draft notice`);
      assert.ok(html.includes(locale === 'en' ? 'Associated properties' : 'Biens associés'), `${locale}/${id}: page labels`);
      assert.match(html, /noindex/);
      assert.ok(html.includes(`https://figueirahome.pt/consultores/${id}`), `${locale}/${id}: Portuguese canonical`);
    }
  }
  console.log('All seven consultant profiles: EN/FR SSR draft checks passed.');
}
main().catch((error) => { console.error(error); process.exitCode = 1; });
