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

test('allows adding stock to empty inventory', () => {
  assert.equal(addStock(0,5), 5);
});

test('reject removing stock from empty inventory', () => {
  assert.throws(
    () => removeStock(0, 1),
    {
      name: 'RangeError',
      message: 'Insufficient stock'
    }
  );
});

test('reject invalid current stock values', () => {
  for(const current of [-1, 1.5, NaN, Infinity]) {
    assert.throws(() => addStock(current, 1), RangeError);
    assert.throws(() => removeStock(current, 1), RangeError);
  }
});

test('allows reaching the maximum safe integer', () => {
  assert.equal(
    addStock(Number.MAX_SAFE_INTEGER - 1, 1),
    Number.MAX_SAFE_INTEGER
    );
});

test('reject stock exceeding maximum safe integer', () => {
  assert.throws(
    () => addStock(Number.MAX_SAFE_INTEGER, 1),
    {
      name: 'RangeError',
      message: 'Stock exceeds safe integer limit'
    }
  );
});
