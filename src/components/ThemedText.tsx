import { Text, type TextProps } from 'react-native';
import { palettes, typography } from '../theme/tokens';
import { useColors } from '../theme/useColors';

type Props = TextProps & {
  variant?: keyof typeof typography;
  tone?: keyof typeof palettes.light;
};

export function ThemedText({ variant = 'body', tone = 'text', style, ...props }: Props) {
  const colors = useColors();
  return (
    <Text
      {...props}
      allowFontScaling
      style={[typography[variant], { color: colors[tone] }, style]}
    />
  );
}
