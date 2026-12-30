import assert from 'node:assert/strict';
import test from 'node:test';
import { stores } from '../src/data/stores.ts';
import { centres } from '../src/data/cities.ts';
import { catalogue } from '../src/data/catalogue.ts';
import { localOffers, offersForStores } from '../src/data/localOffers.ts';
import { directory, nearby, straightLineKm } from '../src/location/geo.ts';
import { finishPreview, preference } from '../src/location/preferences.ts';
import { initial, reduce } from '../src/state/list.ts';

// Synthetic points only. No test offers reference production branches.
const point = longitude => ({ latitude: 0, longitude });
const fixture = (id, x) => ({ ...point(x), id, verification: 'verified', retailerId: 'test' });
const records = [fixture('east', 0.08), fixture('west', -0.04), fixture('central', 0.01)];
const markets = [{ centre: point(0), reachKm: 12 }];
const ids = (centre, km) => directory(records, centre, km, markets).matches.map(m => m.store.id);

test('inclusive radius, stable sorted distances and a moving centre', () => {
  const edge = straightLineKm(point(0), records[1]);
  assert.deepEqual(ids(point(0), edge - 0.001), ['central']);
  assert.deepEqual(ids(point(0), edge), ['central', 'west']);
  assert.deepEqual(ids(point(0), 10), ['central', 'west', 'east']);
  assert.deepEqual(ids(point(0.08), 2), ['east']);
});

test('supported empty area, unsupported area and no selection differ', () => {
  const empty = directory(records, point(-0.09), 2, markets);
  assert.ok(empty.supported);
  assert.deepEqual(empty.matches, []);
  assert.equal(directory(records, point(30), 50, markets).supported, false);
  assert.deepEqual(directory(records, undefined, 10, markets).matches, []);
});

test('unverified, missing and malformed coordinates cannot enter the directory', () => {
  const invalid = [
    { ...records[0], verification: 'unverified' },
    { ...records[0], longitude: null }, { verification: 'verified' },
    { ...records[0], latitude: NaN }, { ...records[0], longitude: 360 },
  ];
  assert.deepEqual(nearby(invalid, point(0), 50), []);
});

test('cancel preserves committed data and radius-only apply does not move the centre', () => {
  const manual = { mode: 'manual', centre: point(0.01234), label: 'Map centre' };
  let state = { data: { ...initial, area: preference(manual, 2) }, removed: [] };
  state = reduce(state, { type: 'add', id: 'berries454' });
  state = reduce(state, { type: 'save', id: 'banana' });
  const before = state;
  const commit = (selection, km) => {
    state = reduce(state, { type: 'area', area: preference(selection, km) });
  };
  finishPreview(false, { ...manual, centre: point(0.08) }, 50, commit);
  assert.equal(state, before);
  finishPreview(true, manual, 10, commit);
  assert.equal(state.data.area.radius, 10);
  assert.deepEqual(state.data.area.centre, manual.centre);
  assert.equal(state.data.items, before.data.items);
  assert.equal(state.data.saved, before.data.saved);
});

test('only in-radius, verified, current offers for the right branch are eligible', () => {
  const matches = nearby(records, point(0), 2);
  const valid = { sample: false, verified: true, sourceReference: 'fixture', retailerId: 'test',
    storeId: 'central', productId: 'example', priceCents: 200,
    checkedAt: '2026-01-01T00:00Z', expiresAt: '2026-02-01T00:00Z' };
  const offers = [valid, { ...valid, sample: true }, { ...valid, storeId: 'east' },
    { ...valid, verified: false }, { ...valid, retailerId: 'other' }, { ...valid, expiresAt: valid.checkedAt }];
  assert.deepEqual(offersForStores(offers, matches, Date.parse('2026-01-15')), [valid]);
  assert.deepEqual(offersForStores(offers, matches, Date.parse(valid.expiresAt)), []);
});

test('directory identities and municipal provenance are unique, catalogue is isolated', () => {
  assert.equal(stores.length, 12);
  for (const field of ['id', 'sourceReference', 'coordinateSource']) {
    assert.equal(new Set(stores.map(s => s[field])).size, stores.length);
  }
  const matches = nearby(stores, centres['Nanaimo, BC'], 15);
  assert.equal(matches.length, 12);
  assert.equal(nearby(stores, centres['Nanaimo, BC'], 2).length, 1);
  assert.equal(nearby(stores, centres['Nanaimo, BC'], 10).length, 8);
  assert.equal(localOffers.length, 0);
  const samples = catalogue.flatMap(product => product.offers);
  assert.ok(samples.every(o => o.sample && !o.storeId));
  assert.deepEqual(offersForStores(samples, matches, Date.now()), []);
});
