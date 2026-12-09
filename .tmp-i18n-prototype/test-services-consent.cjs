// All non-local requests are blocked and the lead API is mocked in-browser.
const { chromium } = require('C:/Users/joaoa/AppData/Local/npm-cache/_npx/d537ee5ee2a13f03/node_modules/playwright');
const assert = require('node:assert/strict');

async function main() {
  const browser = await chromium.launch({ headless:true, executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe' });
  try {
    for (const [locale, path, consentError, sent] of [
      ['pt','/servicos','Confirme que autoriza o tratamento dos seus dados.','Pedido enviado'],
      ['en','/en/servicos','Please confirm that you consent to your data being processed.','Enquiry sent'],
      ['fr','/fr/servicos','Veuillez confirmer que vous autorisez le traitement de vos données.','Demande envoyée'],
    ]) {
    const page = await browser.newPage();
    const requests = [];
    await page.route('**/*', async route => {
      const url = new URL(route.request().url());
      if (url.origin !== 'http://localhost:3134') return route.abort();
      if (url.pathname === '/api/leads') {
        requests.push(route.request().postDataJSON());
        return route.fulfill({status:200, contentType:'application/json', body:'{}'});
      }
      return route.continue();
    });
    await page.goto('http://localhost:3134' + path, {waitUntil:'domcontentloaded'});
    await page.waitForFunction(() => Object.keys(document.querySelector('#nome') || {}).some(key => key.startsWith('__reactProps$')));
    await page.locator('#nome').fill('Teste local');
    await page.locator('#telefone').fill('900000000');
    await page.locator('#email').fill('teste@example.invalid');
    await page.locator('form button[type=submit]').click();
    await page.getByText(consentError, {exact:true}).waitFor();
    assert.equal(requests.length,0);
    assert.equal(await page.locator('#rgpd').getAttribute('aria-invalid'),'true');
    await page.locator('#rgpd').check();
    await page.locator('form button[type=submit]').click();
    await page.getByText(sent, {exact:true}).waitFor();
    assert.equal(requests.length,1);
    assert.equal(requests[0].privacy_consent,true);
    assert.equal(requests[0].request_type,'servicos');
    assert.equal(await page.locator('form').count(),0);
    console.log(locale + ': bloqueio sem consentimento e envio simulado com consentimento verificados.');
    await page.close();
    }
  } finally { await browser.close(); }
}
main().catch(error => { console.error(error.message); process.exitCode=1; });
