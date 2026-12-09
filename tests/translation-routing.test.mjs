import test from "node:test";
import assert from "node:assert/strict";
import { localeFromPath, localizedPath } from "../src/lib/translation-routing.ts";

test("switches language without changing property slugs and filters", () => {
  assert.equal(localizedPath("/imoveis/fh123", "?negocio=comprar&zona=Buarcos", "en"), "/en/imoveis/fh123?negocio=comprar&zona=Buarcos");
  assert.equal(localizedPath("/en/imoveis/fh123", "?a=1", "fr"), "/fr/imoveis/fh123?a=1");
  assert.equal(localizedPath("/fr/imoveis/fh123", "", "pt"), "/imoveis/fh123");
});

test("recognises only complete language segments and preserves the homepage", () => {
  assert.equal(localeFromPath("/empreendimentos"), "pt");
  assert.equal(localeFromPath("/fr/blog"), "fr");
  assert.equal(localizedPath("/en", "?q=1", "pt"), "/?q=1");
  assert.equal(localizedPath("/", "", "fr"), "/fr");
});

test("rejects unsafe path and query inputs", () => {
  for (const path of ["//example.com", "/\\example.com", "/blog?x=1", "https://example.com"]) {
    assert.throws(() => localizedPath(path, "", "en"));
  }
  assert.throws(() => localizedPath("/", "?q=x#fragment", "en"));
});
