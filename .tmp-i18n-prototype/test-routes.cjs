const paths = ['/', '/contacto', '/blog/tudo-o-que-voce-precisa-saber-sobre-herancas-em-portugal', '/blog/nao-existe', '/en', '/fr', '/en/nao-existe', '/en/imoveis/apartamento-t2-terraco-piscina-buarcos', '/en/imoveis/inexistente', '/nao-existe'];
(async () => {
  for (const path of paths) {
    const response = await fetch(`http://127.0.0.1:${process.argv[2] || '3127'}${path}`);
    const html = await response.text();
    console.log(path, response.status, html.match(/<html[^>]*lang="([^"]+)/)?.[1] || html.slice(0, 160), html.includes('Property not found') ? 'property-404' : '');
  }
})().catch(() => { process.exitCode = 1; });
