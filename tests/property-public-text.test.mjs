import test from 'node:test';
import assert from 'node:assert/strict';
import { propertyPublicText } from '../src/lib/property-public-text.ts';
const empty = { natureza: null, quartos: null, zona: null, freguesia: null, concelho: null, titulo: null, descricao: null };

test('retains the catalogue fallbacks when public text is missing', () => {
  assert.deepEqual(propertyPublicText(empty), { type: 'Imóvel', location: 'Figueira da Foz', title: 'Imóvel em Figueira da Foz', description: 'Imóvel localizado em Figueira da Foz.' });
  assert.deepEqual(propertyPublicText({ ...empty, natureza: 'Apartamento', quartos: 2, zona: 'Buarcos', concelho: 'Figueira da Foz' }), {
    type: 'Apartamento T2', location: 'Buarcos - Figueira da Foz', title: 'Apartamento T2 em Buarcos - Figueira da Foz', description: 'Apartamento T2 localizado em Buarcos - Figueira da Foz.',
  });
});

test('keeps explicit title and description and does not attach bedrooms to land', () => {
  const text = propertyPublicText({ ...empty, natureza: 'Terreno', quartos: 2, titulo: '  Terreno à venda  ', descricao: '  Projeto aprovado.  ' });
  assert.equal(text.type, 'Terreno');
  assert.equal(text.title, 'Terreno à venda');
  assert.equal(text.description, 'Projeto aprovado.');
});
