import Icon from '@expo/vector-icons/MaterialCommunityIcons';
import type { ComponentProps } from 'react';
import { Pressable } from 'react-native';
import { radius, space, touch } from '../theme/tokens';
import { useColors } from '../theme/useColors';
import { ThemedText } from './ThemedText';

type Props = {
  label: string;
  onPress: () => void;
  icon?: ComponentProps<typeof Icon>['name'];
  iconOnly?: boolean;
  expanded?: boolean;
  disabled?: boolean;
};

export function Action({ label, onPress, icon, iconOnly, expanded, disabled }: Props) {
  const colors = useColors();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      disabled={disabled}
      accessibilityState={{ disabled, expanded }}
      onPress={onPress}
      style={({ pressed }) => ({
        minWidth: touch.minimum, minHeight: touch.minimum, paddingHorizontal: space.sm,
        flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: space.xs,
        borderRadius: radius.control, backgroundColor: pressed ? colors.tint : 'transparent',
      })}
    >
      {icon && <Icon name={icon} size={22} color={disabled ? colors.secondary : colors.primary} />}
      {!iconOnly && <ThemedText style={{ flexShrink: 1 }} tone={disabled ? 'secondary' : 'primary'} variant="button">{label}</ThemedText>}
    </Pressable>
  );
}
