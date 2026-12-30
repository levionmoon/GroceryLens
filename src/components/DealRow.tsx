import Icon from '@expo/vector-icons/MaterialCommunityIcons';
import { router } from 'expo-router';
import { memo } from 'react';
import { Keyboard, Pressable, StyleSheet, useWindowDimensions, View } from 'react-native';
import { money, size, type Listing, type Offer } from '../data/catalogue';
import { radius, space } from '../theme/tokens';
import { useColors } from '../theme/useColors';
import { ThemedText } from './ThemedText';

const icons = {
  Produce: 'leaf', Dairy: 'bottle-soda-classic-outline', Household: 'paper-roll-outline',
  Eggs: 'egg-outline', Bakery: 'bread-slice-outline', Pantry: 'food-outline',
} as const;

export function ProductIcon({ item, large }: { item: Listing; large?: boolean }) {
  const colors = useColors();
  const accent = item.category === 'Produce' ? colors.savings : colors.primary;
  const width = large ? 80 : 48;
  return (
    <View style={[styles.tile, { width, height: width, backgroundColor: accent + '14' }]}>
      <Icon accessible={false} name={icons[item.category]} size={large ? 42 : 26} color={accent} />
    </View>
  );
}

export const DealRow = memo(function DealRow({ item, offer }: { item: Listing; offer: Offer }) {
  const colors = useColors();
  const { width, fontScale } = useWindowDimensions();
  const stacked = width / fontScale < 345;
  const price = money(offer.priceCents);
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${item.brand}, ${item.name}, ${item.variant}, ${size(item)}, ${offer.retailer}, sample price ${price} Canadian`}
      accessibilityHint="View this product and compare sample prices"
      onPress={() => {
        Keyboard.dismiss();
        router.navigate({ pathname: '/product', params: { id: item.id } });
      }}
      style={({ pressed }) => [styles.row, {
        borderColor: colors.divider, backgroundColor: pressed ? colors.tint : colors.background,
      }]}
    >
      {!stacked && <ProductIcon item={item} />}
      <View style={[styles.details, !stacked && styles.inline]}>
        <View style={styles.description}>
          <ThemedText variant="caption" tone="primary">{item.brand}</ThemedText>
          <ThemedText variant="button">{item.name} · {item.variant}</ThemedText>
          <ThemedText variant="detail" tone="secondary">{size(item)} · {offer.retailer}</ThemedText>
        </View>
        <ThemedText variant="price" style={styles.price}>{price}</ThemedText>
      </View>
    </Pressable>
  );
});

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row', alignItems: 'center', gap: space.md, paddingVertical: space.md,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  tile: { borderRadius: radius.control, alignItems: 'center', justifyContent: 'center' },
  details: { flex: 1, gap: space.sm },
  inline: { flexDirection: 'row', alignItems: 'center' },
  description: { flexShrink: 1, flexGrow: 1, gap: space.xs },
  price: { textAlign: 'right', fontVariant: ['tabular-nums'] },
});
