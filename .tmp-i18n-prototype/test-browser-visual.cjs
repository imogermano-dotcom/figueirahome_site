const { chromium } = require('C:/Users/joaoa/AppData/Local/npm-cache/_npx/d537ee5ee2a13f03/node_modules/playwright');
async function main() {
  const browser = await chromium.launch({ headless:true, executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe' });
  try {
    for (const width of [390,1440]) for (const path of ['imoveis','recrutamento']) {
      const context = await browser.newContext({ viewport:{ width, height:900 } });
      await context.route('**/*', async (route) => {
        if (new URL(route.request().url()).origin === 'http://127.0.0.1:3129') await route.continue(); else await route.abort();
      });
      const page = await context.newPage();
      await page.goto(`http://127.0.0.1:3129/en/${path}`, { waitUntil:'domcontentloaded' });
      await page.getByRole('button', { name:'Reject', exact:true }).click();
      await page.screenshot({ path:`visual-${path}-${width}.png`, fullPage:false });
      console.log(`${path} ${width}px: viewport captured`);
      await context.close();
    }
  } finally { await browser.close(); }
}
main().catch((error) => { console.error(error.message); process.exitCode = 1; });
