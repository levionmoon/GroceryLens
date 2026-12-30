import Icon from '@expo/vector-icons/MaterialCommunityIcons';
import { useState } from 'react';
import { router } from 'expo-router';
import { Keyboard, Pressable } from 'react-native';
import { useArea } from '../location/AreaProvider';
import { messages } from '../location/preferences';
import { space, touch } from '../theme/tokens';
import { useColors } from '../theme/useColors';
import { Action } from './Action';
import { StoreList } from './StoreList';
import { ThemedText } from './ThemedText';

export function ShoppingLocation() {
  const colors = useColors();
  const { selected, automatic, radius, refreshing, failure, matches, supported } = useArea();
  const label = selected ? selected.label + ' · ' + radius + ' km'
    : automatic ? 'Automatic location' : 'Select shopping location';
  const [expanded, setExpanded] = useState(false);
  const count = matches.length;
  const summary = !supported ? 'Outside Nanaimo coverage' : count + (count === 1 ? ' store' : ' stores') + ' nearby';
  return (
    <>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={label}
        accessibilityHint="Change shopping area and radius"
        onPress={() => {
          Keyboard.dismiss();
          setExpanded(false);
          router.navigate('/location');
        }}
        style={({ pressed }) => ({
          flexDirection: 'row', alignItems: 'center', gap: space.xs,
          minHeight: touch.minimum, opacity: pressed ? 0.65 : 1,
        })}
      >
        <Icon name={automatic ? 'crosshairs-gps' : 'map-marker-outline'} color={colors.primary} size={20} accessible={false} />
        <ThemedText variant="detail" tone="primary" style={{ flexShrink: 1 }}>
          {refreshing ? 'Updating location…' : label}
        </ThemedText>
        <Icon name="chevron-right" color={colors.primary} size={18} accessible={false} />
      </Pressable>
      {selected && !refreshing && (
        count ? (
          <>
            <Action label={summary + (expanded ? ' · Hide list' : ' · View list')}
              icon="storefront-outline" expanded={expanded} onPress={() => {
                Keyboard.dismiss();
                setExpanded(open => !open);
              }} />
            {expanded && <StoreList matches={matches} />}
          </>
        ) : (
          <Action label={summary + ' · Change area'} icon="map-search-outline"
            onPress={() => router.navigate('/location')} />
        )
      )}
      {failure && <ThemedText variant="detail" tone="secondary">{messages[failure]}</ThemedText>}
    </>
  );
}
