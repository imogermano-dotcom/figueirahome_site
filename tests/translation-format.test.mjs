import test from 'node:test';
import assert from 'node:assert/strict';
import { localizedArea, localizedCurrency } from '../src/lib/translation-format.ts';
import { formatArea, formatCurrency } from '../src/lib/format.ts';

test('formats the same euro value and area for each locale', () => {
  assert.equal(localizedCurrency(420000, 'pt'), formatCurrency(420000));
  assert.equal(localizedArea(1234.5, 'pt'), formatArea(1234.5));
  assert.match(localizedCurrency(420000, 'en'), /420,000/);
  assert.match(localizedCurrency(420000, 'fr'), /420\D000/);
  assert.match(localizedArea(1234.5, 'en'), /1,234\.5 m²/);
  assert.equal(localizedArea(null, 'fr'), '-');
});
