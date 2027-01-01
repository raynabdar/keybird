import { Tabs } from 'expo-router';

import { useSettings } from '@/hooks/useSettings';
import { THEMES } from '@/theme/tokens';

export default function TabsLayout() {
  const { settings } = useSettings();
  const theme = THEMES[settings.theme];

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: theme.accent,
        tabBarInactiveTintColor: theme.muted,
        tabBarStyle: { backgroundColor: theme.surface, borderTopColor: theme.border },
      }}
    >
      <Tabs.Screen name="index" options={{ title: 'Home' }} />
      <Tabs.Screen name="type" options={{ title: 'Type' }} />
      <Tabs.Screen name="clipboard" options={{ title: 'Clipboard' }} />
      <Tabs.Screen name="settings" options={{ title: 'Settings' }} />
    </Tabs>
  );
}
