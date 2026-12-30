import Icon from '@expo/vector-icons/MaterialCommunityIcons';
import { Image } from 'expo-image';
import { useState } from 'react';
import { ActivityIndicator, StyleSheet, View, useWindowDimensions } from 'react-native';
import type { Product } from '../data/catalogue';
import { radius } from '../theme/tokens';
import { useColors } from '../theme/useColors';

// Original GroceryLens illustrations. Never substitute one for an exact package photograph.
const illustrations: Record<string, number> = {
  Strawberries: require('../../assets/products/strawberries.svg'),
  Milk: require('../../assets/products/milk.svg'),
  'Whole milk': require('../../assets/products/milk.svg'),
  'Large eggs': require('../../assets/products/eggs.svg'),
  'Toilet paper': require('../../assets/products/paper.svg'),
  Bread: require('../../assets/products/bread.svg'),
  Carrots: require('../../assets/products/carrots.svg'),
  Bananas: require('../../assets/products/bananas.svg'),
};
const icons = {
  Produce: 'basket-outline', Dairy: 'bottle-soda-classic-outline', Household: 'paper-roll-outline',
  Eggs: 'egg-outline', Bakery: 'bread-slice-outline', Pantry: 'food-outline',
} as const;

export function ProductImage({ item, large }: { item: Product; large?: boolean }) {
  const colors = useColors();
  const { width } = useWindowDimensions();
  const side = large ? Math.min(148, width * 0.38) : 54;
  const [failed, setFailed] = useState(false);
  const [loading, setLoading] = useState(true);
  const photo = item.photo;
  const source = photo ? { uri: photo.uri } : illustrations[item.name];
  const label = !failed && photo ? photo.description : item.name + ' illustration';
  return (
    <View accessible accessibilityRole="image" accessibilityLabel={label}
      style={{ width: side, height: side, borderRadius: large ? radius.tile : radius.control,
        backgroundColor: colors.tint, justifyContent: 'center', alignItems: 'center' }}>
      {source && !failed ? (
        <>
          {loading && <ActivityIndicator color={colors.primary} />}
          <Image style={StyleSheet.absoluteFill} source={source} contentFit="contain"
            cachePolicy="memory-disk" recyclingKey={item.id}
            onLoad={() => setLoading(false)} onError={() => setFailed(true)} />
        </>
      ) : (
        <Icon name={icons[item.category]} size={side * 0.5} color={colors.primary} />
      )}
    </View>
  );
}
