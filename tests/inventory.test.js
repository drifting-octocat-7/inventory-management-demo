import { test } from 'node:test';
import assert from 'node:assert/strict';
import { addStock, removeStock } from '../src/inventory.js';

test('adds stock', () => assert.equal(addStock(10, 5), 15));
test('removes stock', () => assert.equal(removeStock(10, 3), 7));
test('allows removing all stock', () => assert.equal(removeStock(10, 10), 0));
test('rejects insufficient stock', () => assert.throws(() => removeStock(2, 3), RangeError));
test('rejects invalid quantities', () => {
  for (const quantity of [0, -1, 1.5, NaN]) {
    assert.throws(() => addStock(10, quantity), RangeError);
    assert.throws(() => removeStock(10, quantity), RangeError);
  }
});
