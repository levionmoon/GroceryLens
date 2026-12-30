import type { PropsWithChildren, ReactNode } from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { space } from '../theme/tokens';
import { useColors } from '../theme/useColors';

export function Screen({ children, footer, detail }: PropsWithChildren<{ detail?: boolean; footer?: ReactNode }>) {
  const colors = useColors();
  return (
    <SafeAreaView edges={detail ? ['bottom', 'left', 'right'] : ['top', 'left', 'right']} style={{ flex: 1, backgroundColor: colors.background }}>
      <ScrollView
        contentContainerStyle={styles.content}
        automaticallyAdjustKeyboardInsets
        keyboardDismissMode="on-drag"
        keyboardShouldPersistTaps="handled"
      >
        {children}
      </ScrollView>
      {footer}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  content: {
    flexGrow: 1,
    width: '100%',
    maxWidth: 680,
    alignSelf: 'center',
    paddingHorizontal: space.lg,
    paddingVertical: space.md,
  },
});
