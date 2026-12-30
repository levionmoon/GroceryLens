import { ProductImage } from './ProductImage';
import { router } from 'expo-router';
import { memo } from 'react';
import { Keyboard, Pressable, StyleSheet, useWindowDimensions, View } from 'react-native';
import { money, size, type Listing, type Offer } from '../data/catalogue';
import { space } from '../theme/tokens';
import { useColors } from '../theme/useColors';
import { ThemedText } from './ThemedText';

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
      <ProductImage item={item} />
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
  details: { flex: 1, gap: space.sm },
  inline: { flexDirection: 'row', alignItems: 'center' },
  description: { flexShrink: 1, flexGrow: 1, gap: space.xs },
  price: { textAlign: 'right', fontVariant: ['tabular-nums'] },
});
