import Icon from '@expo/vector-icons/MaterialCommunityIcons';
import { Tabs } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { Keyboard, Text, useWindowDimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useColors } from '../theme/useColors';

const tabs = [
  { name: 'index', title: 'Home', icon: 'home-outline' },
  { name: 'flyers', title: 'Flyers', icon: 'newspaper-variant-outline' },
  { name: 'shopping-list', title: 'Shopping List', icon: 'cart-outline' },
  { name: 'saved', title: 'Saved', icon: 'bookmark-outline' },
] as const;

export default function TabLayout() {
  const colors = useColors();
  const { bottom } = useSafeAreaInsets();
  const { width, fontScale } = useWindowDimensions();
  const compact = width / fontScale < 380;

  return (
    <>
      <StatusBar style="auto" />
      <Tabs
        screenListeners={{ tabPress: () => Keyboard.dismiss() }}
        screenOptions={{
          headerShown: false,
          sceneStyle: { backgroundColor: colors.background },
          tabBarLabelPosition: 'below-icon',
          tabBarActiveTintColor: colors.primary,
          tabBarInactiveTintColor: colors.secondary,
          tabBarStyle: {
            backgroundColor: colors.surface,
            borderTopColor: colors.divider,
            height: (compact ? 78 : 64) + bottom,
            paddingTop: 6,
            paddingBottom: bottom + 6,
            elevation: 0,
          },
        }}
      >
        {tabs.map(({ name, title, icon }) => (
          <Tabs.Screen
            key={name}
            name={name}
            options={{
              title,
              tabBarAccessibilityLabel: title,
              tabBarIcon: ({ focused }) => (
                <Icon name={icon} size={25} color={focused ? colors.primary : colors.secondary} />
              ),
              tabBarLabel: ({ color, focused }) => (
                <Text
                  maxFontSizeMultiplier={Math.min(1.3, width / 270)}
                  style={{ color, fontSize: 12, fontWeight: focused ? '700' : '500', textAlign: 'center' }}
                >
                  {compact && title === 'Shopping List' ? 'Shopping\nList' : title}
                </Text>
              ),
            }}
          />
        ))}
      </Tabs>
    </>
  );
}
