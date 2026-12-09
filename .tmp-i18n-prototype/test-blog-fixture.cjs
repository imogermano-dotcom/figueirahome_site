const assert = require('node:assert/strict');
async function main() {
  const slug = 'tudo-o-que-voce-precisa-saber-sobre-herancas-em-portugal';
  const listing = await fetch('http://127.0.0.1:3127/en/blog');
  const listingHtml = await listing.text();
  assert.equal(listing.status, 200);
  assert.ok(listingHtml.includes('<h2 lang="en-GB" class="text-xl font-bold">LOCAL TEST'));
  assert.ok(listingHtml.includes('Some articles are currently available in Portuguese.'));
  const response = await fetch(`http://127.0.0.1:3127/en/blog/${slug}`);
  const html = await response.text();
  assert.equal(response.status, 200);
  assert.ok(html.includes('LOCAL TEST'));
  assert.ok(html.includes('<article lang="en-GB"'));
  assert.ok(!html.includes('This article is currently available in Portuguese.'));
  assert.ok(html.includes('name="robots" content="noindex, follow"'));
  console.log('Fixture local: SSR uses current English artifact and keeps noindex.');
}
main().catch((error) => { console.error(error); process.exitCode = 1; });
