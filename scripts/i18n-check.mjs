// node scripts/i18n-check.mjs — verificação mínima de src/lib/i18n.ts e dos dicionários (Node 24, type stripping).
import assert from "node:assert/strict";
import { localizedPath, localeFromPath } from "../src/lib/i18n.ts";
import pt from "../src/i18n/pt/chrome.ts";
import en from "../src/i18n/en/chrome.ts";
import fr from "../src/i18n/fr/chrome.ts";

assert.equal(localizedPath("/", "en"), "/en");
assert.equal(localizedPath("/?x=1", "fr"), "/fr?x=1");
assert.equal(localizedPath("/#testemunhos", "en"), "/en#testemunhos");
assert.equal(localizedPath("/imoveis?tipo=Moradia", "en"), "/en/imoveis?tipo=Moradia");
assert.equal(localizedPath("/en/imoveis?tipo=Moradia", "fr"), "/fr/imoveis?tipo=Moradia");
assert.equal(localizedPath("/fr/quem-somos#equipa", "pt"), "/quem-somos#equipa");
assert.equal(localizedPath("/en", "pt"), "/");
assert.equal(localizedPath("/entrar", "pt"), "/entrar"); // não confundir com o prefixo /en
assert.throws(() => localizedPath("//evil.example", "en"));
assert.throws(() => localizedPath("https://evil.example", "en"));
assert.equal(localeFromPath("/fr/contacto"), "fr");
assert.equal(localeFromPath("/en"), "en");
assert.equal(localeFromPath("/entrar"), "pt");

// en/fr com as mesmas chaves e listas do mesmo tamanho que pt.
const shape = (o) => JSON.stringify(o, (_k, v) => (typeof v === "string" ? "" : v));
assert.equal(shape(en), shape(pt));
assert.equal(shape(fr), shape(pt));
console.log("i18n ok");
