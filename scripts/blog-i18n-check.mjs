// node scripts/blog-i18n-check.mjs — confirma que cada rascunho en/fr do blog corresponde ao texto pt atual
// (mesmos ids e mesmo hash que o pipeline de tradução calculou; se o artigo pt mudar, falha e é preciso regenerar).
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { blogSegments, blogMetaSegments } from "../src/lib/blog-i18n.ts";

const read = (path) => JSON.parse(readFileSync(path, "utf8"));
const hash = (glossary, segments) => createHash("sha256").update(JSON.stringify({ version: 1, glossaryVersion: glossary, segments: segments.map(({ id, text }) => [id, text]) })).digest("hex");
const index = read("src/content/blog/index.json");
let checked = 0;
for (const locale of ["en", "fr"]) {
  const dir = `src/content/blog-translations/${locale}`;
  const translatedIndex = read(`${dir}/index.json`);
  assert.deepEqual(read(`${dir}/manifest.json`), index.map((p) => p.slug).sort(), `${locale}: manifest != artigos`);
  for (const meta of index) {
    const post = read(`src/content/blog/posts/${meta.slug}.json`);
    const stored = read(`${dir}/${meta.slug}.json`);
    const source = blogSegments(post);
    assert.deepEqual(stored.segments.map((s) => s.id), source.map((s) => s.id), `${locale}/${meta.slug}: ids`);
    assert.equal(stored.sourceHash, hash(stored.glossaryVersion, source), `${locale}/${meta.slug}: hash (texto pt mudou?)`);
    const metaStored = translatedIndex[meta.slug];
    assert.equal(metaStored.sourceHash, hash(metaStored.glossaryVersion, blogMetaSegments(meta)), `${locale}/${meta.slug}: hash do índice`);
    checked++;
  }
}
console.log(`blog i18n ok (${checked} artigos)`);
