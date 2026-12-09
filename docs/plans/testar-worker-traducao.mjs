// Integration test: local PGlite plus mocked HTTP. No external calls or AI spend.
import { PGlite } from '../../.tmp-translation-validation/node_modules/@electric-sql/pglite/dist/index.js';
import { readFile } from 'node:fs/promises';
import assert from 'node:assert/strict';
import { runScheduledTranslation } from '../../workers/translation/.tmp-translation-build/index.js';

const db = new PGlite();
const originalFetch = globalThis.fetch;
try {
  await db.exec('create role anon; create role authenticated; create role service_role bypassrls;');
  await db.exec(await readFile('supabase/migrations/20261101120000_translation_foundation.sql', 'utf8'));
  await db.exec("insert into public.translation_budgets values ('production',date_trunc('month',now() at time zone 'UTC')::date,5000000)");
  const home = { imovel_ref:'FH1', publicado:true, disponibilidade:'Disponível', natureza:'Moradia', quartos:2, zona:'Buarcos', freguesia:null, concelho:'Figueira da Foz', titulo:'Moradia T2', descricao:'Perto da praia.', venda_preco:200000, arrendamento_preco:null };
  const rows = [home, { ...home, imovel_ref:'FH0', publicado:false }];
  let aiCalls = 0;
  let mutateDuringCall = false;
  let mutateNumber = true;
  let failProvider = false;
  let failCatalogue = false;
  let recordLong = false;
  const longSegments = [];
  globalThis.fetch = async (input, options = {}) => {
    const target = new URL(String(input));
    if (target.hostname === 'api.anthropic.com') {
      aiCalls++;
      if (failProvider) return new Response(null, { status:503 });
      const body = JSON.parse(options.body);
      const source = JSON.parse(body.messages[0].content.slice(body.messages[0].content.indexOf('[')));
      if (recordLong) longSegments.push({ locale:body.messages[0].content.includes('British English') ? 'en' : 'fr', ids:source.map(({ id }) => id) });
      if (mutateDuringCall) { home.descricao = 'Alterado durante geração.'; mutateDuringCall = false; }
      const output = source.map(({id,text}) => ({ id, text:`Traduzido: ${mutateNumber && id === 'title' ? text.replace('T2','T3') : text}` }));
      mutateNumber = false;
      return new Response(JSON.stringify({ stop_reason:'end_turn', usage:{ input_tokens:100, output_tokens:100 }, content:[{type:'text',text:JSON.stringify(output)}] }));
    }
    assert.equal(target.hostname, 'example.supabase.co');
    assert.equal(options.headers.apikey, 'sb_secret_test_only');
    assert.equal(options.headers.Authorization, undefined);
    const path = target.pathname.replace('/rest/v1/', '');
    const body = options.body ? JSON.parse(options.body) : {};
    if (path.startsWith('rpc/')) {
      const name = path.slice(4);
      let result;
      if (name === 'claim_translation_job') result = (await db.query('select * from public.claim_translation_job()')).rows;
      else if (name === 'finish_translation_job') result = (await db.query('select public.finish_translation_job($1,$2) as result', [body.p_token,body.p_cursor])).rows[0].result;
      else if (name === 'find_property_translations') result = (await db.query('select * from public.find_property_translations($1,$2::jsonb)', [body.p_glossary_version,JSON.stringify(body.p_keys)])).rows;
      else if (name === 'reserve_translation_budget') result = (await db.query('select public.reserve_translation_budget($1,$2,$3) as result', [body.p_scope,body.p_period,body.p_amount])).rows[0].result;
      else if (name === 'settle_translation_budget') result = (await db.query('select public.settle_translation_budget($1,$2) as result', [body.p_id,body.p_actual])).rows[0].result;
      else throw new Error('Unexpected RPC');
      return Response.json(result);
    }
    if (path === 'imoveis') {
      if (failCatalogue) return new Response(null, { status:503 });
      const filter = target.searchParams.get('imovel_ref');
      return Response.json(rows.filter((row) => row.publicado && row.disponibilidade === 'Disponível' && (!filter || row.imovel_ref === filter.slice(3))));
    }
    if (path === 'property_translation_progress' && options.method === 'POST') {
      await db.query('insert into public.property_translation_progress(property_ref,locale,scope,source_hash,glossary_version,segments) values ($1,$2,$3,$4,$5,$6::jsonb) on conflict (property_ref,locale,source_hash,glossary_version) do update set segments=excluded.segments', [body.property_ref,body.locale,body.scope,body.source_hash,body.glossary_version,JSON.stringify(body.segments)]);
      return new Response(null,{status:201});
    }
    if (path === 'property_translation_progress') {
      const values = ['property_ref','locale','source_hash','glossary_version'].map((field) => target.searchParams.get(field).slice(3));
      if (options.method === 'DELETE') {
        await db.query('delete from public.property_translation_progress where property_ref=$1 and locale=$2 and source_hash=$3 and glossary_version=$4', values);
        return new Response(null,{status:204});
      }
      return Response.json((await db.query('select segments from public.property_translation_progress where property_ref=$1 and locale=$2 and source_hash=$3 and glossary_version=$4', values)).rows);
    }
    if (path === 'property_translations' && options.method === 'POST') {
      await db.query('insert into public.property_translations(property_ref,locale,source_hash,glossary_version,segments,review_required) values ($1,$2,$3,$4,$5::jsonb,$6) on conflict (property_ref,locale,source_hash,glossary_version) do update set segments=excluded.segments,review_required=excluded.review_required', [body.property_ref,body.locale,body.source_hash,body.glossary_version,JSON.stringify(body.segments),body.review_required]);
      return new Response(null,{status:201});
    }
    if (path === 'property_translations') {
      const locale = target.searchParams.get('locale').slice(3);
      const version = target.searchParams.get('glossary_version').slice(3);
      const { rows: stored } = await db.query('select property_ref,source_hash,locale,segments from public.property_translations where locale=$1 and glossary_version=$2', [locale,version]);
      return Response.json(stored);
    }
    throw new Error('Unexpected request');
  };
  const env = { SUPABASE_URL:'https://example.supabase.co', SUPABASE_SERVICE_ROLE_KEY:'sb_secret_test_only', ANTHROPIC_API_KEY:'fake-test-only', TRANSLATION_GLOSSARY_VERSION:'v1' };
  await runScheduledTranslation(env);
  assert.equal(aiCalls, 2);
  assert.equal((await db.query("select count(*)::int as n from public.property_translations where review_required")).rows[0].n, 1);
  await runScheduledTranslation(env);
  assert.equal(aiCalls, 2); // flagged output is held, not repeatedly purchased
  home.descricao = 'Descrição alterada.';
  await runScheduledTranslation(env);
  assert.equal(aiCalls, 4);
  const saved = (await db.query('select count(*)::int as n from public.property_translations')).rows[0].n;
  assert.equal(saved, 4);
  await db.exec("update public.property_translations set segments='[]'::jsonb where locale='en'");
  await runScheduledTranslation(env);
  assert.equal(aiCalls, 5); // malformed stored content is regenerated
  home.descricao = 'Antes da geração.';
  mutateDuringCall = true;
  await runScheduledTranslation(env);
  assert.equal(aiCalls, 7);
  assert.equal((await db.query('select count(*)::int as n from public.property_translations')).rows[0].n, 4);
  failProvider = true;
  await runScheduledTranslation(env);
  failProvider = false;
  assert.equal(aiCalls, 9);
  assert.equal((await db.query("select count(*)::int as n from public.translation_reservations where state='reserved'")).rows[0].n, 2);
  failCatalogue = true;
  await assert.rejects(runScheduledTranslation(env));
  failCatalogue = false;
  assert.equal((await db.query("select lease_token from public.translation_job_state where name='properties'")).rows[0].lease_token, null);
  home.quartos = 'tipo-inválido';
  await assert.rejects(runScheduledTranslation(env));
  home.quartos = 2;
  assert.equal(aiCalls, 9);
  assert.equal((await db.query("select lease_token from public.translation_job_state where name='properties'")).rows[0].lease_token, null);
  await db.exec("update public.translation_budgets set limit_microusd=1 where scope='production'");
  await runScheduledTranslation(env);
  assert.equal(aiCalls, 9);
  await db.exec("update public.translation_budgets set limit_microusd=5000000 where scope='production'");
  home.descricao = Array.from({ length:70 }, () => 'Uma descrição pública suficientemente extensa para testar o processamento em lotes. '.repeat(3)).join('\n\n');
  recordLong = true;
  await runScheduledTranslation(env);
  assert.equal(longSegments.length, 4); // two bounded calls per language
  assert.equal((await db.query('select count(*)::int as n from public.property_translation_progress where jsonb_array_length(segments)>30')).rows[0].n, 2);
  assert.equal((await db.query('select count(*)::int as n from public.property_translations where jsonb_array_length(segments)>30')).rows[0].n, 0);
  for (let pass=0; pass<6; pass++) {
    await runScheduledTranslation(env);
    const pending = (await db.query('select count(*)::int as n from public.property_translation_progress where jsonb_array_length(segments)>30')).rows[0].n;
    if (!pending) break;
    if (pass === 5) throw new Error('Long property did not resume');
  }
  const seen = new Set();
  for (const call of longSegments) for (const id of call.ids) {
    const key = `${call.locale}:${id}`;
    assert.ok(!seen.has(key), `Batch was bought twice: ${key}`);
    seen.add(key);
  }
  assert.equal((await db.query('select count(*)::int as n from public.property_translations where jsonb_array_length(segments)>30')).rows[0].n, 2);
  const oldHashes = new Set((await db.query('select source_hash from public.property_translation_progress')).rows.map((row) => row.source_hash));
  home.descricao = 'Casa com excelente luz e espaço exterior junto ao mar. '.repeat(260);
  longSegments.length = 0;
  await runScheduledTranslation(env);
  const newProgress = (await db.query('select source_hash,locale from public.property_translation_progress')).rows.filter((row) => !oldHashes.has(row.source_hash));
  assert.equal(newProgress.length, 2);
  assert.equal(new Set(newProgress.map((row) => row.source_hash)).size, 1);
  const longHash = newProgress[0].source_hash;
  for (let pass=0; pass<10; pass++) {
    await runScheduledTranslation(env);
    const pending = (await db.query('select count(*)::int as n from public.property_translation_progress where source_hash=$1', [longHash])).rows[0].n;
    if (!pending) break;
    if (pass === 9) throw new Error('Long single paragraph did not resume');
  }
  const seenChunks = new Set();
  for (const call of longSegments) for (const id of call.ids) {
    const key = `${call.locale}:${id}`;
    assert.ok(!seenChunks.has(key), `Paragraph chunk was bought twice: ${key}`);
    seenChunks.add(key);
  }
  assert.equal((await db.query('select count(*)::int as n from public.property_translations where source_hash=$1', [longHash])).rows[0].n, 2);
  console.log('Worker isolado: geração, cache, alteração e autenticação por apikey verificados.');
} finally { globalThis.fetch = originalFetch; await db.close(); }
