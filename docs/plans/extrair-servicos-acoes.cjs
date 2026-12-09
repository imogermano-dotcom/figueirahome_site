/* eslint-disable @typescript-eslint/no-require-imports */
const inline = require('./extrair-servicos-inline.cjs');
const options = {
  containers:['li','figcaption','a','button'],
  recurseUnsupported:true,
  decodeEntities:true,
  // Literal contact details need no translation and must remain untouched.
  filter:item => !(/^\+?[\d\s]+$/.test(item.text) || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(item.text)),
};
module.exports = {
  extract:source => inline.extract(source,options),
  apply:(source,candidate,language) => inline.apply(source,candidate,{...options,language}),
  validMarkers:inline.validMarkers,
};
