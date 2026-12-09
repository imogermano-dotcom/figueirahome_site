// Local browser test. Blocks every external request; the local proxy intercepts leads.
const { chromium } = require('C:/Users/joaoa/AppData/Local/npm-cache/_npx/d537ee5ee2a13f03/node_modules/playwright');
const assert = require('node:assert/strict');

async function main() {
  const browser = await chromium.launch({ headless: true, executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe' });
  try {
    for (const width of [390, 1440]) for (const [locale, success] of [['en', 'Your enquiry has been received. Our team will contact you.'], ['fr', 'Votre demande a été reçue. Notre équipe vous contactera.']]) {
      for (const path of ['/contacto', '/imoveis/apartamento-t2-terraco-piscina-buarcos?ref=p1']) {
        const context = await browser.newContext({ viewport:{ width, height:900 } });
        await context.route('**/*', async (route) => {
          const url = new URL(route.request().url());
          if (url.origin === 'http://127.0.0.1:3129') await route.continue(); else await route.abort();
        });
        const page = await context.newPage();
        await page.goto(`http://127.0.0.1:3129/${locale}${path}`, { waitUntil:'domcontentloaded' });
        await page.getByRole('button', { name: locale === 'en' ? 'Reject' : 'Refuser', exact:true }).click();
        await page.locator('input[name="name"]').fill('QA local');
        await page.locator('input[name="email"]').fill('qa@example.invalid');
        await page.locator('select[name="request_type"]').selectOption('avaliacao');
        await page.locator('textarea[name="message"]').fill('Mensagem de teste local.');
        await page.locator('input[name="privacy_consent"]').check();
        await page.locator('form button[type="submit"]').click();
        await page.getByText(success, { exact:true }).waitFor({ timeout:10000 });
        assert.equal(await page.locator('input[name="name"]').inputValue(), '');
        console.log(`${width}px ${locale} ${path}: validated local response and reset`);
        await context.close();
      }
    }
  } finally { await browser.close(); }
}
main().catch((error) => { console.error(error.message); process.exitCode = 1; });
