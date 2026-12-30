type Unit = 'g' | 'kg' | 'mL' | 'L' | 'rolls' | 'count';
type Category = 'Produce' | 'Dairy' | 'Household' | 'Eggs' | 'Bakery' | 'Pantry';

export type Product = {
  id: string;
  brand: string;
  name: string;
  category: Category;
  variant: string;
  quantity: number;
  unit: Unit;
  packCount?: number;
  barcode?: string;
  photo?: { uri: string; source: string; rights: string; description: string };
  sample: boolean;
};

export type Offer = {
  productId: string;
  retailer: string;
  priceCents: number;
  storeId?: string;
  checkedAt?: string;
  sample: boolean;
};

function product(id: string, brand: string, name: string, category: Category,
  variant: string, quantity: number, unit: Unit, packCount?: number): Product {
  return { id, brand, name, category, variant, quantity, unit, packCount, sample: true };
}

export const products = [
  product('berries454', 'Fresh produce', 'Strawberries', 'Produce', 'Fresh', 454, 'g'),
  product('dl325-2', 'Dairyland', 'Whole milk', 'Dairy', '3.25%', 2, 'L'),
  product('cash24', 'Cashmere', 'Toilet paper', 'Household', 'Double rolls', 24, 'rolls'),
  product('eggs12', 'Burnbrae Farms', 'Large eggs', 'Eggs', 'White', 12, 'count'),
  product('banana', 'Fresh produce', 'Bananas', 'Produce', 'Yellow', 1, 'kg'),
  product('bread675', 'Dempster’s', 'Bread', 'Bakery', 'White', 675, 'g'),
  product('dl2-2', 'Dairyland', 'Milk', 'Dairy', '2%', 2, 'L'),
  product('dl2-4', 'Dairyland', 'Milk', 'Dairy', '2%', 4, 'L'),
  product('dl1-4', 'Dairyland', 'Milk', 'Dairy', '1%', 4, 'L'),
  product('if2-4', 'Island Farms', 'Milk', 'Dairy', '2%', 4, 'L'),
  product('if2-2', 'Island Farms', 'Milk', 'Dairy', '2%', 2, 'L'),
  product('if325-4', 'Island Farms', 'Whole milk', 'Dairy', '3.25%', 4, 'L'),
  product('ifcream', 'Island Farms', 'Whipping cream', 'Dairy', '33%', 473, 'mL'),
  product('carn354', 'Carnation', 'Evaporated milk', 'Pantry', 'Regular', 354, 'mL'),
  product('carn160', 'Carnation', 'Evaporated milk', 'Pantry', 'Regular', 160, 'mL'),
  product('carn2', 'Carnation', 'Evaporated milk', 'Pantry', '2%', 354, 'mL'),
  product('cash12', 'Cashmere', 'Toilet paper', 'Household', 'Double rolls', 12, 'rolls'),
  product('roy12', 'Royale', 'Toilet paper', 'Household', 'Velour', 12, 'rolls'),
  product('roy24', 'Royale', 'Toilet paper', 'Household', 'Velour', 24, 'rolls'),
  product('roy6', 'Royale', 'Paper towels', 'Household', 'Tiger Towel', 6, 'rolls'),
  product('dawn', 'Dawn', 'Dishwashing liquid', 'Household', 'Original', 473, 'mL'),
  product('eggs18', 'Burnbrae Farms', 'Large eggs', 'Eggs', 'White', 18, 'count'),
  product('breadw', 'Dempster’s', 'Bread', 'Bakery', 'Whole wheat', 675, 'g'),
  product('oats1', 'Quaker', 'Rolled oats', 'Pantry', 'Large flake', 1, 'kg'),
  product('pb500', 'Kraft', 'Peanut butter', 'Pantry', 'Smooth', 500, 'g'),
  product('pb1000', 'Kraft', 'Peanut butter', 'Pantry', 'Smooth', 1, 'kg'),
  product('yog4', 'Oikos', 'Greek yogurt', 'Dairy', 'Vanilla', 100, 'g', 4),
  product('yog8', 'Oikos', 'Greek yogurt', 'Dairy', 'Vanilla', 100, 'g', 8),
  product('apples', 'Fresh produce', 'Apples', 'Produce', 'Gala', 1, 'kg'),
  product('carrots', 'Fresh produce', 'Carrots', 'Produce', 'Bagged', 907, 'g'),
];

function prices(productId: string, amounts: Record<string, number>): Offer[] {
  return Object.entries(amounts).map(([retailer, priceCents]) => ({
    productId, retailer, priceCents, sample: true,
  }));
}

