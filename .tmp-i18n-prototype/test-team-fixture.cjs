const assert = require('node:assert/strict');
async function main() {
  for (const path of ['/en/quem-somos','/en/consultores/miguel-germano']) {
    const response = await fetch(`http://127.0.0.1:3127${path}`);
    const html = await response.text();
    assert.equal(response.status,200);
    assert.ok(html.includes('LOCAL TEST Diretor Comercial'));
    assert.ok(html.includes('Draft translation — review required.'));
    assert.ok(html.includes('lang="en-GB"'));
    assert.ok(html.includes('Miguel Germano'));
    assert.ok(html.includes('name="robots" content="noindex, follow"'));
    console.log(`${path}: profile artifact rendered while page remains a draft`);
  }
}
main().catch((error) => { console.error(error); process.exitCode=1; });
