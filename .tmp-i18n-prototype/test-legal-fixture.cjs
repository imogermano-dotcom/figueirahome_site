const assert = require('node:assert/strict');
async function main() {
  const response = await fetch('http://127.0.0.1:3127/en/politica-privacidade');
  const html = await response.text();
  assert.equal(response.status, 200);
  assert.ok(html.includes('Draft translation — review required before publication.'));
  assert.ok(html.includes('LOCAL TEST'));
  assert.ok(html.includes('href="mailto:geral@figueirahome.pt"'));
  assert.ok(html.includes('name="robots" content="noindex, follow"'));
  assert.ok(!html.includes('This policy is currently available in Portuguese.'));
  console.log('Legal fixture: unreviewed SSR text, original links and noindex verified');
}
main().catch((error) => { console.error(error); process.exitCode = 1; });
