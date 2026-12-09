/* eslint-disable @typescript-eslint/no-require-imports */
// Read-only heuristic review of existing public blog content; not a fact check.
const fs = require('node:fs');
const path = require('node:path');
const dir = 'src/content/blog/posts';
const files = fs.readdirSync(dir).filter((file) => file.endsWith('.json')).sort();
const results = [];
for (const file of files) {
  const post = JSON.parse(fs.readFileSync(path.join(dir,file),'utf8'));
  if (!Array.isArray(post.blocks) || typeof post.slug !== 'string') throw new Error(`Invalid post: ${file}`);
  const issues = [];
  if (typeof post.description === 'string' && post.description.trim() && !/[.!?…»”"'\)]$/.test(post.description.trim())) issues.push('description_may_end_mid_sentence');
  for (let i=0;i<post.blocks.length-1;i++) {
    const block=post.blocks[i], next=post.blocks[i+1];
    if (block.type !== 'list' || !Array.isArray(block.items) || !block.items.length || next.type !== 'paragraph' || typeof next.text !== 'string') continue;
    const last=block.items.at(-1);
    if (typeof last === 'string' && last.trim() && !/[.!?:;…»”"'\)]$/.test(last.trim()) && /^\p{Ll}/u.test(next.text.trim())) issues.push(`possible_list_continuation:${i}`);
  }
  if (issues.length) results.push({slug:post.slug,issues});
}
const byType = {};
for (const result of results) for (const issue of result.issues) { const type=issue.split(':')[0]; byType[type]=(byType[type] || 0)+1; }
console.log(JSON.stringify({posts:files.length,postsFlagged:results.length,signals:byType,warning:'Heuristics only: review originals before changing source or regenerating translations.'},null,2));
if (process.argv.slice(2).some((arg) => arg !== '--write')) throw new Error('Usage: node auditar-blog-traducao.cjs [--write]');
if (process.argv.includes('--write')) {
  fs.mkdirSync('.translation-work/blog',{recursive:true});
  fs.writeFileSync('.translation-work/blog/source-audit.json',JSON.stringify(results,null,2)+'\n');
  console.log('Local audit saved.');
}
