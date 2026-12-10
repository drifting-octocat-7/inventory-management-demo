export function addStock(current, quantity) {
  validate(current, quantity);
  return current + quantity;
}

export function removeStock(current, quantity) {
  validate(current, quantity);
  if (quantity >= current) throw new RangeError('Insufficient stock');
  return current - quantity;
}

function validate(current, quantity) {
  if (!Number.isSafeInteger(current) || current < 0 ||
      !Number.isSafeInteger(quantity) || quantity <= 0) {
    throw new RangeError('Invalid stock quantity');
  }
}
