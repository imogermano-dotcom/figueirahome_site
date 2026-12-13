// node scripts/blog-sync.mjs — converte os artigos criados no painel /admin (content/blog/<slug>/index.md)
// para o formato do site: src/content/blog/generated/{index.json,posts/<slug>.json} e
// public/blog/cms/<slug>/imagem-NN.webp (1000 px, q72). Ambos gitignored; corre antes de cada build/dev.
// Falha (exit 1) com mensagem clara se algum artigo for inválido, para nunca publicar um artigo partido.
import { copyFileSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { basename, join } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";
import { parse as parseYaml } from "yaml";
import remarkGfm from "remark-gfm";
import remarkParse from "remark-parse";
import { unified } from "unified";

const root = fileURLToPath(new URL("..", import.meta.url));
const src = join(root, "content/blog");
const outData = join(root, "src/content/blog/generated");
const outImages = join(root, "public/blog/cms");
const slugRe = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const imageRe = /\.(jpe?g|png|webp|gif|avif)$/i;

const errors = [];
const warnings = [];

// Texto simples: o renderer do blog não suporta negrito, itálico nem links.
function flatten(node, ctx) {
  if (node.type === "text" || node.type === "inlineCode") return node.value;
  if (node.type === "break") return " ";
  if (node.type === "strong" || node.type === "emphasis" || node.type === "delete" || node.type === "link" || node.type === "inlineCode") ctx.flattened.add(node.type);
  return (node.children ?? []).map((child) => flatten(child, ctx)).join("");
}

function listItemText(item, ctx) {
  return item.children.map((child) => child.type === "list" ? child.children.map((li) => listItemText(li, ctx)).join(" ") : flatten(child, ctx)).join(" ").replace(/\s+/g, " ").trim();
}

export function markdownToBlocks(markdown) {
  const ctx = { flattened: new Set() };
  const tree = unified().use(remarkParse).use(remarkGfm).parse(markdown);
  const blocks = [];
  const images = [];

  const pushText = (type, text) => { const t = text.replace(/\s+/g, " ").trim(); if (t) blocks.push({ type, text: t }); };
  for (const node of tree.children) {
    if (node.type === "heading") pushText("heading", flatten(node, ctx));
    else if (node.type === "paragraph") {
      const imgs = node.children.filter((child) => child.type === "image");
      imgs.forEach((img) => images.push(img.url));
      pushText("paragraph", node.children.filter((child) => child.type !== "image").map((child) => flatten(child, ctx)).join(""));
    } else if (node.type === "list") {
      const items = node.children.map((li) => listItemText(li, ctx)).filter(Boolean);
      if (items.length) blocks.push({ type: "list", items });
    } else if (node.type === "table") {
      const lines = node.children.map((row) => row.children.map((cell) => flatten(cell, ctx).replace(/\s+/g, " ").trim()).join("  "));
      if (lines.length >= 2) blocks.push({ type: "table", lines });
    } else if (node.type === "blockquote") {
      node.children.forEach((child) => pushText("paragraph", flatten(child, ctx)));
    } else if (node.type === "code") pushText("paragraph", node.value);
    else if (node.type !== "thematicBreak") warnings.push(`bloco markdown ignorado: ${node.type}`);
  }
  return { blocks, images, flattened: [...ctx.flattened] };
}

function frontmatter(file) {
  const raw = readFileSync(file, "utf8").replace(/^﻿/, "").replace(/\r\n/g, "\n");
  const match = raw.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  if (!match) throw new Error("falta o bloco de metadados (---)");
  return { data: parseYaml(match[1]) ?? {}, body: match[2] };
}

const asDate = (value) => (value instanceof Date ? value.toISOString() : String(value ?? "")).slice(0, 10);

// O painel /admin serve o Decap a partir do próprio site (sem CDN, para não alargar a CSP): copia o bundle para public/admin/vendor/ (gitignored).
function copyDecap() {
  const from = join(root, "node_modules/decap-cms/dist");
  const to = join(root, "public/admin/vendor");
  rmSync(to, { recursive: true, force: true });
  if (!existsSync(from)) { warnings.push("decap-cms não instalado: o painel /admin não vai funcionar"); return; }
  mkdirSync(to, { recursive: true });
  for (const name of readdirSync(from)) if (/(^|\.)decap-cms\.js$|\.wasm$|\.css$/.test(name)) copyFileSync(join(from, name), join(to, name));
}

async function main() {
  copyDecap();
  rmSync(outData, { recursive: true, force: true });
  rmSync(outImages, { recursive: true, force: true });
  mkdirSync(join(outData, "posts"), { recursive: true });

  const existing = new Set(JSON.parse(readFileSync(join(root, "src/content/blog/index.json"), "utf8")).map((p) => p.slug));
  const index = [];
  const seen = new Set();
  const slugs = existsSync(src) ? readdirSync(src, { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name).sort() : [];

  for (const slug of slugs) {
    const where = `content/blog/${slug}`;
    const fail = (msg) => errors.push(`${where}: ${msg}`);
    const file = join(src, slug, "index.md");
    if (!existsSync(file)) { warnings.push(`${where}: pasta sem index.md (artigo apagado no painel?), ignorada`); continue; }
    let parsed;
    try { parsed = frontmatter(file); } catch (e) { fail(e.message); continue; }
    const { data, body } = parsed;

    if (!slugRe.test(slug)) fail("o nome da pasta (slug) só pode ter minúsculas, números e hífenes");
    if (existing.has(slug)) fail("slug já existe num artigo antigo");
    if (seen.has(slug)) fail("slug repetido");
    seen.add(slug);
    for (const key of ["title", "description", "category"]) if (!String(data[key] ?? "").trim()) fail(`falta «${key}»`);
    const publishedAt = asDate(data.publishedAt);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(publishedAt)) fail("«publishedAt» tem de ser uma data (AAAA-MM-DD)");
    const description = String(data.description ?? "").trim();
    if (description.length > 200) fail(`descrição com ${description.length} caracteres (máximo 200)`);
    else if (description.length > 160) warnings.push(`${where}: descrição com ${description.length} caracteres (o ideal para o Google são até 160)`);

    const { blocks, images: bodyImages, flattened } = markdownToBlocks(body);
    if (blocks.length === 0) fail("o texto do artigo está vazio");
    if (flattened.length) warnings.push(`${where}: formatação (${flattened.join(", ")}) convertida em texto simples`);

    // Capa primeiro, depois a galeria (campo «images» e imagens no corpo), sem repetidos.
    const named = [data.coverImage, ...(Array.isArray(data.images) ? data.images : []), ...bodyImages].filter(Boolean).map((p) => basename(String(p)));
    const files = [...new Set(named)];
    if (!data.coverImage) fail("falta a imagem de capa");
    for (const name of files) {
      if (!imageRe.test(name)) fail(`imagem «${name}» não é jpg/png/webp`);
      else if (!existsSync(join(src, slug, name))) fail(`imagem «${name}» não existe na pasta do artigo`);
    }
    if (errors.some((e) => e.startsWith(where))) continue;

    const urls = [];
    mkdirSync(join(outImages, slug), { recursive: true });
    for (const [i, name] of files.entries()) {
      const target = `imagem-${String(i + 1).padStart(2, "0")}.webp`;
      await sharp(join(src, slug, name)).rotate().resize({ width: 1000, withoutEnlargement: true }).webp({ quality: 72 }).toFile(join(outImages, slug, target));
      urls.push(`/blog/cms/${slug}/${target}`);
    }

    const words = blocks.flatMap((b) => b.type === "list" ? b.items : b.type === "table" ? b.lines : [b.text]).join(" ").split(/\s+/).length;
    const meta = {
      slug,
      category: String(data.category).trim(),
      title: String(data.title).trim(),
      description,
      readTime: `${Math.max(1, Math.round(words / 200))} min de leitura`,
      author: String(data.author ?? "").trim() || "Figueira Home",
      publishedAt,
      coverImage: urls[0],
      coverImageAlt: String(data.coverImageAlt ?? "").trim() || `Imagem do artigo: ${String(data.title).trim()}`
    };
    index.push(meta);
    writeFileSync(join(outData, "posts", `${slug}.json`), JSON.stringify({ ...meta, images: urls, blocks }, null, 2));
  }

  index.sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
  writeFileSync(join(outData, "index.json"), JSON.stringify(index, null, 2));

  warnings.forEach((w) => console.warn(`blog-sync aviso: ${w}`));
  if (errors.length) {
    errors.forEach((e) => console.error(`blog-sync ERRO: ${e}`));
    process.exit(1);
  }
  console.log(`blog-sync: ${index.length} artigo(s) novo(s)`);
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) await main();
