/* eslint-disable @typescript-eslint/no-require-imports */
const test = require('node:test');
const assert = require('node:assert/strict');
const {inspectPost, collect} = require('../docs/plans/revisao-fonte-blog.cjs');

test('review queue preserves source context and distinguishes related sentences', () => {
  const post = {slug:'casa', title:'Casa', description:'Casa Escolher uma casa é uma decisão', blocks:[{type:'paragraph',text:'Escolher uma casa é uma decisão importante. Existem várias opções.'},{type:'list',items:['primeiro','uma frase que']},{type:'paragraph',text:'continua aqui.'}]};
  const result = inspectPost(post, {slug:'casa', description:post.description});
  assert.equal(result.issues[0].relatedToExcerpt, true);
  assert.equal(result.issues[0].firstSentence, 'Escolher uma casa é uma decisão importante.');
  assert.equal(result.issues[1].lastItem, 'uma frase que');
  assert.equal(result.issues[1].paragraph, 'continua aqui.');
  assert.match(result.sourceHash, /^[a-f0-9]{64}$/);
  const different = inspectPost({...post, description:'Outro excerto incompleto'}, {slug:'casa', description:'Outro excerto incompleto'});
  assert.equal(different.issues[0].relatedToExcerpt, false);
});

test('index mismatch is reported and duplicate or missing articles fail closed', () => {
  const post = {slug:'a', title:'A', description:'Completa.', blocks:[]};
  assert.equal(inspectPost(post, {slug:'a',description:'Outra.'}).issues[0].type, 'index_description_differs');
  assert.throws(() => collect([{slug:'a'},{slug:'a'}], [post,post]), /duplicate/);
  assert.throws(() => collect([{slug:'b'}], [post]), /Missing/);
});
