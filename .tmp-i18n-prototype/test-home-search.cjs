// Local preview test. External requests are blocked; search navigation is mocked.
const {chromium}=require('C:/Users/joaoa/AppData/Local/npm-cache/_npx/d537ee5ee2a13f03/node_modules/playwright');
const assert=require('node:assert/strict');
async function main() {
  const browser=await chromium.launch({headless:true,executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe'});
  try {
    for(const [locale,heading,button] of [['pt','Pesquisa Rápida','Pesquisar'],['en','Quick Search','Search'],['fr','Recherche rapide','Rechercher']]) {
      const page=await browser.newPage();
      let submitted=null;
      await page.route('**/*',route => {
        const url=new URL(route.request().url());
        if(url.origin!=='http://localhost:3134') return route.abort();
        if(route.request().isNavigationRequest() && url.pathname.endsWith('/imoveis')) {
          submitted=url;
          return route.fulfill({status:200,contentType:'text/html',body:'<p>Local test</p>'});
        }
        return route.continue();
      });
      await page.goto('http://localhost:3134/'+(locale==='pt'?'':locale),{waitUntil:'domcontentloaded'});
      const hero=page.locator('.hero-experience');
      assert.equal(await hero.getAttribute('lang'),locale);
      const heroTarget=locale==='pt'?'/imoveis':'/'+locale+'/imoveis';
      assert.equal(await hero.locator('.hero-btns a').first().getAttribute('href'),heroTarget);
      assert.match(await hero.locator('h1').innerText(),/Figueira da Foz/);
      if(locale!=='pt') {
        const expected=locale==='en'?/Featured\s+Properties/i:/Biens\s+en vedette/i;
        assert.match(await page.locator('h2.section-title').first().innerText(),expected);
        assert.match(await page.locator('meta[name=robots]').getAttribute('content'),/noindex/);
        assert.match(await page.locator('[role=status]').first().innerText(),locale==='en'?/translation in progress/i:/traduction en cours/i);
        const data=require('../src/content/site-translations/home-dados-'+locale+'.json');
        const title=data.segments.find(item=>item.id==='services.0.1').text;
        assert.equal(await page.getByText(title,{exact:true}).first().getAttribute('lang'),locale);
        assert.equal(await page.locator('a[href="/'+locale+'/contacto?pedido=avaliacao"]').count() >= 1,true);
        assert.equal(await page.getByText('Ana Carvalho',{exact:true}).count(),1);
      }
      const form=page.locator('form[lang="'+locale+'"]');
      assert.equal(await form.locator('h2').innerText(),heading);
      assert.equal(await form.getAttribute('action'),locale==='pt'?'/imoveis':'/'+locale+'/imoveis');
      await form.locator('select[name=negocio]').selectOption('arrendar');
      await form.locator('select[name=tipo]').selectOption('Moradia');
      await form.locator('select[name=preco_max]').selectOption('300000');
      await form.getByRole('button',{name:button}).click();
      await page.waitForURL(/imoveis/);
      assert.equal(submitted.searchParams.get('negocio'),'arrendar');
      assert.equal(submitted.searchParams.get('tipo'),'Moradia');
      assert.equal(submitted.searchParams.get('preco_max'),'300000');
      console.log(locale+': localized search preserves filter values');
      await page.close();
    }
  } finally {await browser.close();}
}
main().catch(error=>{console.error(error.message);process.exitCode=1;});
