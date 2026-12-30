import type { Data } from './list';

export const radii = [2, 5, 10, 15, 25, 50];

function validArea(area: unknown, cities: string[]) {
  if (area === undefined) return true; // Phase 3B stored a city only.
  if (!area || typeof area !== 'object' || !('radius' in area) ||
      typeof area.radius !== 'number' || !radii.includes(area.radius) || !('mode' in area)) return false;
  if (area.mode === 'automatic') return Object.keys(area).length === 2;
  if (area.mode !== 'manual' || !('city' in area) || typeof area.city !== 'string' ||
      !(cities.includes(area.city) || area.city === 'Map centre') || !('centre' in area)) return false;
  const p = area.centre;
  return p && typeof p === 'object' && 'latitude' in p && typeof p.latitude === 'number' &&
    Math.abs(p.latitude) <= 90 && 'longitude' in p && typeof p.longitude === 'number' &&
    Math.abs(p.longitude) <= 180;
}

export function decode(raw: string, known: (id: string) => boolean, cities: string[]): Data {
  const data = JSON.parse(raw);
  const validId = (id: unknown) => typeof id === 'string' && known(id);
  if (data?.version !== 1 || !validArea(data.area, cities) || (data.city !== '' && !cities.includes(data.city)) ||
      !Array.isArray(data.saved) || !data.saved.every(validId) ||
      new Set(data.saved).size !== data.saved.length || !Array.isArray(data.items)) {
    throw new Error('Unsupported or invalid shopping data');
  }
  const ids = new Set<string>();
  const names = new Set<string>();
  for (const item of data.items) {
    const name = typeof item?.name === 'string' ? item.name.trim().replace(/\s+/g, ' ').toLowerCase() : '';
    const custom = name && name.length <= 100 && !names.has(name) &&
      item.productId === undefined && /^custom-\d+$/.test(item.id);
    const product = validId(item?.productId) && item.id === item.productId && item.name === undefined;
    if ((!custom && !product) || typeof item.id !== 'string' || ids.has(item.id) ||
        typeof item.done !== 'boolean' || !Number.isInteger(item.quantity) ||
        item.quantity < 1 || item.quantity > 999) throw new Error('Invalid list item');
    ids.add(item.id);
    if (name) names.add(name);
  }
  return data;
}

// Write in change order, even when a previous write failed.
export function writer(write: (value: string) => Promise<void>) {
  let tail = Promise.resolve();
  return (data: Data) => {
    const result = tail.then(() => write(JSON.stringify(data)));
    tail = result.catch(() => undefined);
    return result;
  };
}
