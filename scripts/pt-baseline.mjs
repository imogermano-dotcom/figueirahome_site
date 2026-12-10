// Linha de base / regressão das rotas portuguesas.
//   node scripts/pt-baseline.mjs snapshot <baseUrl> <saida.json>
//   node scripts/pt-baseline.mjs compare <antes.json> <depois.json>
// Usar contra um Worker local (wrangler dev), nunca em rajada contra produção.
import { createHash } from "node:crypto";
import { readFileSync, writeFileSync } from "node:fs";

const EXTRA = [
  "/servicos", "/recrutamento", "/recrutamento/relatorio", "/politica-privacidade", "/politica-cookies", "/imoveis?tipo=apartamento",
  "/robots.txt", "/sitemap.xml",
  // redirects e 404 que não podem mudar
  "/consultores", "/agencias", "/feed", "/page/2", "/imovel/x", "/blog/page/2",
  "/blog/nao-existe", "/imoveis/nao-existe", "/consultores/nao-existe", "/wp-login.php", "/xyz", "/xyz/abc", "/en", "/fr"
];
const HEADERS = ["content-type", "cache-control", "content-security-policy", "strict-transport-security", "x-frame-options", "referrer-policy", "permissions-policy", "x-robots-tag"];

const pick = (re, s) => s.match(re)?.[1] ?? null;
// Sem <script> (payload RSC muda com route groups e build ids) nem caminhos de chunks/CSS com hash.
const normalize = (html) => html
  .replace(/<script\b[\s\S]*?<\/script>/g, "")
  .replace(/\/_next\/static\/[^"')\s]+/g, "/_next/static/X")
  .replace(/\s+/g, " ");

async function snapshot(base, out) {
  base = base.replace(/\/$/, "");
  const xml = await (await fetch(`${base}/sitemap.xml`)).text();
  const fromSitemap = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname);
  const paths = [...new Set([...fromSitemap, ...EXTRA])];
  const result = {};
  for (const p of paths) {
    const r = await fetch(base + p, { redirect: "manual" });
    const body = await r.text();
    const isHtml = (r.headers.get("content-type") || "").includes("html");
    result[p] = {
      status: r.status,
      location: r.headers.get("location")?.replace(base, "") ?? null,
      headers: Object.fromEntries(HEADERS.map((h) => [h, r.headers.get(h)])),
      lang: isHtml ? pick(/<html[^>]*\slang="([^"]+)"/, body) : null,
      title: isHtml ? pick(/<title>([^<]*)<\/title>/, body) : null,
      canonical: isHtml ? pick(/<link rel="canonical" href="([^"]+)"/, body) : null,
      robots: isHtml ? pick(/<meta name="robots" content="([^"]+)"/, body) : null,
      hash: createHash("sha1").update(isHtml ? normalize(body) : body.replace(/<lastmod>[^<]*<\/lastmod>/g, "") /* sitemap usa a data atual */).digest("hex").slice(0, 12)
    };
    process.stdout.write(`${r.status} ${p}\n`);
    await new Promise((ok) => setTimeout(ok, 150));
  }
  writeFileSync(out, JSON.stringify(result, null, 1));
  console.log(`${paths.length} rotas -> ${out}`);
}

function compare(a, b) {
  const A = JSON.parse(readFileSync(a, "utf8")), B = JSON.parse(readFileSync(b, "utf8"));
  let diffs = 0;
  for (const p of new Set([...Object.keys(A), ...Object.keys(B)])) {
    const x = A[p], y = B[p];
    if (!x || !y) { console.log(`${p}: ${x ? "falta depois" : "nova"}`); diffs++; continue; }
    for (const k of ["status", "location", "lang", "title", "canonical", "robots", "hash"])
      if (x[k] !== y[k]) { console.log(`${p} ${k}: ${x[k]} -> ${y[k]}`); diffs++; }
    for (const h of HEADERS)
      if (x.headers[h] !== y.headers[h]) { console.log(`${p} header ${h}: ${x.headers[h]} -> ${y.headers[h]}`); diffs++; }
  }
  console.log(diffs ? `${diffs} diferenças` : "sem diferenças");
  process.exitCode = diffs ? 1 : 0;
}

const [cmd, x, y] = process.argv.slice(2);
if (cmd === "snapshot") await snapshot(x, y);
else if (cmd === "compare") compare(x, y);
else console.log("uso: snapshot <baseUrl> <saida.json> | compare <antes.json> <depois.json>");
