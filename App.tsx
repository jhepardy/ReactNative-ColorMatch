import { NavigationContainer } from '@react-navigation/native';
import { StatusBar } from 'expo-status-bar';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { AppNavigator } from './src/app/navigation/AppNavigator';
import { AppErrorBoundary } from './src/shared/components/AppErrorBoundary';
import { useFavoritesStore } from './src/store/useFavoritesStore';
import { useSettingsStore } from './src/store/useSettingsStore';
import { buildNavigationTheme } from './src/shared/theme/navigationTheme';
import { useAppTheme } from './src/shared/theme/useAppTheme';

function BootstrapScreen() {
  const theme = useAppTheme();

  return (
    <View
      style={[styles.bootstrapContainer, { backgroundColor: theme.background }]}
    >
      <ActivityIndicator color={theme.primary} />
      <Text style={[styles.bootstrapText, { color: theme.textMuted }]}>
        Loading your saved palettes...
      </Text>
    </View>
  );
}

function RootApp() {
  const themeMode = useSettingsStore((state) => state.themeMode);
  const settingsHydrated = useSettingsStore((state) => state.hasHydrated);
  const favoritesHydrated = useFavoritesStore((state) => state.hasHydrated);
  const navigationTheme = buildNavigationTheme(themeMode);

  if (!settingsHydrated || !favoritesHydrated) {
    return <BootstrapScreen />;
  }

  return (
    <AppErrorBoundary
      onError={(error, info) => {
        console.error('App render error', error, info);
      }}
      themeMode={themeMode}
    >
      <NavigationContainer theme={navigationTheme}>
        <StatusBar style={themeMode === 'dark' ? 'light' : 'dark'} />
        <AppNavigator />
      </NavigationContainer>
    </AppErrorBoundary>
  );
}

export default function App() {
  const themeMode = useSettingsStore((state) => state.themeMode);

  return (
    <SafeAreaProvider>
      <AppErrorBoundary
        onError={(error, info) => {
          console.error('Root app error', error, info);
        }}
        themeMode={themeMode}
      >
        <RootApp />
      </AppErrorBoundary>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  bootstrapContainer: {
    alignItems: 'center',
    flex: 1,
    gap: 12,
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  bootstrapText: {
    fontSize: 15,
    fontWeight: '500',
  },
});
