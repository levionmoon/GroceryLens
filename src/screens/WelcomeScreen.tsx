import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { PrimaryButton } from '../components/PrimaryButton';
import { Screen } from '../components/Screen';
import { ThemedText } from '../components/ThemedText';
import { radius, space } from '../theme/tokens';
import { useColors } from '../theme/useColors';

export function WelcomeScreen() {
  const colors = useColors();
  const [showTip, setShowTip] = useState(false);

  return (
    <Screen>
      <View style={styles.content}>
        <View
          aria-hidden
          style={[styles.mark, { backgroundColor: colors.primary }]}
        >
          {[3, 1, 2, 4, 1, 3, 2, 1, 4].map((width, index) => (
            <View key={index} style={{ width, height: 36, backgroundColor: colors.onPrimary }} />
          ))}
        </View>
        <ThemedText accessibilityRole="header" variant="title" style={styles.center}>
          GroceryLens
        </ThemedText>
        <ThemedText
          accessibilityLiveRegion="polite"
          tone={showTip ? 'savings' : 'secondary'}
          style={styles.center}
        >
          {showTip
            ? 'Check the price per 100 g. The larger pack isn’t always the better deal.'
            : 'Welcome! Compare grocery prices at stores near you across Canada.'}
        </ThemedText>
        <View style={styles.action}>
          <PrimaryButton
            label={showTip ? 'Back to welcome' : 'Show a shopping tip'}
            onPress={() => setShowTip(current => !current)}
          />
        </View>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: {
    width: '100%',
    maxWidth: 420,
    alignSelf: 'center',
    justifyContent: 'center',
    gap: space.md,
  },
  mark: {
    width: 88,
    height: 88,
    borderRadius: radius.tile,
    alignSelf: 'center',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 3,
    marginBottom: space.sm,
  },
  center: { textAlign: 'center' },
  action: { marginTop: space.md },
});
