import assert from 'node:assert/strict';
import test from 'node:test';
import { filterDeals, sampleDeals } from '../src/data/sampleDeals.ts';

const names = query => filterDeals(sampleDeals, query).map(deal => deal.name);

test('empty and cleared queries restore all six samples in order', () => {
  assert.equal(sampleDeals.length, 6);
  assert.deepEqual(filterDeals(sampleDeals, '  '), sampleDeals);
  assert.deepEqual(names('milk'), ['Whole milk']);
  assert.deepEqual(filterDeals(sampleDeals, ''), sampleDeals);
});

test('matches product, store and size across case and whitespace', () => {
  assert.deepEqual(names('  WaLMarT   '), ['Strawberries', 'Large eggs']);
  assert.deepEqual(names('24 rolls'), ['Toilet paper']);
  assert.deepEqual(names('frills bre'), ['Bread']);
  assert.deepEqual(names('kg bananas'), ['Bananas']);
});

test('requires every term and treats punctuation literally', () => {
  assert.deepEqual(names('milk walmart'), []);
  assert.deepEqual(names('.*'), []);
});

test('matches a brand when supplied without assuming one for samples', () => {
  const branded = { ...sampleDeals[0], brand: 'Example' };
  assert.deepEqual(filterDeals([branded], 'example'), [branded]);
  assert.deepEqual(names('example'), []);
});

test('keeps quantities with their units instead of matching unrelated digits', () => {
  assert.deepEqual(names('2 L'), ['Whole milk']);
  assert.deepEqual(names('2L'), ['Whole milk']);
  assert.deepEqual(names('454g'), ['Strawberries']);
});
