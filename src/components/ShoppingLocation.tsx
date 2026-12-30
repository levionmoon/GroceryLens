import Icon from '@expo/vector-icons/MaterialCommunityIcons';
import { useState } from 'react';
import { Keyboard, Pressable, StyleSheet, View } from 'react-native';
import { cities } from '../data/cities';
import { normalize } from '../data/catalogue';
import { useShopping } from '../state/Shopping';
import { ProductSearch } from './ProductSearch';
import { radius, space, touch } from '../theme/tokens';
import { useColors } from '../theme/useColors';
import { ThemedText } from './ThemedText';

export function ShoppingLocation() {
  const colors = useColors();
  const { data: { city }, dispatch } = useShopping();
  const [query, setQuery] = useState('');
  const term = normalize(query);
  const [expanded, setExpanded] = useState(false);

  const matches = expanded ? cities.filter(name => normalize(name).includes(term)) : [];

  return (
    <View>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={city ? `Sample shopping city, ${city}` : 'Select shopping location'}
        accessibilityState={{ expanded }}
        accessibilityHint="Choose a sample city. Prices stay the same."
        onPress={() => {
          Keyboard.dismiss();
          setQuery('');
          setExpanded(value => !value);
        }}
        style={rowStyle}
      >
        <Icon name="map-marker-outline" color={colors.primary} size={20} accessible={false} />
        <ThemedText variant="detail" tone="primary" style={styles.label}>
          {city ? city + ' · Sample city' : 'Select shopping location'}
        </ThemedText>
        <Icon name={expanded ? 'chevron-up' : 'chevron-down'} color={colors.primary} size={18} accessible={false} />
      </Pressable>
      {expanded && (
        <View style={[styles.menu, { backgroundColor: colors.tint }]}>
          <ThemedText variant="detail" tone="secondary">
            Sample cities only. Prices are the same in every city.
          </ThemedText>
          <ProductSearch label="Search sample cities" value={query} onChange={setQuery} />
          {!matches.length && <ThemedText>No matching sample cities.</ThemedText>}
          {matches.map(option => (
            <Pressable
              key={option}
              accessibilityRole="button"
              accessibilityState={{ selected: city === option }}
              style={rowStyle}
              onPress={() => {
                Keyboard.dismiss();
                dispatch({ type: 'city', city: option });
                setExpanded(false);
              }}
            >
              <ThemedText style={styles.label}>{option}</ThemedText>
              {city === option && <Icon name="check" size={20} color={colors.primary} accessible={false} />}
            </Pressable>
          ))}
        </View>
      )}
    </View>
  );
}

function rowStyle({ pressed }: { pressed: boolean }) {
  return [styles.row, { opacity: pressed ? 0.65 : 1 }];
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: space.xs, minHeight: touch.minimum },
  label: { flexShrink: 1 },
  menu: { padding: space.md, gap: space.sm, borderRadius: radius.control },
});
