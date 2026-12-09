// Browser-only test: all external requests, including YouTube, are blocked.
const { chromium } = require('C:/Users/joaoa/AppData/Local/npm-cache/_npx/d537ee5ee2a13f03/node_modules/playwright');
const assert = require('node:assert/strict');
async function main() {
  const browser = await chromium.launch({headless:true,executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe'});
  try {
    for (const [locale,path,button,dialog] of [
      ['pt','/servicos','Ver o minifilme do imóvel','Minifilme do imóvel'],
      ['en','/en/servicos','Watch the property film','Property film'],
      ['fr','/fr/servicos','Voir le film du bien','Film du bien'],
    ]) {
      const page = await browser.newPage();
      await page.route('**/*', route => new URL(route.request().url()).origin === 'http://localhost:3134' ? route.continue() : route.abort());
      await page.goto('http://localhost:3134'+path,{waitUntil:'domcontentloaded'});
      await page.waitForFunction(() => Object.keys(document.querySelector('.case__film') || {}).some(key => key.startsWith('__reactProps$')));
      const opener = page.getByRole('button',{name:button+' FH2560'});
      await opener.click();
      const modal = page.getByRole('dialog',{name:dialog});
      await modal.waitFor();
      assert.equal(await modal.getAttribute('lang'),locale);
      assert.equal(await modal.locator('iframe').getAttribute('title'),dialog);
      await page.keyboard.press('Escape');
      await modal.waitFor({state:'detached'});
      assert.equal(await opener.evaluate(node => node === document.activeElement),true);
      console.log(locale+': video dialog, Escape and focus restoration verified');
      await page.close();
    }
  } finally { await browser.close(); }
}
main().catch(error => {console.error(error.message);process.exitCode=1;});
