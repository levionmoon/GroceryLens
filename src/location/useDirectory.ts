import { useMemo } from 'react';
import { centres } from '../data/cities';
import { stores } from '../data/stores';
import { directory, type Point } from './geo';

const markets = [{ centre: centres['Nanaimo, BC'], reachKm: 12 }];

export function useDirectory(centre: Point | undefined, km: number) {
  return useMemo(() => directory(stores, centre, km, markets), [centre, km]);
}
