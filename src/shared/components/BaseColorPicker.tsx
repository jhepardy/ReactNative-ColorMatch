import { Pressable, StyleSheet, Text, View } from 'react-native';

import type { BaseColor } from '../../features/palette/model/types';
import { useAppTheme } from '../theme/useAppTheme';

interface BaseColorPickerProps {
  colors: BaseColor[];
  selectedId: string;
  onSelect: (id: string) => void;
}

export function BaseColorPicker({
  colors,
  selectedId,
  onSelect,
}: BaseColorPickerProps) {
  const theme = useAppTheme();
  const groupedColors = colors.reduce<Record<string, BaseColor[]>>(
    (acc, color) => {
      const key = color.category;
      acc[key] = acc[key] ?? [];
      acc[key].push(color);
      return acc;
    },
    {},
  );

  return (
    <View style={styles.groups}>
      {Object.entries(groupedColors).map(([category, grouped]) => (
        <View key={category} style={styles.group}>
          <Text style={[styles.groupTitle, { color: theme.text }]}>
            {category}
          </Text>
          <View style={styles.container}>
            {grouped.map((color) => {
              const selected = color.id === selectedId;

              return (
                <Pressable
                  accessibilityLabel={`${color.name} color option`}
                  accessibilityRole="radio"
                  accessibilityState={{ checked: selected }}
                  key={color.id}
                  onPress={() => onSelect(color.id)}
                  style={({ pressed }) => [
                    styles.item,
                    {
                      backgroundColor: selected
                        ? theme.surface
                        : theme.surfaceMuted,
                      borderColor: selected ? theme.primary : theme.border,
                    },
                    pressed && styles.pressed,
                  ]}
                >
                  <View
                    style={[
                      styles.swatch,
                      {
                        backgroundColor: color.hex,
                        borderColor: selected ? theme.primary : 'transparent',
                      },
                    ]}
                  />
                  <Text style={[styles.name, { color: theme.text }]}>
                    {color.name}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  group: {
    gap: 10,
  },
  groups: {
    gap: 18,
  },
  groupTitle: {
    fontSize: 14,
    fontWeight: '800',
  },
  item: {
    borderRadius: 18,
    borderWidth: 1,
    minHeight: 86,
    minWidth: '30%',
    paddingHorizontal: 10,
    paddingVertical: 10,
  },
  name: {
    fontSize: 13,
    fontWeight: '600',
    marginTop: 8,
  },
  pressed: {
    opacity: 0.88,
  },
  swatch: {
    borderRadius: 14,
    borderWidth: 2,
    height: 42,
    width: '100%',
  },
});
