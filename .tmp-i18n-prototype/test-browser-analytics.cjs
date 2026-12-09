const { chromium } = require('C:/Users/joaoa/AppData/Local/npm-cache/_npx/d537ee5ee2a13f03/node_modules/playwright');
const assert = require('node:assert/strict');
async function main() {
  const browser = await chromium.launch({ headless:true, executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe' });
  try {
    for (const [locale, reject, preferences, accept] of [
      ['en','Reject','Cookie preferences','Accept'],
      ['fr','Refuser','Préférences des cookies','Accepter'],
    ]) {
      const context = await browser.newContext();
      const external = [];
      await context.route('**/*', async (route) => {
        const url = new URL(route.request().url());
        if (url.origin === 'http://127.0.0.1:3129') await route.continue();
        else { external.push(url.hostname); await route.abort(); }
      });
      const page = await context.newPage();
      await page.goto(`http://127.0.0.1:3129/${locale}/contacto`, { waitUntil:'domcontentloaded' });
      await page.locator('.cookie-banner').waitFor({ state:'visible' });
      assert.equal(await page.locator('script[src*="googletagmanager.com"]').count(), 0);
      assert.equal(await page.locator('#meta-pixel-init').count(), 0);
      await page.getByRole('button', { name:reject, exact:true }).click();
      await page.reload({ waitUntil:'domcontentloaded' });
      await page.locator('.cookie-banner').waitFor({ state:'hidden' });
      assert.equal(await page.locator('script[src*="googletagmanager.com"]').count(), 0);
      assert.equal(await page.locator('#meta-pixel-init').count(), 0);
      assert.ok(!external.includes('www.googletagmanager.com') && !external.includes('connect.facebook.net'));
      await page.getByRole('button', { name:preferences, exact:true }).click();
      const ga = page.waitForRequest((request) => new URL(request.url()).hostname === 'www.googletagmanager.com');
      const meta = page.waitForRequest((request) => new URL(request.url()).hostname === 'connect.facebook.net');
      await page.getByRole('button', { name:accept, exact:true }).click();
      await Promise.all([ga, meta]);
      assert.ok(external.includes('www.googletagmanager.com') && external.includes('connect.facebook.net'));
      console.log(`${locale}: no analytics before/rejected; both requested only after acceptance and blocked locally`);
      await context.close();
    }
  } finally { await browser.close(); }
}
main().catch((error) => { console.error(error.message); process.exitCode = 1; });
