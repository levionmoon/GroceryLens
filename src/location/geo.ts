export type Point = { latitude: number; longitude: number };
export type Store = Point & {
  id: string;
  retailerId: string;
  name: string;
  streetAddress: string;
  city: string;
  province: string;
  postalCode: string;
  sourceReference: string;
  verification: 'verified' | 'unverified';
};

// No retailer feed has been connected.
export const stores: readonly Store[] = [];

const radians = (degrees: number) => degrees * Math.PI / 180;

// Great-circle kilometres, not driving distance.
export function straightLineKm(a: Point, b: Point) {
  const h = Math.sin(radians(b.latitude - a.latitude) / 2) ** 2 +
    Math.cos(radians(a.latitude)) * Math.cos(radians(b.latitude)) *
    Math.sin(radians(b.longitude - a.longitude) / 2) ** 2;
  return 2 * 6371.0088 * Math.asin(Math.sqrt(Math.min(1, Math.max(0, h))));
}

export function nearby(records: readonly Store[], centre: Point, radiusKm: number) {
  return records
    .filter(store => store.verification === 'verified')
    .map(store => ({ store, distanceKm: straightLineKm(centre, store) }))
    .filter(({ distanceKm }) => distanceKm <= radiusKm)
    .sort((a, b) => a.distanceKm - b.distanceKm);
}
