import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import ts from 'typescript';
const compile = (s) => ts.transpileModule(s, { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 } }).outputText;
const url = (s) => `data:text/javascript;base64,${Buffer.from(s).toString('base64')}`;
const contractUrl = url(compile(await readFile('src/lib/translation-contract.ts', 'utf8')));
const propertyUrl = url(compile(await readFile('src/lib/translation-property.ts', 'utf8')).replace('./translation-contract', contractUrl));
let server = compile(await readFile('src/lib/translation-property-server.ts', 'utf8'));
server = server.replace('import "server-only";', '').replace('from "zod"', `from "${import.meta.resolve('zod')}"`)
  .replace('import { getSupabaseServiceClient } from "./supabase";', 'const getSupabaseServiceClient = () => globalThis.__translationTestClient;')
  .replace('./translation-property', propertyUrl).replace('./translation-contract', contractUrl);
const { getLocalizedProperties } = await import(url(server));
const { translationSourceHash } = await import(contractUrl);
const { propertyTranslationSegments } = await import(propertyUrl);
const base = { id: 'FH2460', title: 'T3 1C', description: 'Primeira fração', published: true, price: 100 };

test('loads a catalogue in one query and distinguishes repeated references by source hash', async () => {
  const previous = process.env.SUPABASE_SERVICE_ROLE_KEY;
  process.env.SUPABASE_SERVICE_ROLE_KEY = 'test-only';
  try {
    const other = { ...base, title: 'T3 2C', description: 'Segunda fração' };
    const hash = await translationSourceHash(propertyTranslationSegments(base), 'v1');
    let selects = 0;
    let flagged = false;
    const calls = [];
    const builder = {
      select() { selects++; return this; }, eq(...args) { calls.push(args); return this; },
      in(...args) { calls.push(args); return args[0] === 'source_hash' ? Promise.resolve({ data: [{ property_ref: base.id, locale: 'en', source_hash: hash, glossary_version: 'v1', review_required:flagged, segments: [{ id: 'title', text: 'T3 apartment 1C' }, { id: 'description.0', text: 'First unit' }] }], error: null }) : this; },
    };
    globalThis.__translationTestClient = { from: () => builder };
    const result = await getLocalizedProperties([base, other, { ...base, published: false }], 'en', 'v1');
    assert.equal(selects, 1);
    assert.equal(result[0].property.title, 'T3 apartment 1C');
    assert.equal(result[1].property.title, other.title);
    assert.equal(result[1].translated, false);
    assert.equal(result[2], null);
    assert.equal(calls.find(([field]) => field === 'source_hash')[1].length, 2);
    flagged = true;
    assert.equal((await getLocalizedProperties([base], 'en', 'v1'))[0].translated, false);
  } finally {
    if (previous === undefined) delete process.env.SUPABASE_SERVICE_ROLE_KEY; else process.env.SUPABASE_SERVICE_ROLE_KEY = previous;
    delete globalThis.__translationTestClient;
  }
});

test('a database failure returns current Portuguese text', async () => {
  const previous = process.env.SUPABASE_SERVICE_ROLE_KEY;
  process.env.SUPABASE_SERVICE_ROLE_KEY = 'test-only';
  try {
    globalThis.__translationTestClient = { from() { throw new Error('unavailable'); } };
    assert.deepEqual(await getLocalizedProperties([base], 'en', 'v1'), [{ property: base, translated: false }]);
  } finally {
    if (previous === undefined) delete process.env.SUPABASE_SERVICE_ROLE_KEY; else process.env.SUPABASE_SERVICE_ROLE_KEY = previous;
    delete globalThis.__translationTestClient;
  }
});

test('large catalogues use bounded queries and invalid source falls back locally', async () => {
  const previous = process.env.SUPABASE_SERVICE_ROLE_KEY;
  process.env.SUPABASE_SERVICE_ROLE_KEY = 'test-only';
  try {
    const groups = [];
    globalThis.__translationTestClient = { from() { return {
      select() { return this; }, eq() { return this; },
      in(field, values) { if (field === 'property_ref') { groups.push(values); return this; } return Promise.resolve({ data: [], error: null }); },
    }; } };
    const properties = Array.from({ length: 101 }, (_, i) => ({ ...base, id: `FH${i}`, title: i === 100 ? '' : `Title ${i}` }));
    const result = await getLocalizedProperties(properties, 'en', 'v1');
    assert.deepEqual(groups.map((group) => group.length), [50, 50]);
    assert.equal(result.length, 101);
    assert.equal(result[100].translated, false);
    assert.equal(result[100].property.title, '');
  } finally {
    if (previous === undefined) delete process.env.SUPABASE_SERVICE_ROLE_KEY; else process.env.SUPABASE_SERVICE_ROLE_KEY = previous;
    delete globalThis.__translationTestClient;
  }
});
