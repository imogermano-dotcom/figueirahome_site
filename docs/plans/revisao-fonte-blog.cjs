/* eslint-disable @typescript-eslint/no-require-imports */
// Offline review aid. Suggestions are evidence for an editor, not corrections.
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');

const endsSentence = (text) => /[.!?…][»”"')\]]*$/.test(text.trim());
const normalize = (text) => text.replace(/\s+/g, ' ').trim();

function inspectPost(post, meta) {
  if (!post || typeof post.slug !== 'string' || !Array.isArray(post.blocks) || !meta || meta.slug !== post.slug) throw new Error('Invalid source');
  const issues = [];
  if (post.description !== meta.description) issues.push({ type:'index_description_differs' });
  const description = typeof post.description === 'string' ? post.description.trim() : '';
  if (description && !endsSentence(description)) {
    const firstParagraph = post.blocks.find((block) => block.type === 'paragraph' && typeof block.text === 'string' && block.text.trim());
    const paragraph = firstParagraph ? normalize(firstParagraph.text) : '';
    const match = paragraph.match(/^.+?[.!?…](?=\s|$)/u);
    const sentence = match ? match[0] : null;
    // Only label a source sentence as related when the excerpt contains its
    // exact normalized text, or its beginning after the article title.
    const excerpt = normalize(description);
    const withoutTitle = excerpt.startsWith(normalize(post.title || '')) ? excerpt.slice(normalize(post.title || '').length).trim() : excerpt;
    const related = Boolean(sentence && withoutTitle.length >= 20 && (sentence.startsWith(withoutTitle) || withoutTitle.startsWith(sentence)));
    issues.push({ type:'description_may_end_mid_sentence', description, firstParagraph:paragraph || null, firstSentence:sentence, relatedToExcerpt:related });
  }
  for (let i = 0; i < post.blocks.length - 1; i++) {
    const block = post.blocks[i], next = post.blocks[i + 1];
    if (block.type !== 'list' || !Array.isArray(block.items) || !block.items.length || next.type !== 'paragraph' || typeof next.text !== 'string') continue;
    const last = block.items.at(-1);
    if (typeof last === 'string' && last.trim() && !/[.!?:;…»”"')\]]$/.test(last.trim()) && /^\p{Ll}/u.test(next.text.trim())) {
      issues.push({ type:'possible_list_continuation', listBlock:i, item:block.items.length - 1, paragraphBlock:i + 1, lastItem:last, paragraph:next.text });
    }
  }
  return { slug:post.slug, sourceHash:crypto.createHash('sha256').update(JSON.stringify({post,meta})).digest('hex'), issues };
}

function collect(index, posts) {
  if (!Array.isArray(index)) throw new Error('Invalid index');
  const indexBySlug = new Map();
  for (const meta of index) {
    if (!meta || typeof meta.slug !== 'string' || indexBySlug.has(meta.slug)) throw new Error('Invalid or duplicate index slug');
    indexBySlug.set(meta.slug, meta);
  }
  if (posts.length !== index.length) throw new Error('Index and article count differ');
  const seen = new Set();
  return posts.map((post) => {
    if (seen.has(post.slug) || !indexBySlug.has(post.slug)) throw new Error('Missing or duplicate article');
    seen.add(post.slug);
    return inspectPost(post, indexBySlug.get(post.slug));
  });
}

if (require.main === module) {
  const args = process.argv.slice(2);
  if (args.length > 1 || (args.length && args[0] !== '--write')) throw new Error('Usage: node revisao-fonte-blog.cjs [--write]');
  const index = JSON.parse(fs.readFileSync('src/content/blog/index.json', 'utf8'));
  const directory = 'src/content/blog/posts';
  const posts = fs.readdirSync(directory).filter((name) => name.endsWith('.json')).sort().map((name) => {
    const post = JSON.parse(fs.readFileSync(path.join(directory, name), 'utf8'));
    if (`${post.slug}.json` !== name) throw new Error('Filename and slug differ');
    return post;
  });
  const report = collect(index, posts);
  const issues = report.flatMap((post) => post.issues);
  const count = (type) => issues.filter((issue) => issue.type === type).length;
  console.log(JSON.stringify({posts:report.length, flagged:report.filter((post) => post.issues.length).length, descriptions:count('description_may_end_mid_sentence'), relatedSentences:issues.filter((issue) => issue.type === 'description_may_end_mid_sentence' && issue.relatedToExcerpt).length, listContinuations:count('possible_list_continuation'), indexMismatches:count('index_description_differs'), warning:'Heuristics only; all candidates require editorial review.'}, null, 2));
  if (args.includes('--write')) {
    fs.mkdirSync('.translation-work/blog', {recursive:true});
    fs.writeFileSync('.translation-work/blog/review-queue.json', JSON.stringify({warning:'Candidates are unreviewed; no source changes or factual checks.', posts:report.filter((post) => post.issues.length)}, null, 2) + '\n');
    console.log('Local review queue written.');
  }
}
module.exports = {inspectPost, collect};
