import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import * as Clipboard from 'expo-clipboard';
import { useState } from 'react';
import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';

import type { RootStackParamList } from '../../../app/navigation/types';
import { useFavoritesStore } from '../../../store/useFavoritesStore';
import { ActionButton } from '../../../shared/components/ActionButton';
import { AppScreen } from '../../../shared/components/AppScreen';
import { ColorSwatch } from '../../../shared/components/ColorSwatch';
import { FeedbackToast } from '../../../shared/components/FeedbackToast';
import { useFeedbackMessage } from '../../../shared/hooks/useFeedbackMessage';
import { useAppTheme } from '../../../shared/theme/useAppTheme';
import { getReadableTextColor } from '../../palette/model/colorUtils';
import type { PaletteSwatch } from '../../palette/model/types';

type PaletteDetailScreenProps = NativeStackScreenProps<
  RootStackParamList,
  'PaletteDetail'
>;

type CompareSlotKey = 'chosen' | 'top' | 'middle' | 'bottom';

type CompareSlotsState = Record<
  'top' | 'middle' | 'bottom',
  PaletteSwatch | null
>;

interface ComparisonPanelProps {
  compact?: boolean;
  helper: string;
  hex: string;
  label: string;
}

interface CompareSlotProps {
  helper: string;
  swatch: PaletteSwatch | null;
}

interface SwatchActionRowProps {
  onCopy: (hex: string) => void;
  onOpenActions: (swatch: PaletteSwatch) => void;
  swatch: PaletteSwatch;
}

function ComparisonPanel({
  compact = false,
  helper,
  hex,
  label,
}: ComparisonPanelProps) {
  const textColor = getReadableTextColor(hex);

  return (
    <View
      style={[
        compact ? styles.comparisonPanelCompact : styles.comparisonPanel,
        { backgroundColor: hex },
      ]}
    >
      <View
        style={[
          compact ? styles.comparisonOverlayCompact : styles.comparisonOverlay,
        ]}
      >
        <Text style={[styles.comparisonHelper, { color: textColor }]}>
          {helper}
        </Text>
        <Text
          numberOfLines={compact ? 1 : 2}
          style={[
            compact ? styles.comparisonLabelCompact : styles.comparisonLabel,
            { color: textColor },
          ]}
        >
          {label}
        </Text>
        <Text
          numberOfLines={1}
          style={[
            compact ? styles.comparisonHexCompact : styles.comparisonHex,
            { color: textColor },
          ]}
        >
          {hex}
        </Text>
      </View>
    </View>
  );
}

function CompareSlot({ helper, swatch }: CompareSlotProps) {
  const theme = useAppTheme();

  if (swatch) {
    return (
      <View style={styles.compareSlotWrap}>
        <ComparisonPanel
          compact
          helper={helper}
          hex={swatch.hex}
          label={swatch.label}
        />
      </View>
    );
  }

  return (
    <View
      style={[
        styles.emptyCompareSlot,
        {
          backgroundColor: theme.surfaceMuted,
          borderColor: theme.border,
        },
      ]}
    >
      <Text style={[styles.emptyCompareTitle, { color: theme.text }]}>
        {helper}
      </Text>
      <Text style={[styles.emptyCompareText, { color: theme.textMuted }]}>
        Select a color below, then add it here.
      </Text>
    </View>
  );
}

function SwatchActionRow({
  onCopy,
  onOpenActions,
  swatch,
}: SwatchActionRowProps) {
  return (
    <ColorSwatch
      actions={[
        {
          label: 'Copy',
          onPress: () => {
            void onCopy(swatch.hex);
          },
        },
        {
          label: 'Compare',
          onPress: () => {
            onOpenActions(swatch);
          },
        },
      ]}
      onPress={() => {
        onOpenActions(swatch);
      }}
      swatch={swatch}
      variant="detail"
    />
  );
}

