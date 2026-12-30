import Icon from '@expo/vector-icons/MaterialCommunityIcons';
import { StyleSheet, useWindowDimensions, View } from 'react-native';
import type { Deal } from '../data/sampleDeals';
import { radius, space } from '../theme/tokens';
import { useColors } from '../theme/useColors';
import { ThemedText } from './ThemedText';

const icons = {
  produce: 'leaf',
  dairy: 'bottle-soda-classic-outline',
  household: 'paper-roll-outline',
  eggs: 'egg-outline',
  bakery: 'bread-slice-outline',
} as const;

export function DealRow({ deal }: { deal: Deal }) {
  const colors = useColors();
  const { width, fontScale } = useWindowDimensions();
  const stacked = width / fontScale < 320;
  const price = '$' + (deal.priceCents / 100).toFixed(2);
  const accent = deal.category === 'produce' ? colors.savings : colors.primary;

  return (
    <View
      accessible
      accessibilityLabel={`${deal.name}, ${deal.size}, ${deal.retailer}, sample price ${price} Canadian`}
      style={[styles.row, { borderColor: colors.divider }]}
    >
      {!stacked && (
        <View style={[styles.tile, { backgroundColor: accent + '14' }]}>
          <Icon accessible={false} name={icons[deal.category]} size={26} color={accent} />
        </View>
      )}
      <View style={[styles.details, !stacked && styles.inline]}>
        <View style={styles.description}>
          <ThemedText variant="button">{deal.name}</ThemedText>
          <ThemedText variant="detail" tone="secondary">{deal.size} · {deal.retailer}</ThemedText>
        </View>
        <ThemedText variant="price" style={styles.price}>{price}</ThemedText>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.md,
    paddingVertical: space.md,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  tile: { width: 48, height: 48, borderRadius: radius.control, alignItems: 'center', justifyContent: 'center' },
  details: { flex: 1, gap: space.sm },
  inline: { flexDirection: 'row', alignItems: 'center' },
  description: { flexShrink: 1, flexGrow: 1, gap: space.xs },
  price: { textAlign: 'right', fontVariant: ['tabular-nums'] },
});
