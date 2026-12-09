// Run after installing @electric-sql/pglite under .tmp-translation-validation.
import { PGlite } from '../../.tmp-translation-validation/node_modules/@electric-sql/pglite/dist/index.js';
import { readFile } from 'node:fs/promises';
import assert from 'node:assert/strict';

const db = new PGlite();
try {
  await db.exec('create role anon; create role authenticated; create role service_role bypassrls;');
  await db.exec(await readFile('supabase/migrations/20261101120000_translation_foundation.sql', 'utf8'));
  await db.exec("insert into public.translation_budgets(scope,period_start,limit_microusd) values ('test','2000-01-01',100)");
  await db.exec('set role service_role');
  const lease = (await db.query('select * from public.claim_translation_job()')).rows[0];
  assert.ok(lease.token);
  assert.equal((await db.query('select * from public.claim_translation_job()')).rows.length, 0);
  assert.equal((await db.query("select public.finish_translation_job(gen_random_uuid(), 'invalid') as ok")).rows[0].ok, false);
  assert.equal((await db.query("select public.finish_translation_job($1, 'cursor-a') as ok", [lease.token])).rows[0].ok, true);
  const nextLease = (await db.query('select * from public.claim_translation_job()')).rows[0];
  assert.equal(nextLease.cursor_value, 'cursor-a');
  await db.exec("update public.translation_job_state set lease_until=now()-interval '1 second' where name='properties'");
  const replacement = (await db.query('select * from public.claim_translation_job()')).rows[0];
  assert.ok(replacement.token);
  assert.equal((await db.query("select public.finish_translation_job($1, 'expired') as ok", [nextLease.token])).rows[0].ok, false);
  assert.equal((await db.query('select public.finish_translation_job($1, null) as ok', [replacement.token])).rows[0].ok, true);
  const addTranslation = (hash) => db.query("insert into public.property_translations(property_ref,locale,source_hash,glossary_version,segments) values ('FH2460','en',$1,'v1','[]')", [hash]);
  await addTranslation('a'.repeat(64));
  await addTranslation('b'.repeat(64));
  await assert.rejects(addTranslation('a'.repeat(64)));
  const keys = [{ property_ref:'FH2460', locale:'en', source_hash:'a'.repeat(64) }, { property_ref:'FH2460', locale:'fr', source_hash:'b'.repeat(64) }];
  const found = (await db.query('select * from public.find_property_translations($1,$2::jsonb)', ['v1',JSON.stringify(keys)])).rows;
  assert.equal(found.length, 1);
  assert.equal(found[0].source_hash, 'a'.repeat(64));
  assert.equal((await db.query('select * from public.find_property_translations($1,$2::jsonb)', ['v1',JSON.stringify(Array(1001).fill(keys[0]))])).rows.length, 0);
  await db.query("insert into public.property_translation_progress(property_ref,locale,source_hash,glossary_version,segments) values ('FH2460','en',$1,'v1','[]')", ['c'.repeat(64)]);
  assert.equal((await db.query('select count(*)::int as n from public.property_translation_progress')).rows[0].n, 1);
  const reserve = async (amount) => (await db.query("select public.reserve_translation_budget('test','2000-01-01',$1) as id", [amount])).rows[0].id;
  assert.equal((await db.query("select public.reserve_translation_budget('production', date_trunc('month', now() at time zone 'UTC')::date, 1) as id")).rows[0].id, null);
  const id = await reserve(60);
  assert.ok(id);
  assert.equal(await reserve(41), null);
  const second = await reserve(40);
  assert.ok(second);
  assert.equal(await reserve(1), null);
  assert.equal((await db.query('select public.settle_translation_budget($1, $2) as ok', [id, 20])).rows[0].ok, true);
  assert.equal((await db.query('select public.settle_translation_budget($1, $2) as ok', [id, 0])).rows[0].ok, false);
  assert.ok(await reserve(40));
  assert.equal(await reserve(1), null);
  assert.equal((await db.query('select public.settle_translation_budget($1, $2) as ok', [second, 80])).rows[0].ok, true);
  assert.equal(await reserve(1), null); // actual expenditure can exceed the initial reservation
  await assert.rejects(db.query("select public.reserve_translation_budget('test','2000-01-01',0)"));
  await db.exec('reset role; set role anon');
  await assert.rejects(db.query('select * from public.property_translations'));
  await assert.rejects(db.query('select * from public.property_translation_progress'));
  await assert.rejects(db.query("select * from public.find_property_translations('v1','[]'::jsonb)"));
  await assert.rejects(db.query("select public.reserve_translation_budget('test','2000-01-01',1)"));
  await assert.rejects(db.query('select * from public.claim_translation_job()'));
  await db.exec('reset role');
  await assert.rejects(db.exec("insert into public.translation_budgets(scope,period_start,limit_microusd) values ('test','2001-01-01',2000000)"));
  await assert.rejects(db.exec("insert into public.translation_budgets(scope,period_start,limit_microusd) values ('production','2026-11-01',5000001)"));
  console.log('Migração, permissões, limite e reconciliação: verificações aprovadas.');
} finally {
  await db.close();
}
