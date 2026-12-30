import { View } from 'react-native';
import { DealRow } from '../../components/DealRow';
import { ProductActions } from '../../components/ProductActions';
import { Screen } from '../../components/Screen';
import { ThemedText } from '../../components/ThemedText';
import { byId } from '../../data/catalogue';
import { useShopping } from '../../state/Shopping';
import { space } from '../../theme/tokens';

export default function Saved() {
  const { data } = useShopping();
  return (
    <Screen>
      <ThemedText variant="brand" accessibilityRole="header">Saved</ThemedText>
      <ThemedText tone="secondary" style={{ marginTop: space.md }}>
        {data.saved.length ? 'Lowest sample prices · CAD' : 'Open a product on Home and tap Save product to keep it here.'}
      </ThemedText>
      {data.saved.map(id => {
        const item = byId.get(id);
        return item && (
          <View key={id}>
            <DealRow item={item} offer={item.offers[0]} />
            <ProductActions id={id} compact />
          </View>
        );
      })}
    </Screen>
  );
}
