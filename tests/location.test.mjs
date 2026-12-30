import test from 'node:test';
import assert from 'node:assert/strict';
import { cities, centres } from '../src/data/cities.ts';
import { stores } from '../src/data/stores.ts';
import { nearby, straightLineKm } from '../src/location/geo.ts';
import { locate, preference, shouldRefresh } from '../src/location/preferences.ts';
import { initial, reduce } from '../src/state/list.ts';
import { decode, radii } from '../src/state/storage.ts';

const origin = { latitude: 0, longitude: 0 };
const east = longitude => ({ ...origin, longitude });

test('great-circle kilometres handle zero, symmetry and the date line', () => {
  assert.equal(straightLineKm(origin, origin), 0);
  assert.ok(Math.abs(straightLineKm(origin, east(1)) - 111.195) < 0.001);
  assert.ok(Math.abs(straightLineKm(east(179.9), east(-179.9)) - 22.239) < 0.001);
  const a = centres['Nanaimo, BC'], b = centres['Vancouver, BC'];
  assert.equal(straightLineKm(a, b), straightLineKm(b, a));
  assert.ok(straightLineKm(a, b) > 59 && straightLineKm(a, b) < 62);
});

test('radius includes its boundary, sorts nearest first and excludes unverified records', () => {
  const fixture = (x, verification = 'verified') => ({ ...east(x), verification });
  const records = [fixture(1), fixture(0.025), fixture(0.01), fixture(0, 'unverified')];
  const results = nearby(records, origin, straightLineKm(origin, east(0.025)));
  assert.deepEqual(results.map(r => r.store), [records[2], records[1]]);
  assert.deepEqual(nearby(stores, origin, 50), []);
});

const city = 'Victoria, BC';
const manual = preference({ mode: 'manual', label: city, centre: centres[city] }, 15);
const auto = preference({ mode: 'automatic', label: city, centre: centres[city] }, 10);
const parse = area => decode(JSON.stringify({ ...initial, area }), () => false, cities);

test('manual stays fixed and automatic refresh is throttled', () => {
  assert.equal(shouldRefresh(manual, null, 500000), false);
  assert.equal(shouldRefresh(undefined, null, 500000), false);
  assert.equal(shouldRefresh(auto, null, 1), true);
  assert.equal(shouldRefresh(auto, 1, 300000), false);
  assert.equal(shouldRefresh(auto, 1, 300001), true);
  assert.deepEqual(auto, { mode: 'automatic', radius: 10 });
  assert.deepEqual(parse(manual).area, manual);
  const previous = { data: { ...initial, city }, removed: [] };
  const state = reduce(previous, { type: 'area', area: auto });
  assert.equal(previous.data.city, city);
  assert.equal(state.data.city, '');
  assert.deepEqual(state.data.area, auto);
});

test('decode accepts legacy cities and valid radii but rejects unwanted GPS history', () => {
  assert.equal(decode(JSON.stringify({ ...initial, city }), () => false, cities).city, city);
  for (const radius of radii) assert.equal(parse({ ...auto, radius }).area.radius, radius);
  assert.throws(() => parse({ ...auto, radius: 12 }));
  assert.throws(() => parse({ ...auto, centre: origin }));
  assert.throws(() => parse({ ...manual, centre: east(181) }));
  assert.equal(cities.length, 28);
  for (const c of cities) {
    assert.ok(centres[c].latitude > 40 && centres[c].latitude < 84);
    assert.ok(centres[c].longitude > -142 && centres[c].longitude < -52);
  }
});

const denied = { granted: false, canAskAgain: true };
const allowed = { granted: true, canAskAgain: true };
const source = {
  enabled: async () => true,
  permission: async () => denied,
  request: async () => allowed,
  position: async () => centres[city],
  city: async () => city,
};

test('services off, denied and restricted never read coordinates or prompt on refresh', async () => {
  let calls = 0;
  const blocked = { ...source, request: async () => { calls++; return denied; },
    position: async () => { calls++; return origin; } };
  assert.equal(await locate({ ...blocked, enabled: async () => false }, true), 'disabled');
  assert.equal(await locate(blocked, false), 'denied');
  const restricted = { ...blocked, permission: async () => ({ ...denied, canAskAgain: false }) };
  assert.equal(await locate(restricted, true), 'restricted');
  assert.equal(calls, 0);
  assert.equal(await locate(blocked, true), 'denied');
  assert.equal(calls, 1);
});

test('explicit request rounds coordinates and falls back if geocoding fails', async () => {
  const fix = await locate(source, true);
  assert.equal(fix.label, city);
  assert.equal(fix.centre.latitude, 48.436);
  const fallback = await locate({ ...source, city: async () => { throw new Error(); } }, true);
  assert.equal(fallback.label, 'Approximate location');
  assert.deepEqual(fallback.centre, fix.centre);
});

test('timeout and native failure return actionable errors', async () => {
  assert.equal(await locate({ ...source, position: () => new Promise(() => {}) }, true, 5), 'timeout');
  assert.equal(await locate({ ...source, position: async () => { throw new Error(); } }, true), 'unavailable');
});