export function PaletteDetailScreen({ route }: PaletteDetailScreenProps) {
  const { palette } = route.params;
  const theme = useAppTheme();
  const savePalette = useFavoritesStore((state) => state.savePalette);
  const isFavorite = useFavoritesStore((state) => state.isFavorite(palette.id));
  const { message, showMessage } = useFeedbackMessage();
  const [chosenSwatch, setChosenSwatch] = useState<PaletteSwatch>({
    id: palette.comparePairing?.chosen.id ?? `${palette.id}-chosen`,
    label: palette.comparePairing?.chosen.label ?? palette.baseColorName,
    hex: palette.comparePairing?.chosen.hex ?? palette.baseColorHex,
  });
  const [compareSlots, setCompareSlots] = useState<CompareSlotsState>({
    top: palette.comparePairing?.top ?? null,
    middle: palette.comparePairing?.middle ?? null,
    bottom: palette.comparePairing?.bottom ?? null,
  });
  const [activeSwatch, setActiveSwatch] = useState<PaletteSwatch | null>(null);

  async function handleCopy(hex: string) {
    await Clipboard.setStringAsync(hex);
    showMessage(`Copied ${hex}`);
  }

  function handleSave() {
    savePalette({
      ...palette,
      comparePairing: {
        chosen: chosenSwatch,
        top: compareSlots.top,
        middle: compareSlots.middle,
        bottom: compareSlots.bottom,
      },
    });
    showMessage(isFavorite ? 'Favorite refreshed' : 'Saved to favorites');
  }

  function placeSwatchInCompare(
    slotKey: CompareSlotKey,
    nextSwatch: PaletteSwatch,
  ) {
    if (slotKey === 'chosen') {
      setChosenSwatch(nextSwatch);
      showMessage(`${nextSwatch.label} set as chosen color`);
      return;
    }

    setCompareSlots((current) => ({
      ...current,
      [slotKey]: nextSwatch,
    }));
    showMessage(`${nextSwatch.label} added to ${slotKey}`);
  }

  function closeActions() {
    setActiveSwatch(null);
  }

  function applyActiveSwatch(slotKey: CompareSlotKey) {
    if (!activeSwatch) {
      return;
    }

    placeSwatchInCompare(slotKey, activeSwatch);
    closeActions();
  }

  return (
    <View style={styles.wrapper}>
      <AppScreen contentContainerStyle={styles.content} scrollable>
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.text }]}>
            Compare pairing
          </Text>
          <Text style={[styles.sectionHint, { color: theme.textMuted }]}>
            Use the color rows below to build and preview your current pairing.
          </Text>
          <View style={styles.saveRow}>
            <ActionButton
              label={isFavorite ? 'Saved to favorites' : 'Save to favorites'}
              onPress={handleSave}
            />
          </View>
          <View
            style={[
              styles.comparisonCard,
              {
                backgroundColor: theme.surface,
                borderColor: theme.border,
              },
            ]}
          >
            <View style={styles.comparisonRow}>
              <View style={styles.chosenSlotWrap}>
                <ComparisonPanel
                  helper="Chosen color"
                  hex={chosenSwatch.hex}
                  label={chosenSwatch.label}
                />
              </View>

              <View style={styles.compareColumn}>
                <CompareSlot helper="Top" swatch={compareSlots.top} />
                <CompareSlot helper="Middle" swatch={compareSlots.middle} />
                <CompareSlot helper="Bottom" swatch={compareSlots.bottom} />
              </View>
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.text }]}>
            Chosen color
          </Text>
          <Text style={[styles.sectionHint, { color: theme.textMuted }]}>
            This is the current lead color in your comparison.
          </Text>
          <View style={styles.swatchActionBlock}>
            <SwatchActionRow
              onCopy={handleCopy}
              onOpenActions={setActiveSwatch}
              swatch={chosenSwatch}
            />
          </View>
        </View>

        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.text }]}>
            Matching colors
          </Text>
          <Text style={[styles.sectionHint, { color: theme.textMuted }]}>
            Tap a swatch to open quick compare actions.
          </Text>
          <View style={styles.swatchList}>
            {palette.colors.map((swatch) => (
              <SwatchActionRow
                key={swatch.id}
                onCopy={handleCopy}
                onOpenActions={setActiveSwatch}
                swatch={swatch}
              />
            ))}
          </View>
        </View>

        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.text }]}>
            Essentials
          </Text>
          <Text style={[styles.sectionHint, { color: theme.textMuted }]}>
            Black, white, gold, and silver stay available as utility anchors.
          </Text>
          <View style={styles.swatchList}>
            {palette.essentials.map((swatch) => (
              <SwatchActionRow
                key={swatch.id}
                onCopy={handleCopy}
                onOpenActions={setActiveSwatch}
                swatch={swatch}
              />
            ))}
          </View>
        </View>
      </AppScreen>

      <Modal
        animationType="slide"
        onRequestClose={closeActions}
        transparent
        visible={Boolean(activeSwatch)}
      >
        <Pressable onPress={closeActions} style={styles.sheetBackdrop}>
          <Pressable
            onPress={() => {}}
            style={[
              styles.sheet,
              {
                backgroundColor: theme.surface,
                borderColor: theme.border,
              },
            ]}
          >
            {activeSwatch ? (
              <>
                <Text style={[styles.sheetTitle, { color: theme.text }]}>
                  {activeSwatch.label}
                </Text>
                <Text style={[styles.sheetHex, { color: theme.textMuted }]}>
                  {activeSwatch.hex}
                </Text>

                <View style={styles.sheetActions}>
                  <Pressable
                    onPress={() => applyActiveSwatch('chosen')}
                    style={({ pressed }) => [
                      styles.sheetButton,
                      {
                        backgroundColor: theme.surfaceMuted,
                        borderColor: theme.border,
                      },
                      pressed && styles.menuPressed,
                    ]}
                  >
                    <Text
                      style={[styles.sheetButtonText, { color: theme.text }]}
                    >
                      Set as chosen
                    </Text>
                  </Pressable>
                  <Pressable
                    onPress={() => applyActiveSwatch('top')}
                    style={({ pressed }) => [
                      styles.sheetButton,
                      {
                        backgroundColor: theme.surfaceMuted,
                        borderColor: theme.border,
                      },
                      pressed && styles.menuPressed,
                    ]}
                  >
                    <Text
                      style={[styles.sheetButtonText, { color: theme.text }]}
                    >
                      Add to top
                    </Text>
                  </Pressable>
                  <Pressable
                    onPress={() => applyActiveSwatch('middle')}
                    style={({ pressed }) => [
                      styles.sheetButton,
                      {
                        backgroundColor: theme.surfaceMuted,
                        borderColor: theme.border,
                      },
                      pressed && styles.menuPressed,
                    ]}
                  >
                    <Text
                      style={[styles.sheetButtonText, { color: theme.text }]}
                    >
                      Add to middle
                    </Text>
                  </Pressable>
                  <Pressable
                    onPress={() => applyActiveSwatch('bottom')}
                    style={({ pressed }) => [
                      styles.sheetButton,
                      {
                        backgroundColor: theme.surfaceMuted,
                        borderColor: theme.border,
                      },
                      pressed && styles.menuPressed,
                    ]}
                  >
                    <Text
                      style={[styles.sheetButtonText, { color: theme.text }]}
                    >
                      Add to bottom
                    </Text>
                  </Pressable>
                  <Pressable
                    onPress={() => {
                      if (activeSwatch) {
                        void handleCopy(activeSwatch.hex);
                      }
                      closeActions();
                    }}
                    style={({ pressed }) => [
                      styles.sheetButton,
                      {
                        backgroundColor: theme.primarySoft,
                        borderColor: theme.border,
                      },
                      pressed && styles.menuPressed,
                    ]}
                  >
                    <Text
                      style={[styles.sheetButtonText, { color: theme.primary }]}
                    >
                      Copy hex
                    </Text>
                  </Pressable>
                </View>
              </>
            ) : null}
          </Pressable>
        </Pressable>
      </Modal>

      <FeedbackToast message={message} />
    </View>
  );
}

