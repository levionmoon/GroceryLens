export type Point = { latitude: number; longitude: number };
export type Store = {
  id: string;
  retailerId: string;
  name: string;
  streetAddress: string;
  city: string;
  province: string;
  postalCode?: string;
  sourceReference: string;
} & ((Point & { verification: 'verified'; verifiedOn: string; coordinateSource: string }) |
  { verification: 'unverified'; latitude?: number; longitude?: number });

type Verified = Extract<Store, { verification: 'verified' }>;
export type Match = { store: Verified; distanceKm: number };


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
    .filter((store): store is Verified => store.verification === 'verified' &&
      Number.isFinite(store.latitude) && Math.abs(store.latitude) <= 90 &&
      Number.isFinite(store.longitude) && Math.abs(store.longitude) <= 180)
    .map(store => ({ store, distanceKm: straightLineKm(centre, store) }))
    .filter(({ distanceKm }) => distanceKm <= radiusKm)
    .sort((a, b) => a.distanceKm - b.distanceKm);
}

// A pilot coverage zone, not a municipal boundary. A large search may also reach it from outside.
export function directory(records: readonly Store[], centre: Point | undefined, radiusKm: number,
  markets: readonly { centre: Point; reachKm: number }[]) {
  const matches = centre ? nearby(records, centre, radiusKm) : [];
  const supported = !!centre && (matches.length > 0 ||
    markets.some(m => straightLineKm(centre, m.centre) <= m.reachKm));
  return { supported, matches };
}
