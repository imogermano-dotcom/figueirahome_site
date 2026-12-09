import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import ts from 'typescript';

const require = createRequire(import.meta.url);
const { extractLegalSource } = require('../docs/plans/extrair-politicas.cjs');
const compile = (s) => ts.transpileModule(s, { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 } }).outputText;
const url = (s) => `data:text/javascript;base64,${Buffer.from(s).toString('base64')}`;
const contract = url(compile(await readFile('src/lib/translation-contract.ts', 'utf8')));
const batches = url(compile(await readFile('src/lib/translation-batches.ts', 'utf8')).replace('./translation-contract', contract));
let generator = compile(await readFile('src/lib/translation-legal-generator.ts', 'utf8'));
generator = generator.replace('import "server-only";', '').replace('./translation-batches"', `${batches}"`).replace('./translation-contract"', `${contract}"`)
  .replace('import { translatePublicSegments } from "./translation-provider";', 'const translatePublicSegments = (...args) => globalThis.__legalMock(...args);');
const generatorUrl = url(generator);
const { generateLegalTranslation } = await import(generatorUrl);
let content = compile(await readFile('src/lib/translation-legal-content.ts', 'utf8')).replace('import "server-only";', '').replace('./translation-legal-generator"', `${generatorUrl}"`);
content = content.replaceAll(/import\("@\/content\/legal\/sources\/(?:privacy|cookies)\.json"\)/g, 'Promise.resolve({default:globalThis.__legalSource})')
  .replaceAll(/import\("@\/content\/legal\/translations\/(?:privacy|cookies)-(?:en|fr)\.json"\)/g, 'Promise.resolve({default:globalThis.__legalArtifact})');
const { getLegalPreview } = await import(url(content));

test('preview falls back on missing, malformed, wrong-language and stale artifacts', async () => {
  const source = extractLegalSource('cookies', 'translation-preview');
  globalThis.__legalSource = source;
  globalThis.__legalMock = async (_c, _s, _l, _k, batch) => ({ kind: 'translated', segments: batch });
  try {
    const candidate = await generateLegalTranslation({}, 'test', 'en', 'v1', source, 'fake');
    globalThis.__legalArtifact = { status: 'missing' };
    assert.equal(await getLegalPreview('cookies', 'en', 'v1'), null);
    globalThis.__legalArtifact = { status: 'candidate', reviewed: false, candidate };
    const result = await getLegalPreview('cookies', 'en', 'v1');
    assert.ok(result?.paragraphs.length);
    assert.equal(result.reviewed, false);
    assert.equal(await getLegalPreview('cookies', 'fr', 'v1'), null);
    globalThis.__legalSource = { ...source, hash: '0'.repeat(64) };
    assert.equal(await getLegalPreview('cookies', 'en', 'v1'), null);
    globalThis.__legalArtifact = { status: 'candidate', reviewed: 'yes', candidate };
    assert.equal(await getLegalPreview('cookies', 'en', 'v1'), null);
  } finally { delete globalThis.__legalSource; delete globalThis.__legalMock; delete globalThis.__legalArtifact; }
});