const styles = StyleSheet.create({
  chosenSlotWrap: {
    flex: 1,
  },
  compareColumn: {
    flex: 1,
    gap: 10,
  },
  compareSlotWrap: {
    height: 96,
  },
  comparisonCard: {
    borderRadius: 24,
    borderWidth: 1,
    padding: 16,
  },
  comparisonHelper: {
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 0.35,
    textTransform: 'uppercase',
  },
  comparisonHex: {
    fontSize: 12,
    fontWeight: '700',
    marginTop: 2,
  },
  comparisonHexCompact: {
    fontSize: 10,
    fontWeight: '700',
    marginTop: 1,
  },
  comparisonLabel: {
    fontSize: 16,
    fontWeight: '800',
    lineHeight: 18,
    marginTop: 3,
  },
  comparisonLabelCompact: {
    fontSize: 12,
    fontWeight: '800',
    lineHeight: 14,
    marginTop: 2,
  },
  comparisonOverlay: {
    margin: 10,
    marginTop: 'auto',
    padding: 0,
  },
  comparisonOverlayCompact: {
    margin: 8,
    marginTop: 'auto',
    padding: 0,
  },
  comparisonPanel: {
    borderRadius: 22,
    flex: 1,
    height: 260,
    overflow: 'hidden',
  },
  comparisonPanelCompact: {
    borderRadius: 18,
    flex: 1,
    height: 96,
    overflow: 'hidden',
  },
  comparisonRow: {
    flexDirection: 'row',
    gap: 12,
  },
  content: {
    gap: 18,
  },
  emptyCompareSlot: {
    alignItems: 'center',
    borderRadius: 18,
    borderStyle: 'dashed',
    borderWidth: 1,
    height: 96,
    justifyContent: 'center',
    padding: 14,
  },
  emptyCompareText: {
    fontSize: 12,
    lineHeight: 16,
    marginTop: 5,
    textAlign: 'center',
  },
  emptyCompareTitle: {
    fontSize: 15,
    fontWeight: '800',
    textAlign: 'center',
  },
  menuPressed: {
    opacity: 0.84,
  },
  saveRow: {
    flexDirection: 'row',
  },
  section: {
    gap: 12,
  },
  sectionHint: {
    fontSize: 14,
    lineHeight: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '800',
    letterSpacing: -0.3,
  },
  sheet: {
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    borderWidth: 1,
    borderBottomWidth: 0,
    padding: 18,
    paddingBottom: 28,
  },
  sheetActions: {
    gap: 10,
    marginTop: 18,
  },
  sheetBackdrop: {
    backgroundColor: 'rgba(9, 11, 16, 0.58)',
    flex: 1,
    justifyContent: 'flex-end',
  },
  sheetButton: {
    borderRadius: 16,
    borderWidth: 1,
    paddingHorizontal: 14,
    paddingVertical: 14,
  },
  sheetButtonText: {
    fontSize: 15,
    fontWeight: '700',
    textAlign: 'center',
  },
  sheetHex: {
    fontSize: 15,
    marginTop: 6,
  },
  sheetTitle: {
    fontSize: 22,
    fontWeight: '800',
    letterSpacing: -0.3,
  },
  swatchActionBlock: {
    gap: 8,
  },
  swatchList: {
    gap: 10,
  },
  wrapper: {
    flex: 1,
  },
});
