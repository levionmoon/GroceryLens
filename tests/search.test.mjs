import assert from 'node:assert/strict';
import test from 'node:test';
import { catalogue, normalize, search, savings, unitPrice, money, size } from '../src/data/catalogue.ts';

const ids = query => search(query).map(({ item }) => item.id);

test('blank and cleared searches preserve the complete catalogue', () => {
  assert.equal(catalogue.length, 30);
  assert.deepEqual(ids('  '), catalogue.map(p => p.id));
  assert.deepEqual(ids(''), ids(' '));
  assert.deepEqual(ids('.*'), []);
});

test('brand, category, name, percent and multiple terms', () => {
  assert.deepEqual(ids('  DairyLand   2 %  '), ['dl2-2', 'dl2-4']);
  assert.equal(ids('Dairyland').length, 4);
  assert.deepEqual(ids('milk'), [
    'dl325-2', 'dl2-2', 'dl2-4', 'dl1-4', 'if2-4', 'if2-2', 'if325-4', 'carn354', 'carn160', 'carn2',
  ]);
  assert.equal(ids('household toilet paper').length, 4);
  assert.deepEqual(ids('pantry peanut smooth'), ['pb500', 'pb1000']);
  assert.deepEqual(ids('Dempsters whole'), ['breadw']);
  assert.deepEqual(ids('2% 3.25%'), []);
});

test('measurement boundaries, counts and city accents', () => {
  assert.deepEqual(ids('4L milk'), ['dl2-4', 'dl1-4', 'if2-4', 'if325-4']);
  assert.deepEqual(ids('4L milk'), ids('milk 4 litres'));
  assert.deepEqual(ids('2 L'), ['dl325-2', 'dl2-2', 'if2-2']);
  assert.deepEqual(ids('454g'), ['berries454']);
  assert.deepEqual(ids('24 rolls'), ['cash24', 'roy24']);
  assert.deepEqual(ids('4 × 100g'), ['yog4']);
  assert.deepEqual(ids('4x100 g'), ['yog4']);
  assert.deepEqual(ids('354 millilitres'), ['carn354', 'carn2']);
  assert.equal(normalize('Québec City'), 'quebec city');
});

test('store filters display the matching offer even when another store is cheaper', () => {
  const result = search('Walmart Dairyland 2% 4L');
  assert.equal(result.length, 1);
  assert.equal(result[0].offer.priceCents, 639);
  assert.ok(search('Walmart').every(r => r.offer.retailer === 'Walmart'));
  assert.deepEqual(ids('Walmart Superstore'), []);
});

test('all offers match a unique sample identity and sort cheapest first', () => {
  assert.equal(new Set(ids('')).size, catalogue.length);
  for (const item of catalogue) {
    assert.ok(item.sample && item.offers.length);
    assert.ok(item.offers.every(o => o.sample && o.productId === item.id && Number.isSafeInteger(o.priceCents)));
    const prices = item.offers.map(o => o.priceCents);
    assert.deepEqual(prices, [...prices].sort((a,b) => a - b));
  }
  const item = search('Dairyland milk 4L 2%')[0].item;
  assert.deepEqual(item.offers.map(o => o.priceCents), [619, 639, 659]);
  assert.equal(savings(item), 40);
  assert.equal(savings(search('bananas')[0].item), 0);
});

test('unit prices use full pack count, cents and volume conversion', () => {
  const yogurt = search('yogurt')[0].item;
  assert.equal(size(yogurt), '4 × 100 g');
  assert.equal(unitPrice(yogurt, 449), '$1.12 / 100 g');
  assert.equal(unitPrice(search('Carnation 160ml')[0].item, 159), '$9.94 / L');
  assert.equal(unitPrice(search('cashmere 24')[0].item, 1700), '$0.71 / roll');
  assert.equal(money(1700), '$17.00');
});
