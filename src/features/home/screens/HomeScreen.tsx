import type { CompositeScreenProps } from '@react-navigation/native';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import type {
  MainTabParamList,
  RootStackParamList,
} from '../../../app/navigation/types';
import { BASE_COLORS, DEFAULT_BASE_COLOR } from '../../palette/data/baseColors';
import { buildCustomBaseColor } from '../../palette/model/customBaseColor';
import {
  generatePalette,
  generatePaletteFromBaseColor,
} from '../../palette/model/generatePalette';
import type { BaseColor, MatchType } from '../../palette/model/types';
import { useFavoritesStore } from '../../../store/useFavoritesStore';
import { ActionButton } from '../../../shared/components/ActionButton';
import { AppScreen } from '../../../shared/components/AppScreen';
import { BaseColorPicker } from '../../../shared/components/BaseColorPicker';
import { CustomColorPicker } from '../../../shared/components/CustomColorPicker';
import { FeedbackToast } from '../../../shared/components/FeedbackToast';
import { MatchTypeSelector } from '../../../shared/components/MatchTypeSelector';
import { PaletteCard } from '../../../shared/components/PaletteCard';
import { useFeedbackMessage } from '../../../shared/hooks/useFeedbackMessage';
import { useAppTheme } from '../../../shared/theme/useAppTheme';

type ColorSourceMode = 'preset' | 'custom';

type HomeScreenProps = CompositeScreenProps<
  BottomTabScreenProps<MainTabParamList, 'Home'>,
  NativeStackScreenProps<RootStackParamList>
>;

export function HomeScreen({ navigation }: HomeScreenProps) {
  const theme = useAppTheme();
  const savePalette = useFavoritesStore((state) => state.savePalette);
  const [colorSourceMode, setColorSourceMode] =
    useState<ColorSourceMode>('preset');
  const [selectedBaseColorId, setSelectedBaseColorId] = useState(
    DEFAULT_BASE_COLOR.id,
  );
  const [customColor, setCustomColor] = useState<BaseColor>(
    buildCustomBaseColor('Custom Color', { h: 168, s: 58, l: 46 }, '#31B99E'),
  );
  const [matchType, setMatchType] = useState<MatchType>('safe');
  const { message, showMessage } = useFeedbackMessage();
  const palette =
    colorSourceMode === 'preset'
      ? generatePalette(selectedBaseColorId, matchType)
      : generatePaletteFromBaseColor(customColor, matchType);
  const isFavorite = useFavoritesStore((state) => state.isFavorite(palette.id));

  function handleSave() {
    savePalette(palette);
    showMessage(isFavorite ? 'Favorite updated' : 'Palette saved to favorites');
  }

  return (
    <View style={styles.wrapper}>
      <AppScreen contentContainerStyle={styles.content} scrollable>
        <Text style={[styles.kicker, { color: theme.primary }]}>
          Color Match
        </Text>
        <Text style={[styles.title, { color: theme.text }]}>
          Start with a color. Get a palette fast.
        </Text>
        <Text style={[styles.subtitle, { color: theme.textMuted }]}>
          Offline palette matching for design, styling, and everyday color
          decisions.
        </Text>

        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.text }]}>
            Start with a color
          </Text>
          <Text style={[styles.sectionHint, { color: theme.textMuted }]}>
            Pick from presets or build your own.
          </Text>
          <View style={styles.modeSwitch}>
            {(['preset', 'custom'] as const).map((mode) => {
              const active = mode === colorSourceMode;

              return (
                <Pressable
                  accessibilityLabel={
                    mode === 'preset'
                      ? 'Start with a preset color'
                      : 'Start with a custom color'
                  }
                  accessibilityRole="radio"
                  accessibilityState={{ checked: active }}
                  key={mode}
                  onPress={() => setColorSourceMode(mode)}
                  style={({ pressed }) => [
                    styles.modeChip,
                    {
                      backgroundColor: active
                        ? theme.primarySoft
                        : theme.surface,
                      borderColor: active ? theme.primary : theme.border,
                    },
                    pressed && styles.pressed,
                  ]}
                >
                  <Text
                    style={[
                      styles.modeChipLabel,
                      { color: active ? theme.primary : theme.text },
                    ]}
                  >
                    {mode === 'preset' ? 'Preset list' : 'Custom color'}
                  </Text>
                </Pressable>
              );
            })}
          </View>

          {colorSourceMode === 'preset' ? (
            <BaseColorPicker
              colors={BASE_COLORS}
              onSelect={setSelectedBaseColorId}
              selectedId={selectedBaseColorId}
            />
          ) : (
            <CustomColorPicker color={customColor} onChange={setCustomColor} />
          )}
        </View>

        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.text }]}>
            Choose the vibe
          </Text>
          <Text style={[styles.sectionHint, { color: theme.textMuted }]}>
            Go safe, neutral, contrast, or bold.
          </Text>
          <MatchTypeSelector onSelect={setMatchType} selected={matchType} />
        </View>

        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.text }]}>
            Generated palette
          </Text>
          <Text style={[styles.sectionHint, { color: theme.textMuted }]}>
            Your selected base color drives these automatic matches instantly.
          </Text>
          <PaletteCard
            actions={
              <>
                <ActionButton
                  accessibilityHint="Opens the full palette detail and comparison screen"
                  label="View details"
                  onPress={() =>
                    navigation.navigate('PaletteDetail', { palette })
                  }
                  variant="secondary"
                />
                <ActionButton
                  accessibilityLabel={
                    isFavorite
                      ? 'Update saved favorite palette'
                      : 'Save palette to favorites'
                  }
                  label={isFavorite ? 'Saved' : 'Save'}
                  onPress={handleSave}
                />
              </>
            }
            palette={palette}
          />
        </View>
      </AppScreen>

      <FeedbackToast message={message} />
    </View>
  );
}

const styles = StyleSheet.create({
  content: {
    gap: 20,
  },
  kicker: {
    fontSize: 13,
    fontWeight: '800',
    letterSpacing: 0.5,
    textTransform: 'uppercase',
  },
  section: {
    gap: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '800',
  },
  sectionHint: {
    fontSize: 14,
    lineHeight: 20,
  },
  modeChip: {
    borderRadius: 999,
    borderWidth: 1,
    minHeight: 44,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  modeChipLabel: {
    fontSize: 13,
    fontWeight: '700',
  },
  modeSwitch: {
    flexDirection: 'row',
    gap: 10,
  },
  pressed: {
    opacity: 0.88,
  },
  subtitle: {
    fontSize: 14,
    lineHeight: 20,
  },
  title: {
    fontSize: 30,
    fontWeight: '800',
    letterSpacing: -0.6,
    lineHeight: 36,
  },
  wrapper: {
    flex: 1,
  },
});
