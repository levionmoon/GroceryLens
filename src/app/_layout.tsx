import { AreaProvider } from '../location/AreaProvider';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { ShoppingProvider } from '../state/Shopping';
import { useColors } from '../theme/useColors';

export default function RootLayout() {
  const colors = useColors();
  return (
    <ShoppingProvider>
      <AreaProvider>
        <StatusBar style="auto" />
        <Stack screenOptions={{
          headerStyle: { backgroundColor: colors.background },
          headerTintColor: colors.primary,
          contentStyle: { backgroundColor: colors.background },
        }}>
          <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
          <Stack.Screen name="location" options={{ title: 'Shopping area', headerBackTitle: 'Cancel' }} />
          <Stack.Screen name="product" options={{ title: 'Product details', headerBackTitle: 'Back' }} />
        </Stack>
      </AreaProvider>
    </ShoppingProvider>
  );
}
