const { chromium } = require('C:/Users/joaoa/AppData/Local/npm-cache/_npx/d537ee5ee2a13f03/node_modules/playwright');
const assert = require('node:assert/strict');
async function main() {
  const browser = await chromium.launch({ headless:true, executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe' });
  try {
    for (const width of [390,1440]) {
      const context = await browser.newContext({viewport:{width,height:900}});
      await context.route('**/*', async (route) => { if (new URL(route.request().url()).origin === 'http://127.0.0.1:3129') await route.continue(); else await route.abort(); });
      const page = await context.newPage();
      await page.goto('http://127.0.0.1:3129/en/test-gallery-local',{waitUntil:'domcontentloaded'});
      await page.getByRole('button',{name:'Reject',exact:true}).click();
      await page.getByRole('button',{name:'Enlarge photograph',exact:true}).click();
      const dialog = page.getByRole('dialog');
      await dialog.waitFor({state:'visible'});
      assert.ok((await dialog.getAttribute('aria-label')).includes('1 of 2'));
      await dialog.getByRole('button',{name:'Next image',exact:true}).click();
      assert.ok((await dialog.getAttribute('aria-label')).includes('2 of 2'));
      await page.keyboard.press('Escape');
      await dialog.waitFor({state:'hidden'});
      console.log(`${width}px: gallery, next image and Escape verified`);
      await context.close();
    }
  } finally { await browser.close(); }
}
main().catch((error) => { console.error(error.message); process.exitCode=1; });
