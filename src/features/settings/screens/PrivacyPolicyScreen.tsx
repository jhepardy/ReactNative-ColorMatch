import { StyleSheet, Text, View } from 'react-native';

import { AppScreen } from '../../../shared/components/AppScreen';
import { useAppTheme } from '../../../shared/theme/useAppTheme';

const sections = [
  {
    title: 'Summary',
    body: 'Color Match works offline. The app does not require an account, does not use a backend, and does not sell or share personal data for advertising.',
  },
  {
    title: 'What the app stores',
    body: 'The app stores your saved palettes, compare selections tied to those saved palettes, and your theme preference on your device using local storage.',
  },
  {
    title: 'What the app does not collect',
    body: 'Color Match does not require sign-in, does not upload palette history to a server, does not use analytics, and does not use advertising SDKs or tracking frameworks.',
  },
  {
    title: 'Clipboard use',
    body: 'When you tap copy on a hex value, that color code is copied to your device clipboard only for your requested action.',
  },
  {
    title: 'Data retention',
    body: 'Locally stored favorites and preferences remain on the device until you remove the app or clear app storage from the operating system.',
  },
  {
    title: 'Contact',
    body: 'Before store submission, replace the release policy contact details with your publisher email address and public privacy-policy URL.',
  },
];

export function PrivacyPolicyScreen() {
  const theme = useAppTheme();

  return (
    <View style={styles.wrapper}>
      <AppScreen contentContainerStyle={styles.content} scrollable>
        <Text style={[styles.title, { color: theme.text }]}>
          Privacy policy
        </Text>
        <Text style={[styles.subtitle, { color: theme.textMuted }]}>
          This release build keeps palette generation and saved data on-device.
        </Text>

        {sections.map((section) => (
          <View
            key={section.title}
            style={[
              styles.card,
              {
                backgroundColor: theme.surface,
                borderColor: theme.border,
              },
            ]}
          >
            <Text style={[styles.cardTitle, { color: theme.text }]}>
              {section.title}
            </Text>
            <Text style={[styles.cardBody, { color: theme.textMuted }]}>
              {section.body}
            </Text>
          </View>
        ))}
      </AppScreen>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 22,
    borderWidth: 1,
    padding: 18,
  },
  cardBody: {
    fontSize: 15,
    lineHeight: 22,
    marginTop: 8,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '800',
  },
  content: {
    gap: 16,
  },
  subtitle: {
    fontSize: 15,
    lineHeight: 22,
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    letterSpacing: -0.6,
  },
  wrapper: {
    flex: 1,
  },
});
