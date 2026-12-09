(async () => {
  const response = await fetch(`http://127.0.0.1:${process.argv[2]}${process.argv[3]}`);
  const html = await response.text();
  console.log(response.status, html.match(/<html[^>]*lang="([^"]+)/)?.[1] || html.slice(0, 160));
})().catch(() => { process.exitCode = 1; });
