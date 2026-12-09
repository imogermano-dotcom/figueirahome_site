/* eslint-disable @typescript-eslint/no-require-imports */
// Offline composition only; output remains a partial, unreviewed page.
const data = require('./extrair-servicos-dados.cjs');
const inline = require('./extrair-servicos-inline.cjs');
const actions = require('./extrair-servicos-acoes.cjs');
const labels = require('./extrair-servicos-rotulos.cjs');
const remaining = require('./extrair-servicos-restantes.cjs');

function applyPartial(source, dataDraft, inlineDraft, actionDraft, markLanguage = false, labelDraft, remainingDraft) {
  if (!dataDraft || !inlineDraft || dataDraft.locale !== inlineDraft.locale ||
      !['en','fr'].includes(dataDraft.locale) || dataDraft.reviewed !== false || inlineDraft.reviewed !== false) {
    throw new Error('Draft locale or review state mismatch');
  }
  // Validate each draft against the original before composing the changes.
  data.apply(source,dataDraft);
  if (actionDraft) {
    if (actionDraft.locale !== dataDraft.locale || actionDraft.reviewed !== false) throw new Error('Draft locale or review state mismatch');
    actions.apply(source,actionDraft);
  }
  const language = markLanguage ? dataDraft.locale : undefined;
  const withInline = inline.apply(source,inlineDraft,{language});
  let combined = withInline;
  if (actionDraft) {
    const before = actions.extract(source);
    const after = actions.extract(withInline);
    if (before.segments.length !== after.segments.length ||
        before.segments.some((item,index) => item.id !== after.segments[index].id || item.text !== after.segments[index].text)) {
      throw new Error('Inline changes affected actions');
    }
    combined = actions.apply(withInline,{...actionDraft,sourceSha256:after.sourceSha256},language);
  }
  const before = data.extract(source);
  const after = data.extract(combined);
  if (before.segments.length !== after.segments.length ||
      before.segments.some((item,index) => item.id !== after.segments[index].id || item.text !== after.segments[index].text)) {
    throw new Error('Inline changes affected structured data');
  }
  combined = data.apply(combined,{...dataDraft,sourceSha256:after.sourceSha256});
  if (labelDraft) {
    if (labelDraft.locale !== dataDraft.locale || labelDraft.reviewed !== false) throw new Error('Draft locale or review state mismatch');
    labels.apply(source,labelDraft,dataDraft.locale);
    const original = labels.extract(source);
    const current = labels.extract(combined);
    if (original.segments.length !== current.segments.length ||
        original.segments.some((item,index) => item.id !== current.segments[index].id || item.text !== current.segments[index].text)) {
      throw new Error('Other changes affected labels');
    }
    combined = labels.apply(combined,{...labelDraft,sourceSha256:current.sourceSha256},dataDraft.locale);
  }
  if (remainingDraft) {
    if (remainingDraft.locale !== dataDraft.locale || remainingDraft.reviewed !== false) throw new Error('Draft locale or review state mismatch');
    remaining.apply(source,remainingDraft);
    const original=remaining.extract(source);
    const current=remaining.extract(combined);
    if (original.segments.length !== current.segments.length ||
        original.segments.some((item,index) => item.id !== current.segments[index].id || item.text !== current.segments[index].text)) {
      throw new Error('Other changes affected remaining text');
    }
    combined=remaining.apply(combined,{...remainingDraft,sourceSha256:current.sourceSha256});
  }
  return combined;
}

module.exports = {applyPartial};
