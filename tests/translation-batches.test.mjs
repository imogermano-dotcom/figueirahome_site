import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import ts from 'typescript';
const compile = (s) => ts.transpileModule(s, { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 } }).outputText;
const url = (s) => `data:text/javascript;base64,${Buffer.from(s).toString('base64')}`;
const contract = url(compile(await readFile('src/lib/translation-contract.ts', 'utf8')));
const source = compile(await readFile('src/lib/translation-batches.ts', 'utf8')).replace('./translation-contract', contract);
const { splitTranslationBatches } = await import(url(source));

test('splits by item and UTF-8 byte limits while preserving order', () => {
  const segments = Array.from({ length: 101 }, (_, i) => ({ id: String(i), text: 'área imóvel' }));
  const batches = splitTranslationBatches(segments, 100, 500);
  assert.deepEqual(batches.flat(), segments);
  assert.ok(batches.length > 1);
  for (const batch of batches) assert.ok(new TextEncoder().encode(JSON.stringify(batch)).byteLength <= 500);
});

test('rejects a single oversized segment and duplicate identifiers', () => {
  assert.throws(() => splitTranslationBatches([{ id: 'a', text: 'á'.repeat(100) }], 100, 50));
  assert.throws(() => splitTranslationBatches([{ id: 'a', text: 'x' }, { id: 'a', text: 'y' }]));
});
