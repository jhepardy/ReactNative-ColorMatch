import { Pressable, StyleSheet, Text, View } from 'react-native';

import { MATCH_TYPE_OPTIONS } from '../../features/palette/data/paletteRecipes';
import type { MatchType } from '../../features/palette/model/types';
import { useAppTheme } from '../theme/useAppTheme';

interface MatchTypeSelectorProps {
  selected: MatchType;
  onSelect: (matchType: MatchType) => void;
}

export function MatchTypeSelector({
  selected,
  onSelect,
}: MatchTypeSelectorProps) {
  const theme = useAppTheme();

  return (
    <View style={styles.container}>
      {MATCH_TYPE_OPTIONS.map((option) => {
        const active = option.key === selected;

        return (
          <Pressable
            accessibilityHint={option.description}
            accessibilityLabel={`${option.label} vibe`}
            accessibilityRole="radio"
            accessibilityState={{ checked: active }}
            key={option.key}
            onPress={() => onSelect(option.key)}
            style={({ pressed }) => [
              styles.option,
              {
                backgroundColor: active ? theme.primarySoft : theme.surface,
                borderColor: active ? theme.primary : theme.border,
              },
              pressed && styles.pressed,
            ]}
          >
            <Text
              style={[
                styles.label,
                { color: active ? theme.primary : theme.text },
              ]}
            >
              {option.label}
            </Text>
            <Text style={[styles.description, { color: theme.textMuted }]}>
              {option.description}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 10,
  },
  description: {
    fontSize: 12,
    lineHeight: 17,
    marginTop: 4,
  },
  label: {
    fontSize: 15,
    fontWeight: '700',
  },
  option: {
    borderRadius: 18,
    borderWidth: 1,
    minHeight: 72,
    paddingHorizontal: 14,
    paddingVertical: 14,
  },
  pressed: {
    opacity: 0.9,
  },
});
