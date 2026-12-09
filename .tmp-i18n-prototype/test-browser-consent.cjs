// Local-only browser test; abort external requests including analytics.
const { chromium } = require('C:/Users/joaoa/AppData/Local/npm-cache/_npx/d537ee5ee2a13f03/node_modules/playwright');
const assert = require('node:assert/strict');
async function main() {
  const browser = await chromium.launch({ headless:true, executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe' });
  try {
    for (const width of [390, 1440]) {
      const context = await browser.newContext({ viewport:{ width, height:900 } });
      await context.route('**/*', async (route) => {
        if (new URL(route.request().url()).origin === 'http://127.0.0.1:3129') await route.continue(); else await route.abort();
      });
      const page = await context.newPage();
      await page.goto('http://127.0.0.1:3129/en/contacto?source=local-test', { waitUntil:'domcontentloaded' });
      const banner = page.locator('.cookie-banner');
      await banner.waitFor({ state:'visible' });
      await page.getByRole('button', { name:'Reject', exact:true }).click();
      assert.equal(await page.evaluate(() => localStorage.getItem('fh_cookie_consent')), 'rejected');
      await page.reload({ waitUntil:'domcontentloaded' });
      await banner.waitFor({ state:'hidden' });
      if (width < 768) await page.getByRole('button', { name:'Open menu', exact:true }).click();
      await page.locator('.language-switcher select:visible').selectOption('fr');
      await page.waitForURL('**/fr/contacto?source=local-test');
      await page.locator('.cookie-banner').waitFor({ state:'hidden' });
      await page.getByRole('button', { name:'Préférences des cookies', exact:true }).click();
      await page.getByRole('button', { name:'Accepter', exact:true }).click();
      assert.equal(await page.evaluate(() => localStorage.getItem('fh_cookie_consent')), 'accepted');
      await page.reload({ waitUntil:'domcontentloaded' });
      await page.locator('.cookie-banner').waitFor({ state:'hidden' });
      console.log(`${width}px: rejection, language switch with query, preferences and acceptance verified`);
      await context.close();
    }
  } finally { await browser.close(); }
}
main().catch((error) => { console.error(error.message); process.exitCode = 1; });
