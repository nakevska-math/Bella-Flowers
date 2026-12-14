// Run with: npm test
import test from 'node:test';
import assert from 'node:assert/strict';

import { validateReservation, todayISO } from '../src/lib/validation.js';
import { BOUQUETS as PRODUCTS, BOUQUET_NAMES } from '../src/data/bouquets.js';

const TODAY = '2026-06-15';
const BOUQUETS = ['Blush Romance', 'Sunny Morning'];

function valid(overrides) {
  return Object.assign({
    name: 'Ana Petrova',
    email: 'ana@example.com',
    phone: '+389 70 123 456',
    bouquet: 'Blush Romance',
    quantity: '2',
    date: '2026-06-20',
    fulfilment: 'pickup',
    address: '',
    message: ''
  }, overrides);
}

function check(data) {
  return validateReservation(data, { today: TODAY, bouquets: BOUQUETS });
}

test('accepts a complete, valid reservation', () => {
  const r = check(valid());
  assert.equal(r.valid, true);
  assert.deepEqual(r.errors, {});
});

test('each required field shows an error when empty', () => {
  const r = check({ name: '', email: '', phone: '', bouquet: '', quantity: '', date: '', fulfilment: '' });
  assert.equal(r.valid, false);
  for (const f of ['name', 'email', 'phone', 'bouquet', 'quantity', 'date', 'fulfilment']) {
    assert.ok(r.errors[f], `expected error for ${f}`);
  }
});

test('whitespace-only name is treated as empty', () => {
  assert.ok(check(valid({ name: '   ' })).errors.name);
});

test('rejects invalid email formats', () => {
  for (const email of ['ana', 'ana@', 'ana@example', 'ana @example.com', '@example.com']) {
    assert.ok(check(valid({ email })).errors.email, email);
  }
  assert.equal(check(valid({ email: '  ana@example.com  ' })).valid, true);
});

test('rejects invalid phone numbers', () => {
  for (const phone of ['abc123456', '12345', '070-12a-456']) {
    assert.ok(check(valid({ phone })).errors.phone, phone);
  }
  assert.equal(check(valid({ phone: '(070) 123-456' })).valid, true);
});

test('rejects quantity outside range or not a whole number', () => {
  for (const quantity of ['0', '-1', '1.5', '21', 'abc']) {
    assert.ok(check(valid({ quantity })).errors.quantity, quantity);
  }
  assert.equal(check(valid({ quantity: '1' })).valid, true);
  assert.equal(check(valid({ quantity: '20' })).valid, true);
});

test('rejects past dates, accepts today and future', () => {
  assert.ok(check(valid({ date: '2026-06-14' })).errors.date);
  assert.equal(check(valid({ date: TODAY })).valid, true);
  assert.equal(check(valid({ date: '2027-01-01' })).valid, true);
  assert.ok(check(valid({ date: 'not-a-date' })).errors.date);
});

test('delivery address is required only for delivery', () => {
  assert.ok(check(valid({ fulfilment: 'delivery', address: '' })).errors.address);
  assert.equal(check(valid({ fulfilment: 'delivery', address: 'Flower Street 12' })).valid, true);
  assert.equal(check(valid({ fulfilment: 'pickup', address: '' })).valid, true);
});

test('rejects a message longer than 300 characters', () => {
  assert.ok(check(valid({ message: 'a'.repeat(301) })).errors.message);
  assert.equal(check(valid({ message: 'a'.repeat(300) })).valid, true);
});

test('rejects a bouquet not in the list', () => {
  assert.ok(check(valid({ bouquet: 'Plastic Flowers' })).errors.bouquet);
});

test('todayISO formats a local date as YYYY-MM-DD', () => {
  assert.equal(todayISO(new Date(2026, 0, 5)), '2026-01-05');
});

test('product data has at least 6 unique, complete bouquets', () => {
  assert.ok(PRODUCTS.length >= 6, 'at least 6 products');
  assert.equal(new Set(BOUQUET_NAMES).size, PRODUCTS.length, 'names are unique');
  for (const b of PRODUCTS) {
    assert.ok(b.name && b.description && b.price > 0 && b.emoji && b.tone, b.name);
  }
});
