import { ActivityIndicator, Pressable, StyleSheet } from 'react-native';
import { radius, space, touch } from '../theme/tokens';
import { useColors } from '../theme/useColors';
import { ThemedText } from './ThemedText';

type Props = {
  label: string;
  onPress: () => void;
  disabled?: boolean;
  loading?: boolean;
};

export function PrimaryButton({ label, onPress, disabled = false, loading = false }: Props) {
  const colors = useColors();
  const blocked = disabled || loading;
  const background = disabled && !loading ? colors.secondary : colors.primary;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ disabled: blocked, busy: loading }}
      disabled={blocked}
      onPress={blocked ? undefined : onPress}
      style={({ pressed }) => [
        styles.button,
        { backgroundColor: pressed && !blocked ? colors.pressed : background },
      ]}
    >
      {loading && <ActivityIndicator color={colors.onPrimary} />}
      <ThemedText variant="button" tone="onPrimary" style={styles.label}>
        {loading ? 'Loading…' : label}
      </ThemedText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    minWidth: touch.minimum,
    minHeight: touch.primary,
    borderRadius: radius.control,
    padding: space.md,
    flexDirection: 'row',
    gap: space.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: { flexShrink: 1, textAlign: 'center' },
});
