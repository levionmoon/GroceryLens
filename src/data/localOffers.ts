import type { Offer } from './catalogue';
import type { Match } from '../location/geo';

export type LocalOffer = Offer & {
  sample: false;
  storeId: string;
  retailerId: string;
  sourceReference: string;
  checkedAt: string;
  expiresAt: string;
  verified: true;
};

// No authorised store-specific price feed yet. Never match a sample by retailer name.
export const localOffers: readonly LocalOffer[] = [];

export function offersForStores(offers: readonly LocalOffer[], matches: readonly Match[], now: number) {
  const branches = new Map(matches.map(({ store }) => [store.id, store]));
  return offers.filter(o => {
    const store = branches.get(o.storeId);
    return o.sample === false && o.verified === true && !!o.sourceReference &&
      store?.verification === 'verified' && store.retailerId === o.retailerId &&
      Number.isSafeInteger(o.priceCents) && o.priceCents >= 0 &&
      Date.parse(o.checkedAt) <= now && now < Date.parse(o.expiresAt);
  });
}
