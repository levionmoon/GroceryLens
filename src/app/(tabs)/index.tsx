import Icon from '@expo/vector-icons/MaterialCommunityIcons';
import { useState } from 'react';
import { Keyboard, Pressable, StyleSheet, View } from 'react-native';
import { DealRow } from '../../components/DealRow';
import { ProductSearch } from '../../components/ProductSearch';
import { Screen } from '../../components/Screen';
import { ShoppingLocation } from '../../components/ShoppingLocation';
import { ThemedText } from '../../components/ThemedText';
import { search } from '../../data/catalogue';
import { radius, space } from '../../theme/tokens';
import { useColors } from '../../theme/useColors';

function ScannerNotice() {
  const colors = useColors();
  const [expanded, setExpanded] = useState(false);

  return (
    <View style={styles.group}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Scan a product. Scanner unavailable."
        accessibilityHint="Toggle information about scanning"
        accessibilityState={{ expanded }}
        onPress={() => {
          Keyboard.dismiss();
          setExpanded(value => !value);
        }}
        style={({ pressed }) => [
          styles.scanner,
          { backgroundColor: pressed ? colors.pressed : colors.primary },
        ]}
      >
        <Icon name="camera-outline" size={34} color={colors.onPrimary} accessible={false} />
        <View style={styles.scanText}>
          <ThemedText tone="onPrimary" variant="heading">Scan a product</ThemedText>
          <ThemedText tone="onPrimary" variant="detail">Compare prices near you</ThemedText>
          <View style={styles.status}>
            <Icon name="information-outline" size={16} color={colors.onPrimary} accessible={false} />
            <ThemedText tone="onPrimary" variant="caption" style={styles.shrink}>Unavailable</ThemedText>
          </View>
        </View>
      </Pressable>
      {expanded && (
        <ThemedText variant="detail" tone="secondary" accessibilityLiveRegion="polite">
          Camera scanning isn’t available yet. Search the sample groceries by name instead.
        </ThemedText>
      )}
    </View>
  );
}

export default function Home() {
  const colors = useColors();
  const [query, setQuery] = useState('');
  const results = search(query);
  const searching = query.trim().length > 0;

  return (
    <Screen>
      <View style={styles.brand}>
        <Icon name="camera-iris" size={31} color={colors.primary} accessible={false} />
        <ThemedText accessibilityRole="header" variant="brand" style={styles.shrink}>GroceryLens</ThemedText>
      </View>
      <ShoppingLocation />
      <View style={styles.controls}>
        <ProductSearch value={query} onChange={setQuery} />
        {!searching && <ScannerNotice />}
      </View>
      <View style={styles.section}>
        <ThemedText accessibilityRole="header" variant="heading" accessibilityLiveRegion="polite">
          {searching ? `Results (${results.length})` : 'Catalogue'}
        </ThemedText>
        <View style={[styles.badge, { backgroundColor: colors.tint }]}>
          <ThemedText variant="caption" tone="primary">Sample prices · CAD</ThemedText>
        </View>
      </View>
      {!searching && (
        <ThemedText tone="secondary" variant="detail">
          Illustrative prices only. These offers aren’t linked to nearby branches.
        </ThemedText>
      )}
      {results.map(({ item, offer }) => <DealRow key={item.id} item={item} offer={offer} />)}
      {results.length === 0 && (
        <View style={styles.empty}>
          <Icon name="magnify" color={colors.secondary} size={32} accessible={false} />
          <ThemedText variant="button" style={styles.center}>No sample products found</ThemedText>
          <ThemedText tone="secondary" style={styles.center}>
            Try “milk” or a store name, or clear your search to see all products.
          </ThemedText>
        </View>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  brand: { flexDirection: 'row', alignItems: 'center', gap: space.sm },
  shrink: { flexShrink: 1 },
  controls: { gap: space.md, marginTop: space.sm },
  group: { gap: space.sm },
  scanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.md,
    borderRadius: radius.control,
    padding: space.md,
  },
  scanText: { flex: 1, gap: space.xs },
  status: { flexDirection: 'row', alignItems: 'center', gap: space.xs, marginTop: space.xs },
  section: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: space.sm,
    marginTop: space.xl,
    marginBottom: space.xs,
  },
  badge: { borderRadius: radius.control, paddingVertical: space.xs, paddingHorizontal: space.sm },
  empty: { alignItems: 'center', gap: space.sm, paddingVertical: space.xl },
  center: { textAlign: 'center' },
});
