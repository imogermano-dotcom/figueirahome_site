// Local preview only. External requests are blocked, no forms are submitted.
const { chromium } = require('C:/Users/joaoa/AppData/Local/npm-cache/_npx/d537ee5ee2a13f03/node_modules/playwright');
const assert = require('node:assert/strict');
async function main() {
  const browser = await chromium.launch({headless:true,executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe'});
  try {
    for (const [locale,heading,notice] of [
      ['en','Your Property in the Best Hands','translation in progress'],
      ['fr','Votre bien entre les meilleures mains','traduction en cours'],
    ]) {
      const page = await browser.newPage();
      await page.route('**/*',route => new URL(route.request().url()).origin === 'http://localhost:3134' ? route.continue() : route.abort());
      await page.goto('http://localhost:3134/'+locale+'/servicos',{waitUntil:'domcontentloaded'});
      assert.match(await page.locator('h1').first().innerText(),new RegExp(heading,'i'));
      assert.match(await page.locator('[role=status]').first().innerText(),new RegExp(notice,'i'));
      assert.equal(await page.locator('h1 span[lang="'+locale+'"]').count() > 0,true);
      assert.equal(await page.locator('form.form').getAttribute('lang'),locale);
      assert.match(await page.locator('meta[name=robots]').getAttribute('content'),/noindex/);
      assert.match(await page.locator('link[rel=canonical]').getAttribute('href'),/\/servicos$/);
      assert.match(await page.locator('.cases').innerText(),/FH2560/);
      assert.match(await page.locator('.cases').innerText(),/420\.000/);
      assert.equal(await page.locator('.contact__direct a[href^="https://wa.me/"]').evaluate(e => e.closest('[lang]').getAttribute('lang')),'pt-PT');
      assert.equal(await page.locator('.contact__list li span[lang="'+locale+'"]').count(),4);
      assert.equal(await page.locator('img[lang="'+locale+'"][alt]').count() >= 2,true);
      const imageTranslation=page.locator('.preco__translation');
      assert.equal(await imageTranslation.getAttribute('lang'),locale);
      for (const amount of ['350','380','290']) assert.match(await imageTranslation.innerText(),new RegExp(amount));
      console.log(locale+': partial content, language, values and noindex verified');
      await page.close();
    }
  } finally {await browser.close();}
}
main().catch(error => {console.error(error.message);process.exitCode=1;});
