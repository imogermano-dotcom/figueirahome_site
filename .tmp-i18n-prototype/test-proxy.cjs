// Local-only test proxy. Never forwards a lead; accepts only the fake QA payload.
const http = require('http');
http.createServer((req, res) => {
  if (req.url.startsWith('/api/')) {
    let raw = '';
    req.on('data', (chunk) => { raw += chunk; if (raw.length > 8192) req.destroy(); });
    req.on('end', () => {
      try {
        const data = JSON.parse(raw);
        let ok = false;
        if (req.url === '/api/leads') {
          const validSource = data.source === 'form' && data.property_id === undefined || data.source === 'property_detail' && data.property_id === 'p1';
          ok = validSource && data.name === 'QA local' && data.email === 'qa@example.invalid' &&
            data.request_type === 'avaliacao' && data.message === 'Mensagem de teste local.' && data.privacy_consent === true;
        } else if (req.url === '/api/recrutamento') {
          ok = data.name === 'QA local' && data.email === 'qa@example.invalid' && data.phone === '999999999' && data.location === 'Teste' &&
            data.motivation === 'Mensagem de teste local.' && data.contact_preference === 'Qualquer horário' && data.privacy_consent === true &&
            data.whatsapp_consent === false && Array.isArray(data.answers) && data.answers.length === 10 && data.answers.every((value) => value === 0);
        } else if (req.url === '/api/quiz-report') {
          ok = data.name === 'QA local' && data.email === 'qa@example.invalid' && data.privacy_consent === true && data.score === 30 &&
            data.level === 'muito_alinhado' && Array.isArray(data.breakdown) && data.breakdown.length === 10 && data.breakdown.every((entry) => entry.pontos === 3);
        }
        console.log(ok ? 'PAYLOAD_EXPECTED' : 'PAYLOAD_INVALID');
        res.writeHead(ok ? 200 : 400, { 'content-type': 'application/json' }); res.end(JSON.stringify({ ok }));
      } catch { res.writeHead(400); res.end(); }
    });
    return;
  }
  const upstream = http.request({ hostname:'127.0.0.1', port:3127, path:req.url, method:req.method, headers:{ ...req.headers, host:'127.0.0.1:3127' } }, (response) => {
    res.writeHead(response.statusCode, response.headers); response.pipe(res);
  });
  upstream.on('error', () => { res.writeHead(502); res.end(); });
  req.pipe(upstream);
}).listen(3129, '127.0.0.1', () => console.log('PROXY_LOCAL_READY'));
