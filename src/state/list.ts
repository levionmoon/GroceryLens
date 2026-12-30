import type { Preference } from '../location/preferences';

export type Item = {
  id: string;
  quantity: number;
  done: boolean;
} & ({ productId: string; name?: never } | { name: string; productId?: never });

export type Data = { version: 1; area?: Preference; city: string; saved: string[]; items: Item[] };
export const initial: Data = { version: 1, city: '', saved: [], items: [] };

export const clean = (name: string) => name.trim().replace(/\s+/g, ' ');
export const sameName = (a: string, b: string) => clean(a).toLowerCase() === clean(b).toLowerCase();

export type Action =
  | { type: 'add' | 'save' | 'remove' | 'check'; id: string }
  | { type: 'area'; area: Preference }
  | { type: 'city'; city: string }
  | { type: 'custom'; id: string; name: string }
  | { type: 'quantity'; id: string; delta: 1 | -1 }
  | { type: 'clear' } | { type: 'undo' };

export type State = { data: Data; removed: Item[] };

export function reduce(state: State, action: Action): State {
  const { data, removed } = state;
  const { items, saved } = data;
  const replace = (next: Item[], undo = removed) => ({
    data: { ...data, items: next }, removed: undo,
  });
  switch (action.type) {
    case 'area':
      return { ...state, data: { ...data, area: action.area, city: '' } };
    case 'city':
      return { ...state, data: { ...data, city: action.city } };
    case 'save':
      return { ...state, data: { ...data, saved: saved.includes(action.id)
        ? saved.filter(id => id !== action.id) : [...saved, action.id] } };
    case 'add':
      if (items.some(i => i.productId === action.id)) return state;
      return replace([...items, { id: action.id, productId: action.id, quantity: 1, done: false }]);
    case 'custom': {
      const name = clean(action.name);
      if (!name || name.length > 100 || items.some(i =>
        i.name && i.id !== action.id && sameName(i.name, name))) return state;
      if (items.some(i => i.id === action.id)) {
        return replace(items.map(i => i.id === action.id && i.name ? { ...i, name } : i));
      }
      return replace([...items, { id: action.id, name, quantity: 1, done: false }]);
    }
    case 'quantity':
      return replace(items.map(i => i.id === action.id
        ? { ...i, quantity: Math.max(1, Math.min(999, i.quantity + action.delta)) } : i));
    case 'check':
      return replace(items.map(i => i.id === action.id ? { ...i, done: !i.done } : i));
    case 'remove':
    case 'clear': {
      const match = (i: Item) => action.type === 'clear' ? i.done : i.id === action.id;
      const deleted = items.filter(match);
      return deleted.length ? replace(items.filter(i => !match(i)), deleted) : state;
    }
    case 'undo':
      return replace([...items, ...removed.filter(old => !items.some(i =>
        i.id === old.id || (i.name && old.name && sameName(i.name, old.name))))], []);
  }
}

export function totals(items: Item[], price: (id: string) => number | undefined) {
  let cents = 0, quantity = 0, unknown = 0, done = 0;
  for (const item of items) {
    const cost = item.productId ? price(item.productId) : undefined;
    quantity += item.quantity;
    if (item.done) done += item.quantity;
    if (cost === undefined) unknown += item.quantity;
    else cents += cost * item.quantity;
  }
  return { cents, quantity, done, unknown };
}
