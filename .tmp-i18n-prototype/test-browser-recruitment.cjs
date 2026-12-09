// Only fake data; the local proxy intercepts every API route and external traffic is blocked.
const { chromium } = require('C:/Users/joaoa/AppData/Local/npm-cache/_npx/d537ee5ee2a13f03/node_modules/playwright');
const assert = require('node:assert/strict');
const proxyOrigin = 'http://127.0.0.1:3129';
const pageOrigin = 'http://127.0.0.1:3127';
async function main() {
  const browser = await chromium.launch({ headless:true, executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe' });
  try {
    const cases = [
      ['en','Reject','Your result: 30/30 points','Your report has been sent. Please check your email.','Your application has been received.','Retake questionnaire','Your result: 0/30 points'],
      ['fr','Refuser','Ton résultat: 30/30 points','Ton rapport a été envoyé. Vérifie ton email.','Ta candidature a été reçue.','Recommencer le questionnaire','Ton résultat: 0/30 points'],
    ];
    for (const [width, [locale, reject, result, reportSent, applicationSent, restart, zero]] of [390, 1440].flatMap((width) => cases.map((entry) => [width, entry]))) {
      const context = await browser.newContext({
        viewport: { width, height: 900 },
        bypassCSP: process.env.RECRUITMENT_QA_DEV === '1',
      });
      await context.route('**/*', async (route) => {
        const url = new URL(route.request().url());
        if (url.origin !== pageOrigin) return route.abort();
        if (url.pathname.startsWith('/api/')) {
          const response = await route.fetch({ url: new URL(url.pathname + url.search, proxyOrigin).href, maxRedirects: 0 });
          return route.fulfill({ response });
        }
        return route.continue();
      });
      const page = await context.newPage();
      const browserErrors = [];
      page.on('pageerror', (error) => browserErrors.push(error.message));
      page.on('console', (message) => {
        if (message.type() === 'error') browserErrors.push(message.text());
      });
      const navigation = await page.goto(`${pageOrigin}/${locale}/recrutamento`, { waitUntil:'load' });
      assert.equal(navigation.status(), 200);
      if (process.env.RECRUITMENT_QA_DEV !== '1') {
        assert.match(navigation.headers()['content-security-policy'] ?? '', /script-src 'self'/);
      }
      const rejectButton = page.getByRole('button', { name:reject, exact:true });
      while (await rejectButton.isVisible() && await page.evaluate(() => performance.now() < 20000)) {
        await rejectButton.click({ timeout: 2000 }).catch((error) => {
          if (error.name !== 'TimeoutError') throw error;
        });
        await page.locator('.cookie-banner').waitFor({ state: 'hidden', timeout: 500 }).catch((error) => {
          if (error.name !== 'TimeoutError') throw error;
        });
      }
      await page.waitForFunction(() => localStorage.getItem('fh_cookie_consent') === 'rejected', null, { timeout: 8000 }).catch((error) => {
        throw new Error(`${error.message}\n${browserErrors.slice(0, 8).join('\n')}`);
      });
      await page.locator('.cookie-banner').waitFor({ state: 'hidden' });
      const finalLink = page.locator('main section').filter({
        has: page.getByRole('heading', { name: locale === 'en' ? /Maybe you don’t need/ : /changer de cap/ }),
      }).getByRole('link');
      await finalLink.evaluate((link) => link.scrollIntoView({ block: 'center', behavior: 'instant' }));
      const mobileLink = page.locator('main .pb-safe a');
      if (width === 390) {
        await mobileLink.waitFor({ timeout: 5000 }).catch(async (error) => {
          const state = await page.evaluate(() => ({
            scrollY, innerHeight, innerWidth,
            bars: document.querySelectorAll('.pb-safe').length,
            scrollHeight: document.documentElement.scrollHeight,
          }));
          throw new Error(`${error.message}\n${JSON.stringify(state)}\n${browserErrors.slice(0, 5).join('\n')}`);
        });
      }
      else assert.equal(await mobileLink.isVisible(), false);
      await finalLink.click();
      assert.equal(new URL(page.url()).hash, '#quiz');
      const simulator = page.locator('#simulador');
      const slider = simulator.locator('input[type="range"]');
      await slider.waitFor();
      const before = await simulator.locator('table tbody').innerText();
      assert.equal(await slider.getAttribute('aria-label'), locale === 'en' ? 'Desired annual net income' : 'Revenu net annuel souhaité');
      await slider.focus();
      await page.keyboard.press('End');
      await page.waitForFunction((previous) => document.querySelector('#simulador table tbody')?.innerText !== previous, before);
      assert.equal(await slider.inputValue(), '120000');
      await simulator.getByText(locale === 'en' ? 'They do not constitute a guarantee of results.' : 'Elles ne constituent pas une garantie de résultats.', {exact:false}).waitFor();
      for (let i=0; i<10; i++) {
        const question = page.locator('#quiz h3');
        const previous = await question.textContent();
        await page.locator('#quiz .grid button').first().click();
        if (i < 9) await page.waitForFunction((old) => document.querySelector('#quiz h3')?.textContent !== old, previous);
      }
      await page.getByText(result, { exact:true }).waitFor();
      const saved = await page.evaluate(() => JSON.parse(localStorage.getItem('quiz_perfil')));
      assert.equal(saved.score, 30); assert.deepEqual(saved.answers, Array(10).fill(0));
      await page.locator('input[name="report_name"]').fill('QA local');
      await page.locator('input[name="report_email"]').fill('qa@example.invalid');
      await page.locator('input[name="report_privacy_consent"]').check();
      await page.locator('#quiz form button[type="submit"], #quiz form button:not([type])').click();
      await page.getByText(reportSent, { exact:true }).waitFor();
      for (const [name,value] of [['name','QA local'],['email','qa@example.invalid'],['phone','999999999'],['location','Teste']]) await page.locator(`#formulario input[name="${name}"]`).fill(value);
      await page.locator('#formulario textarea[name="motivation"]').fill('Mensagem de teste local.');
      await page.locator('#formulario input[name="privacy_consent"]').check();
      await page.locator('#formulario form button').click();
      await page.getByText(applicationSent, { exact:true }).waitFor();
      await page.getByRole('button', { name:restart, exact:true }).click();
      for (let i=0; i<10; i++) {
        const previous = await page.locator('#quiz h3').textContent();
        await page.locator('#quiz .grid button').last().click();
        if (i < 9) await page.waitForFunction((old) => document.querySelector('#quiz h3')?.textContent !== old, previous);
      }
      await page.getByText(zero, { exact:true }).waitFor();
      console.log(`${locale} at ${width}px: 10 answers, score, report and recruitment payload verified locally`);
      await context.close();
    }
  } finally { await browser.close(); }
}
main().catch((error) => { console.error(error.message); process.exitCode = 1; });
