export type Deal = {
  name: string;
  size: string;
  retailer: string;
  priceCents: number;
  category: 'produce' | 'dairy' | 'household' | 'eggs' | 'bakery';
  brand?: string;
};

export const sampleCities = ['Vancouver, BC', 'Calgary, AB', 'Toronto, ON', 'Montréal, QC'];

// Illustrations only. City selection never changes these offers.
export const sampleDeals: readonly Deal[] = [
  { name: 'Strawberries', size: '454 g', retailer: 'Walmart', priceCents: 399, category: 'produce' },
  { name: 'Whole milk', size: '2 L', retailer: 'Superstore', priceCents: 449, category: 'dairy' },
  { name: 'Toilet paper', size: '24 rolls', retailer: 'No Frills', priceCents: 1700, category: 'household' },
  { name: 'Large eggs', size: '12 count', retailer: 'Walmart', priceCents: 429, category: 'eggs' },
  { name: 'Bananas', size: 'per kg', retailer: 'Superstore', priceCents: 169, category: 'produce' },
  { name: 'Bread', size: '675 g', retailer: 'No Frills', priceCents: 299, category: 'bakery' },
];

function normalize(text: string) {
  return text.toLowerCase().replace(/(\d)\s+(kg|g|ml|l)\b/g, '$1$2');
}

export function filterDeals(deals: readonly Deal[], query: string) {
  const words = normalize(query.trim()).split(/\s+/);
  return deals.filter(({ name, size, retailer, brand }) => {
    const text = normalize([name, size, retailer, brand].join(' '));
    return words.every(word => text.includes(word));
  });
}
