import test from 'node:test';
import assert from 'node:assert/strict';
import { localizedPropertyType, localizedPropertyStatus } from '../src/lib/translation-property-labels.ts';

test('translates known labels without changing typologies or unknown source text', () => {
  assert.deepEqual(localizedPropertyType('Moradia T3+1','en'), { text:'House T3+1', translated:true });
  assert.deepEqual(localizedPropertyType('Apartamento T2','fr'), { text:'Appartement T2', translated:true });
  assert.deepEqual(localizedPropertyType('Andar de moradia','en'), { text:'Andar de moradia', translated:false });
  assert.deepEqual(localizedPropertyStatus('Disponível','en'), { text:'Available', translated:true });
  assert.deepEqual(localizedPropertyStatus('Reservado','fr'), { text:'Reservado', translated:false });
  assert.equal(localizedPropertyType('Moradia T3+1','pt').text, 'Moradia T3+1');
});
