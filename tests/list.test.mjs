import test from 'node:test';
import assert from 'node:assert/strict';
import { reduce, initial, totals } from '../src/state/list.ts';
import { decode, writer } from '../src/state/storage.ts';
import { byId } from '../src/data/catalogue.ts';
import { cities } from '../src/data/cities.ts';

const start = { data: initial, removed: [] };
const add = { type: 'add', id: 'dl2-4' };
const custom = { type: 'custom', id: 'custom-1', name: '  green  tea ' };
const check = { type: 'check', id: add.id };
const list = (...actions) => actions.reduce(reduce, start);
const decodeData = raw => decode(raw, id => byId.has(id), cities);

test('stable product IDs prevent duplicates and quantity cannot fall below one', () => {
  const state = list(add, add, { type: 'quantity', id: add.id, delta: -1 });
  assert.equal(state.data.items.length, 1);
  assert.equal(state.data.items[0].quantity, 1);
  assert.equal(initial.items.length, 0);
});

test('custom items trim, reject duplicates and keep identity on edit', () => {
  const duplicate = { ...custom, id: 'custom-2', name: 'GREEN tea' };
  const state = list(custom, duplicate, { ...custom, name: 'Mint tea' });
  assert.deepEqual(state.data.items, [{ id: custom.id, name: 'Mint tea', quantity: 1, done: false }]);
});

test('sample totals include checked units and exclude unknown prices', () => {
  const state = list(add, custom, check, { type: 'quantity', id: add.id, delta: 1 });
  assert.deepEqual(totals(state.data.items, id => byId.get(id).offers[0].priceCents),
    { cents: 1238, quantity: 3, done: 2, unknown: 1 });
});

test('clear and undo preserve unrelated edits without duplicate restores', () => {
  const state = list(add, custom, check, { type: 'clear' });
  assert.deepEqual(state.data.items.map(i => i.id), [custom.id]);
  const undone = reduce(state, { type: 'undo' });
  assert.equal(undone.data.items[1].done, true);
  const remove = { type: 'remove', id: add.id };
  assert.deepEqual(list(add, remove, { type: 'undo' }).data, list(add).data);
  assert.deepEqual(list(add, remove, add, { type: 'undo' }).data, list(add).data);
});

test('versioned shopping data round trips city, favourites and list', () => {
  const save = { type: 'save', id: add.id };
  const state = list(custom, add, save, check, { type: 'city', city: 'Nanaimo, BC' });
  assert.deepEqual(decodeData(JSON.stringify(state.data)), state.data);
  assert.deepEqual(reduce(state, save).data.saved, []);
});

test('reject corrupt, unknown or duplicate data instead of silently resetting', () => {
  assert.throws(() => decodeData('{'));
  const item = list(add).data.items[0];
  for (const invalid of [{ version: 2 }, { saved: ['unknown'] }, { city: 'unknown' },
    { items: [item, item] }, { items: [{ ...item, quantity: -1 }] }, { items: [null] }]) {
    assert.throws(() => decodeData(JSON.stringify({ ...initial, ...invalid })));
  }
});

test('failed writes are reported and the queue saves the next revision in order', async () => {
  const seen = [];
  const write = writer(async raw => {
    seen.push(decodeData(raw));
    if (seen.length === 1) throw new Error('disk full');
  });
  const a = write(initial);
  const b = write(list(add).data);
  await assert.rejects(a, /disk full/);
  await b;
  assert.deepEqual(seen, [initial, list(add).data]);
});
