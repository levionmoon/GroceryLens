import type { Data } from './list';

export function decode(raw: string, known: (id: string) => boolean, cities: string[]): Data {
  const data = JSON.parse(raw);
  const validId = (id: unknown) => typeof id === 'string' && known(id);
  if (data?.version !== 1 || (data.city !== '' && !cities.includes(data.city)) ||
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
