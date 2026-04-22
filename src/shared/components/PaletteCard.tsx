import type { ReactNode } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import type {
  GeneratedPalette,
  SavedPalette,
} from '../../features/palette/model/types';
import { useAppTheme } from '../theme/useAppTheme';
import { ColorSwatch } from './ColorSwatch';

interface PaletteCardProps {
  actions?: ReactNode;
  palette: GeneratedPalette | SavedPalette;
}

function chunkSwatches<T>(items: T[], size: number) {
  const rows: T[][] = [];

  for (let index = 0; index < items.length; index += size) {
    rows.push(items.slice(index, index + size));
  }

  return rows;
}

export function PaletteCard({ actions, palette }: PaletteCardProps) {
  const theme = useAppTheme();
  const swatchRows = chunkSwatches(palette.colors, 2);

  return (
    <View
      style={[
        styles.card,
        {
          backgroundColor: theme.surface,
          borderColor: theme.border,
          shadowColor: theme.shadow,
        },
      ]}
    >
      <View style={styles.header}>
        <View style={styles.titleBlock}>
          <Text style={[styles.title, { color: theme.text }]}>
            {palette.paletteName}
          </Text>
          <Text style={[styles.subtitle, { color: theme.textMuted }]}>
            {palette.styleLabel} • Base {palette.baseColorName}
          </Text>
        </View>
        <View
          style={[
            styles.baseChip,
            {
              backgroundColor: theme.surfaceMuted,
              borderColor: theme.border,
            },
          ]}
        >
          <View
            style={[styles.baseDot, { backgroundColor: palette.baseColorHex }]}
          />
          <Text style={[styles.baseChipText, { color: theme.text }]}>
            {palette.matchType.toUpperCase()}
          </Text>
        </View>
      </View>

      <View style={styles.swatches}>
        {swatchRows.map((row, index) => (
          <View key={`row-${index}`} style={styles.swatchRow}>
            {row.map((swatch) => (
              <ColorSwatch key={swatch.id} swatch={swatch} />
            ))}
            {row.length === 1 ? <View style={styles.swatchSpacer} /> : null}
          </View>
        ))}
      </View>

      {actions ? <View style={styles.actions}>{actions}</View> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  actions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginTop: 16,
  },
  baseChip: {
    alignItems: 'center',
    borderRadius: 999,
    borderWidth: 1,
    flexDirection: 'row',
    gap: 8,
    paddingHorizontal: 10,
    paddingVertical: 8,
  },
  baseChipText: {
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 0.4,
  },
  baseDot: {
    borderRadius: 8,
    height: 16,
    width: 16,
  },
  card: {
    borderRadius: 24,
    borderWidth: 1,
    elevation: 4,
    padding: 18,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.08,
    shadowRadius: 22,
  },
  header: {
    alignItems: 'flex-start',
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    justifyContent: 'space-between',
  },
  subtitle: {
    fontSize: 13,
    lineHeight: 18,
    marginTop: 4,
  },
  swatches: {
    marginTop: 18,
    rowGap: 10,
  },
  swatchRow: {
    columnGap: 10,
    flexDirection: 'row',
  },
  swatchSpacer: {
    flex: 1,
  },
  title: {
    fontSize: 19,
    fontWeight: '800',
    lineHeight: 25,
  },
  titleBlock: {
    flex: 1,
    minWidth: 180,
  },
});
