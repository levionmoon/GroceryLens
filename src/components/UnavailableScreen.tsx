import Icon from '@expo/vector-icons/MaterialCommunityIcons';
import type { ComponentProps } from 'react';
import { View } from 'react-native';
import { space } from '../theme/tokens';
import { useColors } from '../theme/useColors';
import { Screen } from './Screen';
import { ThemedText } from './ThemedText';

type Props = { title: string; icon: ComponentProps<typeof Icon>['name']; message: string };

export function UnavailableScreen({ title, icon, message }: Props) {
  const colors = useColors();
  return (
    <Screen>
      <View style={{ flexGrow: 1, justifyContent: 'center', alignItems: 'center', gap: space.md }}>
        <Icon accessible={false} name={icon} size={42} color={colors.primary} />
        <ThemedText variant="heading" accessibilityRole="header">{title}</ThemedText>
        <ThemedText tone="secondary" style={{ textAlign: 'center' }}>{message}</ThemedText>
      </View>
    </Screen>
  );
}
