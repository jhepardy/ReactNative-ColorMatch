import type { CompositeScreenProps } from '@react-navigation/native';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { StyleSheet, Switch, Text, View } from 'react-native';

import type {
  MainTabParamList,
  RootStackParamList,
} from '../../../app/navigation/types';
import { ActionButton } from '../../../shared/components/ActionButton';
import { AppScreen } from '../../../shared/components/AppScreen';
import { useAppTheme } from '../../../shared/theme/useAppTheme';
import { useSettingsStore } from '../../../store/useSettingsStore';

type SettingsScreenProps = CompositeScreenProps<
  BottomTabScreenProps<MainTabParamList, 'Settings'>,
  NativeStackScreenProps<RootStackParamList>
>;

export function SettingsScreen({ navigation }: SettingsScreenProps) {
  const theme = useAppTheme();
  const themeMode = useSettingsStore((state) => state.themeMode);
  const toggleTheme = useSettingsStore((state) => state.toggleTheme);
  const darkModeEnabled = themeMode === 'dark';

  return (
    <AppScreen contentContainerStyle={styles.content} scrollable>
      <Text style={[styles.title, { color: theme.text }]}>Settings</Text>
      <Text style={[styles.subtitle, { color: theme.textMuted }]}>
        Adjust how Color Match looks and manage what stays on this device.
      </Text>

      <View
        style={[
          styles.card,
          {
            backgroundColor: theme.surface,
            borderColor: theme.border,
          },
        ]}
      >
        <View style={styles.row}>
          <View style={styles.textBlock}>
            <Text style={[styles.cardTitle, { color: theme.text }]}>
              Dark mode
            </Text>
            <Text style={[styles.cardText, { color: theme.textMuted }]}>
              Switch the app theme instantly for brighter or lower-light use.
            </Text>
          </View>
          <Switch
            onValueChange={toggleTheme}
            trackColor={{ false: theme.surfaceMuted, true: theme.primarySoft }}
            thumbColor={darkModeEnabled ? theme.primary : '#FFFFFF'}
            value={darkModeEnabled}
          />
        </View>
      </View>

      <View
        style={[
          styles.card,
          {
            backgroundColor: theme.surface,
            borderColor: theme.border,
          },
        ]}
      >
        <Text style={[styles.cardTitle, { color: theme.text }]}>
          Privacy Policy
        </Text>
        <Text style={[styles.cardText, { color: theme.textMuted }]}>
          Review how Color Match handles local storage, clipboard use, and
          offline data.
        </Text>
        <View style={styles.actionRow}>
          <ActionButton
            label="Privacy policy"
            onPress={() => navigation.navigate('PrivacyPolicy')}
            variant="secondary"
          />
        </View>
      </View>

      <View
        style={[
          styles.card,
          {
            backgroundColor: theme.surface,
            borderColor: theme.border,
          },
        ]}
      >
        <Text style={[styles.cardTitle, { color: theme.text }]}>
          Offline use
        </Text>
        <Text style={[styles.cardText, { color: theme.textMuted }]}>
          Your palettes, favorites, and theme preference stay available even
          without an internet connection.
        </Text>
      </View>
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 24,
    borderWidth: 1,
    padding: 20,
  },
  cardText: {
    fontSize: 15,
    lineHeight: 22,
    marginTop: 8,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '800',
  },
  content: {
    gap: 18,
  },
  actionRow: {
    flexDirection: 'row',
    marginTop: 16,
  },
  row: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 16,
    justifyContent: 'space-between',
  },
  subtitle: {
    fontSize: 15,
    lineHeight: 22,
  },
  textBlock: {
    flex: 1,
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    letterSpacing: -0.6,
  },
});
