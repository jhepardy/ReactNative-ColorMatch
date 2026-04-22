import { Pressable, StyleSheet, Text, View } from 'react-native';

import type { PaletteSwatch } from '../../features/palette/model/types';
import { useAppTheme } from '../theme/useAppTheme';

type ColorSwatchVariant = 'compact' | 'detail';

interface ColorSwatchAction {
  label: string;
  onPress: () => void;
}

interface ColorSwatchProps {
  actionLabel?: string;
  actions?: ColorSwatchAction[];
  onPress?: () => void;
  swatch: PaletteSwatch;
  variant?: ColorSwatchVariant;
}

export function ColorSwatch({
  actionLabel,
  actions,
  onPress,
  swatch,
  variant = 'compact',
}: ColorSwatchProps) {
  const theme = useAppTheme();
  const detail = variant === 'detail';
  const resolvedActions =
    actions ??
    (actionLabel && onPress ? [{ label: actionLabel, onPress }] : []);

  return (
    <Pressable
      accessibilityLabel={`${swatch.label}, ${swatch.hex}`}
      accessibilityRole={onPress ? 'button' : 'image'}
      disabled={!onPress}
      onPress={onPress}
      style={({ pressed }) => [
        detail ? styles.detailCard : styles.compactCard,
        {
          backgroundColor: theme.surface,
          borderColor: theme.border,
        },
        onPress && pressed && styles.pressed,
      ]}
    >
      <View
        style={[
          detail ? styles.detailPreview : styles.compactPreview,
          { backgroundColor: swatch.hex },
        ]}
      />
      <View style={styles.content}>
        <Text style={[styles.label, { color: theme.text }]}>
          {swatch.label}
        </Text>
        <Text style={[styles.hex, { color: theme.textMuted }]}>
          {swatch.hex}
        </Text>
      </View>
      {detail && resolvedActions.length > 0 ? (
        <View style={styles.badges}>
          {resolvedActions.map((action) => (
            <Pressable
              accessibilityLabel={`${action.label} ${swatch.label}`}
              accessibilityRole="button"
              key={action.label}
              onPress={action.onPress}
              style={({ pressed }) => [
                styles.badge,
                {
                  backgroundColor: theme.surfaceMuted,
                  borderColor: theme.border,
                },
                pressed && styles.pressed,
              ]}
            >
              <Text style={[styles.badgeText, { color: theme.text }]}>
                {action.label}
              </Text>
            </Pressable>
          ))}
        </View>
      ) : null}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  badge: {
    borderRadius: 999,
    borderWidth: 1,
    justifyContent: 'center',
    minHeight: 36,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  badgeText: {
    fontSize: 12,
    fontWeight: '700',
  },
  badges: {
    gap: 8,
  },
  compactCard: {
    borderRadius: 16,
    borderWidth: 1,
    flex: 1,
    overflow: 'hidden',
  },
  compactPreview: {
    height: 58,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 12,
    paddingVertical: 12,
  },
  detailCard: {
    alignItems: 'center',
    borderRadius: 18,
    borderWidth: 1,
    flexDirection: 'row',
    gap: 14,
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  detailPreview: {
    borderRadius: 16,
    height: 52,
    width: 52,
  },
  hex: {
    fontSize: 13,
    marginTop: 3,
  },
  label: {
    fontSize: 15,
    fontWeight: '700',
  },
  pressed: {
    opacity: 0.9,
  },
});
