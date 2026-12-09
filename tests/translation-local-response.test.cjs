/* eslint-disable @typescript-eslint/no-require-imports */
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const {capturePublicResponse} = require('../docs/plans/guardar-resposta-teste.cjs');

test('stores a paid invalid response for review without storing headers or secrets', async () => {
  const file = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'translation-receipt-')), 'receipt.json');
  const fake = async () => Response.json({stop_reason:'max_tokens',usage:{input_tokens:10,output_tokens:20},content:[{type:'text',text:'unfinished'}, {type:'other',secret:'never-save'}]});
  const response = await capturePublicResponse(fake, 'https://api.anthropic.com/v1/messages', {headers:{'x-api-key':'never-save'}}, file, {locale:'en',source:[{id:'a',text:'public'}]});
  assert.equal((await response.json()).stop_reason, 'max_tokens');
  const raw = fs.readFileSync(file, 'utf8');
  assert.doesNotMatch(raw, /never-save/);
  const saved = JSON.parse(raw);
  assert.equal(saved.status, 'response_received');
  assert.equal(saved.content[0].text, 'unfinished');
  await assert.rejects(capturePublicResponse(fake, 'https://api.anthropic.com/v1/messages', {}, file, {}), /EEXIST/);
});

test('network failure retains intent and prevents another request', async () => {
  const file = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'translation-receipt-')), 'receipt.json');
  let calls = 0;
  const fake = async () => { calls++; throw new Error('offline'); };
  await assert.rejects(capturePublicResponse(fake, 'https://api.anthropic.com/v1/messages', {}, file, {}), /offline/);
  assert.equal(JSON.parse(fs.readFileSync(file, 'utf8')).status, 'request_started');
  await assert.rejects(capturePublicResponse(fake, 'https://api.anthropic.com/v1/messages', {}, file, {}), /EEXIST/);
  assert.equal(calls, 1);
});

test('invalid provider envelope and unsuccessful HTTP response retain the intent', async () => {
  for (const response of [new Response('invalid JSON', {status:200}), new Response('provider error', {status:503})]) {
    const file = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'translation-receipt-')), 'receipt.json');
    const returned = await capturePublicResponse(async () => response, 'https://api.anthropic.com/v1/messages', {}, file, {locale:'fr'});
    assert.equal(returned.status, response.status);
    assert.equal(JSON.parse(fs.readFileSync(file, 'utf8')).status, 'request_started');
  }
});
