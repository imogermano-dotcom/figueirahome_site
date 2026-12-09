// Read-only checks; never print credentials, URLs, rows or provider messages.
require('@next/env').loadEnvConfig(process.cwd());
const { createClient } = require('@supabase/supabase-js');
async function check(label, key) {
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !key) { console.log(`${label}: configuração ausente`); return; }
  try {
    const client = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL, key, { auth: { persistSession: false, autoRefreshToken: false } });
    const { error, status } = await client.from('imoveis').select('imovel_ref', { head: true }).eq('publicado', true).limit(1);
    console.log(`${label}: ${error ? `HTTP ${status || 'indisponível'}` : 'leitura autorizada'}`);
  } catch { console.log(`${label}: erro de ligação`); }
}
(async () => {
  if (!process.argv.includes('--rest-only')) {
    await check('Chave de serviço', process.env.SUPABASE_SERVICE_ROLE_KEY);
    await check('Chave pública', process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY);
  }
  try {
    const origin = new URL(process.env.NEXT_PUBLIC_SUPABASE_URL).origin;
    const fields = process.argv.includes('--fields');
    const select = fields ? 'imovel_ref,publicado,disponibilidade,natureza,quartos,zona,freguesia,concelho,titulo,descricao,venda_preco,arrendamento_preco' : 'imovel_ref';
    const query = new URLSearchParams({ select, publicado: 'eq.true', limit: fields ? '501' : '1' });
    if (process.argv.includes('--worker-query')) { query.set('disponibilidade', 'eq.Disponível'); query.set('order', 'data_criacao.desc'); }
    const response = await fetch(`${origin}/rest/v1/imoveis?${query}`, {
      method: fields ? 'GET' : 'HEAD', headers: { apikey: process.env.SUPABASE_SERVICE_ROLE_KEY }, signal: AbortSignal.timeout(20_000),
    });
    console.log(`REST apikey apenas: ${response.ok ? 'leitura autorizada' : `HTTP ${response.status}`}`);
    if (response.ok && fields) {
      const rows = await response.json();
      const counts = new Map();
      for (const row of rows) counts.set(row.imovel_ref, (counts.get(row.imovel_ref) || 0) + 1);
      console.log(`Campos consultados: ${rows.length} linhas; ${[...counts.values()].filter((n) => n > 1).length} referências repetidas.`);
      const bad = rows.filter((row) => {
        const textFields = ['imovel_ref','disponibilidade','natureza','zona','freguesia','concelho','titulo','descricao'];
        return textFields.some((field) => row[field] !== null && typeof row[field] !== 'string') ||
          (row.publicado !== null && typeof row.publicado !== 'boolean') ||
          (row.quartos !== null && (typeof row.quartos !== 'number' || !Number.isFinite(row.quartos))) ||
          ['venda_preco','arrendamento_preco'].some((field) => row[field] !== null && ((typeof row[field] !== 'number' && typeof row[field] !== 'string') || !Number.isFinite(Number(row[field]))));
      });
      console.log(`Linhas com tipos inesperados: ${bad.length}.`);
      const lengths = rows.map((row) => new TextEncoder().encode(row.descricao || '').byteLength);
      console.log(`Maior descrição: ${Math.max(0, ...lengths)} bytes; acima de 6.000 bytes: ${lengths.filter((n) => n > 6000).length}.`);
    }
  } catch { console.log('REST apikey apenas: erro de ligação'); }
})();
