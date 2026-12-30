import { useLocalSearchParams } from 'expo-router';
import { View } from 'react-native';
import { ProductIcon } from '../components/DealRow';
import { ProductActions } from '../components/ProductActions';
import { Screen } from '../components/Screen';
import { ThemedText } from '../components/ThemedText';
import { byId, money, savings, size, unitPrice } from '../data/catalogue';
import { radius, space } from '../theme/tokens';
import { useColors } from '../theme/useColors';

export default function ProductDetails() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const item = byId.get(id);
  const colors = useColors();
  if (!item) return <Screen detail><ThemedText>Product not found.</ThemedText></Screen>;
  const difference = savings(item);
  return (
    <Screen detail>
      <View style={{ gap: space.md }}>
        <ProductIcon item={item} large />
        <View style={{ gap: space.xs }}>
          <ThemedText tone="primary" variant="button">{item.brand}</ThemedText>
          <ThemedText accessibilityRole="header" variant="brand">{item.name}</ThemedText>
          <ThemedText tone="secondary">{item.variant} · {size(item)}</ThemedText>
        </View>
        <View style={{ padding: space.md, gap: space.sm, backgroundColor: colors.tint, borderRadius: radius.control }}>
          <ThemedText variant="button">Lowest sample price · CAD</ThemedText>
          <ThemedText variant="title">{money(item.offers[0].priceCents)}</ThemedText>
          {difference > 0 && (
            <ThemedText tone="savings">Save up to {money(difference)} versus the highest sample price.</ThemedText>
          )}
        </View>
        <ProductActions id={id} />
        <ThemedText variant="heading" accessibilityRole="header">Sample offers · CAD</ThemedText>
        <ThemedText variant="detail" tone="secondary">Illustrative prices only. Local prices and stock haven’t been verified.</ThemedText>
        {item.offers.map(offer => (
          <View key={offer.retailer} style={{
            flexDirection: 'row', justifyContent: 'space-between', gap: space.sm,
            flexWrap: 'wrap', paddingBottom: space.md, borderBottomWidth: 1, borderColor: colors.divider,
          }}>
            <ThemedText variant="button">{offer.retailer}</ThemedText>
            <View style={{ alignItems: 'flex-end', flexShrink: 1 }}>
              <ThemedText variant="price">{money(offer.priceCents)}</ThemedText>
              <ThemedText tone="secondary" variant="detail">{unitPrice(item, offer.priceCents)}</ThemedText>
            </View>
          </View>
        ))}
      </View>
    </Screen>
  );
}
