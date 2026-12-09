import test from "node:test";
import assert from "node:assert/strict";
import { currentTranslation, translationSourceHash, validateTranslationOutput } from "../src/lib/translation-contract.ts";

const source = [{ id: "title", text: "Moradia T2" }, { id: "description", text: "A 100 metros da praia." }];
const translated = [{ id: "title", text: "T2 house" }, { id: "description", text: "100 metres from the beach." }];

test("returns a complete translation only for the current source and glossary", async () => {
  const sourceHash = await translationSourceHash(source, "v1");
  const stored = { locale: "en", sourceHash, glossaryVersion: "v1", segments: translated };
  assert.deepEqual(await currentTranslation(source, "en", "v1", stored), translated);
  assert.equal(await currentTranslation([{ ...source[0], text: "Moradia T3" }, source[1]], "en", "v1", stored), null);
  assert.equal(await currentTranslation(source, "en", "v2", stored), null);
  assert.equal(await currentTranslation(source, "fr", "v1", stored), null);
  assert.equal(await currentTranslation(source, "en", "v1", { ...stored, segments: translated.slice(0, 1) }), null);
});

test("rejects incomplete, reordered, truncated or structurally altered results", () => {
  assert.deepEqual(validateTranslationOutput(source, translated, "end_turn"), translated);
  assert.equal(validateTranslationOutput(source, translated, "max_tokens"), null);
  assert.equal(validateTranslationOutput(source, [...translated].reverse(), "end_turn"), null);
  assert.equal(validateTranslationOutput(source, [translated[0], { id: "description", text: " " }], "end_turn"), null);
  assert.equal(validateTranslationOutput(source, [translated[0], { id: "description", text: "Near.\n\nThe beach." }], "end_turn"), null);
  assert.equal(validateTranslationOutput(source, { segments: translated }, "end_turn"), null);
});

test("source hash covers segment order, text and glossary", async () => {
  const hash = await translationSourceHash(source, "v1");
  assert.notEqual(hash, await translationSourceHash([...source].reverse(), "v1"));
  assert.notEqual(hash, await translationSourceHash(source, "v2"));
  await assert.rejects(translationSourceHash([source[0], source[0]], "v1"));
});
