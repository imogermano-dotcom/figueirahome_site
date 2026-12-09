/* eslint-disable @typescript-eslint/no-require-imports */
// Local operator tool for public content only; no secrets or request headers saved.
const fs = require('node:fs');

async function capturePublicResponse(fetchImpl, input, options, file, metadata) {
  if (String(input) !== 'https://api.anthropic.com/v1/messages') throw new Error('Unexpected translation endpoint');
  // The intent is durable before network I/O. Its existence prevents an
  // automatic retry when a request or response is lost.
  fs.writeFileSync(file, JSON.stringify({...metadata, status:'request_started'}) + '\n', {flag:'wx'});
  const response = await fetchImpl(input, options);
  if (!response.ok) return response;
  let raw;
  try { raw = await response.clone().json(); } catch { return response; }
  const content = Array.isArray(raw?.content)
    ? raw.content.filter((block) => block?.type === 'text' && typeof block.text === 'string').map((block) => ({type:'text', text:block.text}))
    : null;
  const usage = raw?.usage && typeof raw.usage === 'object' ? {
    input_tokens:raw.usage.input_tokens, output_tokens:raw.usage.output_tokens,
    cache_creation_input_tokens:raw.usage.cache_creation_input_tokens, cache_read_input_tokens:raw.usage.cache_read_input_tokens,
  } : null;
  const saved = {...metadata, status:'response_received', stop_reason:raw?.stop_reason, usage, content};
  const temporary = `${file}.tmp`;
  fs.writeFileSync(temporary, JSON.stringify(saved, null, 2) + '\n', {flag:'wx'});
  fs.renameSync(temporary, file);
  return response;
}
module.exports = {capturePublicResponse};
