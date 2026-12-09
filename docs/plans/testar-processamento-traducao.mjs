// Integration exercise in one isolated PGlite connection; provider is simulated.
import { PGlite } from '../../.tmp-translation-validation/node_modules/@electric-sql/pglite/dist/index.js';
import { readFile } from 'node:fs/promises';
import assert from 'node:assert/strict';
import ts from 'typescript';
const compile = (s) => ts.transpileModule(s, { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 } }).outputText;
const url = (s) => `data:text/javascript;base64,${Buffer.from(s).toString('base64')}`;
const contractUrl = url(compile(await readFile('src/lib/translation-contract.ts', 'utf8')));
const propertyUrl = url(compile(await readFile('src/lib/translation-property.ts', 'utf8')).replace('./translation-contract', contractUrl));
const runnerUrl = url(compile(await readFile('src/lib/translation-property-runner.ts', 'utf8')).replace('./translation-contract', contractUrl).replace('./translation-property', propertyUrl));
const { runPropertyTranslationPass } = await import(runnerUrl);
const { propertyTranslationSegments } = await import(propertyUrl);
const { translationSourceHash } = await import(contractUrl);
const db = new PGlite();
try {
  await db.exec('create role anon; create role authenticated; create role service_role bypassrls;');
  await db.exec(await readFile('supabase/migrations/20261101120000_translation_foundation.sql', 'utf8'));
  await db.exec("insert into public.translation_budgets values ('test','2000-01-01',50)");
  const homes = [
    { id: 'FH2460', title: 'Fração A', description: 'Texto A.', published: true },
    { id: 'FH2460', title: 'Fração B', description: 'Texto B.', published: true },
    { id: 'FH9999', title: 'Inativo', description: 'Não enviar.', published: false },
  ];
  let providerCalls = 0;
  const deps = {
    async loadCurrent(tasks, version) {
      const { rows } = await db.query('select property_ref,locale,source_hash from public.property_translations where glossary_version=$1', [version]);
      const existing = new Set(rows.map((r) => JSON.stringify([r.property_ref, r.source_hash, r.locale])));
      return new Set(tasks.filter((task) => existing.has(task.key)).map((task) => task.key));
    },
    async generate(task, glossaryVersion) {
      const reservation = (await db.query("select public.reserve_translation_budget('test','2000-01-01',10) as id")).rows[0].id;
      if (!reservation) return { kind: 'budget_unavailable' };
      providerCalls++;
      await db.query('select public.settle_translation_budget($1,10)', [reservation]);
      return { kind: 'complete', propertyRef: task.property.id, locale: task.locale, sourceHash: task.sourceHash, glossaryVersion, segments: propertyTranslationSegments(task.property) };
    },
    async save(candidate) {
      let found = false;
      for (const home of homes) {
        if (home.published && home.id === candidate.propertyRef && await translationSourceHash(propertyTranslationSegments(home), candidate.glossaryVersion) === candidate.sourceHash) found = true;
      }
      if (!found) return 'stale';
      await db.query('insert into public.property_translations(property_ref,locale,source_hash,glossary_version,segments) values ($1,$2,$3,$4,$5::jsonb) on conflict do nothing', [candidate.propertyRef, candidate.locale, candidate.sourceHash, candidate.glossaryVersion, JSON.stringify(candidate.segments)]);
      return 'saved';
    },
  };
  const first = await runPropertyTranslationPass(homes, 'v1', null, 10, deps);
  assert.equal(first.saved, 4);
  assert.equal(providerCalls, 4);
  const unchanged = await runPropertyTranslationPass(homes, 'v1', null, 10, deps);
  assert.equal(unchanged.attempted, 0);
  assert.equal(providerCalls, 4);
  homes[0].description = 'Texto A atualizado.';
  const changed = await runPropertyTranslationPass(homes, 'v1', null, 10, deps);
  assert.equal(changed.saved, 1);
  assert.equal(changed.budgetUnavailable, true);
  assert.equal(providerCalls, 5);
  console.log('Processador isolado: duplicados, alterações, omissão de inativos e orçamento verificados.');
} finally { await db.close(); }
