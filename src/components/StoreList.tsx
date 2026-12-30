import { useEffect, useState } from 'react';
import { Alert, Linking, Platform, StyleSheet, View } from 'react-native';
import { localOffers, offersForStores } from '../data/localOffers';
import type { Match } from '../location/geo';
import { space } from '../theme/tokens';
import { useColors } from '../theme/useColors';
import { Action } from './Action';
import { RetailerBadge } from './RetailerBadge';
import { ThemedText } from './ThemedText';

async function directions({ store }: Match) {
  const destination = store.latitude + ',' + store.longitude;
  const fallback = 'https://www.google.com/maps/dir/?api=1&destination=' + destination;
  const uri = Platform.OS === 'ios' ? 'https://maps.apple.com/?daddr=' + destination
    : 'google.navigation:q=' + destination;
  try {
    await Linking.openURL(uri);
  } catch {
    try { await Linking.openURL(fallback); }
    catch { Alert.alert('Unable to open maps', store.streetAddress + ', ' + store.city); }
  }
}

export function StoreDetails({ match }: { match: Match }) {
  const { store, distanceKm } = match;
  const [now, setNow] = useState(Date.now);
  const prices = offersForStores(localOffers, [match], now);
  const expires = Math.min(...prices.map(o => Date.parse(o.expiresAt)));
  useEffect(() => {
    if (!Number.isFinite(expires)) return;
    const delay = Math.min(2_147_483_647, Math.max(0, expires - Date.now()));
    const timer = setTimeout(() => setNow(Date.now()), delay);
    return () => clearTimeout(timer);
  }, [expires, now]);
  return (
    <View style={{ gap: space.sm }}>
      <View style={{ flexDirection: 'row', gap: space.sm, alignItems: 'center' }}>
        <RetailerBadge retailer={store.retailerId} />
        <ThemedText accessibilityRole="header" variant="button" style={{ flex: 1 }}>{store.name}</ThemedText>
      </View>
      <ThemedText variant="detail">{store.streetAddress}, {store.city}, {store.province} {store.postalCode}</ThemedText>
      <ThemedText tone="secondary" variant="detail">
        {distanceKm.toFixed(2)} km straight-line · {prices.length ? 'Verified prices available' : 'No verified prices'}
      </ThemedText>
      <Action icon="directions" label="Get directions" onPress={() => directions(match)} />
    </View>
  );
}

export function StoreList({ matches }: { matches: Match[] }) {
  const colors = useColors();
  return matches.map(match => (
    <View key={match.store.id} style={{
      borderTopColor: colors.divider, borderTopWidth: StyleSheet.hairlineWidth, paddingTop: space.md,
    }}>
      <StoreDetails match={match} />
    </View>
  ));
}
