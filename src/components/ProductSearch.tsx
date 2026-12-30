import Icon from '@expo/vector-icons/MaterialCommunityIcons';
import { type ComponentRef, useRef, useState } from 'react';
import { Keyboard, Pressable, StyleSheet, TextInput, useWindowDimensions, View } from 'react-native';
import { radius, space, touch, typography } from '../theme/tokens';
import { useColors } from '../theme/useColors';
import { ThemedText } from './ThemedText';

type Props = { value: string; onChange: (text: string) => void; label?: string };

export function ProductSearch({ value, onChange, label = 'Search groceries or brands' }: Props) {
  const colors = useColors();
  const input = useRef<ComponentRef<typeof TextInput>>(null);
  const [focused, setFocused] = useState(false);
  const { width, fontScale } = useWindowDimensions();
  const separateLabel = (Math.min(width, 680) - 124) / fontScale < 220;

  return (
    <View style={{ gap: space.sm }}>
      {separateLabel && <ThemedText variant="detail">{label}</ThemedText>}
      <View style={[styles.field, {
        backgroundColor: colors.surface,
        borderColor: focused ? colors.primary : colors.border,
      }]}>
        <Icon accessible={false} name="magnify" size={23} color={colors.secondary} />
        <TextInput
          ref={input}
          accessibilityLabel={label}
          accessibilityRole="search"
          placeholder={separateLabel ? 'Search' : label}
          placeholderTextColor={colors.secondary}
          selectionColor={colors.primary}
          autoCapitalize="none"
          autoCorrect={false}
          returnKeyType="search"
          onSubmitEditing={Keyboard.dismiss}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          value={value}
          onChangeText={onChange}
          style={[styles.input, { color: colors.text }]}
        />
        {value.length > 0 && (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Clear search"
            onPress={() => {
              onChange('');
              input.current?.focus();
            }}
            style={styles.clear}
          >
            {({ pressed }) => (
              <Icon name="close-circle" size={21} color={pressed ? colors.primary : colors.secondary} />
            )}
          </Pressable>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  field: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: space.md,
    borderRadius: radius.control,
    borderWidth: 1,
  },
  input: { ...typography.body, flex: 1, minHeight: touch.minimum, padding: space.sm },
  clear: { minWidth: touch.minimum, minHeight: touch.minimum, alignItems: 'center', justifyContent: 'center' },
});