const offers = [
  ...prices('berries454', { Walmart: 399, Superstore: 449 }),
  ...prices('dl325-2', { Superstore: 449, Walmart: 479 }),
  ...prices('cash24', { 'No Frills': 1700, Walmart: 1899 }),
  ...prices('eggs12', { Walmart: 429, Superstore: 459 }),
  ...prices('banana', { Superstore: 169 }),
  ...prices('bread675', { 'No Frills': 299 }),
  ...prices('dl2-2', { Walmart: 439, Superstore: 459 }),
  ...prices('dl2-4', { Walmart: 639, Superstore: 619, 'No Frills': 659 }),
  ...prices('dl1-4', { Walmart: 609 }),
  ...prices('if2-4', { Superstore: 649, 'Save-On-Foods': 699 }),
  ...prices('if2-2', { 'Save-On-Foods': 469 }),
  ...prices('if325-4', { Superstore: 679 }),
  ...prices('ifcream', { Superstore: 499 }),
  ...prices('carn354', { Walmart: 249, 'No Frills': 229 }),
  ...prices('carn160', { Walmart: 159 }),
  ...prices('carn2', { Superstore: 239 }),
  ...prices('cash12', { Walmart: 999 }),
  ...prices('roy12', { Superstore: 1099, Walmart: 999 }),
  ...prices('roy24', { Superstore: 1999 }),
  ...prices('roy6', { Walmart: 1199 }),
  ...prices('dawn', { 'No Frills': 329 }),
  ...prices('eggs18', { Superstore: 619 }),
  ...prices('breadw', { 'No Frills': 349 }),
  ...prices('oats1', { Superstore: 499 }),
  ...prices('pb500', { Walmart: 449 }),
  ...prices('pb1000', { Walmart: 799, Superstore: 749 }),
  ...prices('yog4', { Walmart: 449, Superstore: 499 }),
  ...prices('yog8', { Superstore: 829 }),
  ...prices('apples', { Walmart: 399 }),
  ...prices('carrots', { 'No Frills': 249 }),
];

// Only a stable catalogue identity joins offers. Search terms never define equivalence.
export const catalogue = products.map(item => ({
  ...item,
  offers: offers.filter(o => o.productId === item.id && o.sample === item.sample)
    .sort((a, b) => a.priceCents - b.priceCents),
}));
export type Listing = typeof catalogue[number];
export const byId = new Map(catalogue.map(item => [item.id, item]));

export function money(cents: number) {
  return '$' + (cents / 100).toFixed(2);
}

export function size(p: Product) {
  return (p.packCount ? p.packCount + ' × ' : '') + p.quantity + ' ' + p.unit;
}

export function unitPrice(p: Product, cents: number) {
  const amount = p.quantity * (p.packCount ?? 1);
  const [base, label] = {
    g: [100, '100 g'], kg: [1, 'kg'], L: [1, 'L'], mL: [1000, 'L'],
    count: [1, 'item'], rolls: [1, 'roll'],
  }[p.unit] as [number, string];
  return money(Math.round(cents * base / amount)) + ' / ' + label;
}

export function savings(p: Listing) {
  return p.offers.length > 1
    ? p.offers[p.offers.length - 1].priceCents - p.offers[0].priceCents : 0;
}

const units: Record<string, string> = {
  litre: 'l', liter: 'l', millilitre: 'ml', milliliter: 'ml', kilogram: 'kg', gram: 'g',
};

export function normalize(text: string) {
  return text.normalize('NFD').replace(/[\u0300-\u036f'’]/g, '').toLowerCase()
    .replace(/(\d)\s*[x×]\s*(?=\d)/g, '$1 ')
    .replace(/(\d)\s*(litre|liter|millilitre|milliliter|kilogram|gram|kg|g|ml|l)s?\b/g,
      (_, n, unit) => n + (units[unit] ?? unit))
    .replace(/(\d)\s*%/g, '$1%').replace(/[×-]/g, ' ').trim().replace(/\s+/g, ' ');
}

export function search(query: string) {
  const terms = normalize(query).split(' ');
  return catalogue.flatMap(item => {
    const productText = normalize([item.brand, item.name, item.category, item.variant, size(item)].join(' '));
    const offer = item.offers.find(o => {
      const text = productText + ' ' + normalize(o.retailer);
      return terms.every(term => /^\d/.test(term)
        ? text.split(' ').includes(term) : text.includes(term));
    });
    return offer ? [{ item, offer }] : [];
  });
}
