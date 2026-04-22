import { useEffect, useMemo, useRef, useState } from 'react';
import {
  PanResponder,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

import { buildCustomBaseColor } from '../../features/palette/model/customBaseColor';
import {
  hslToHex,
  normalizeHue,
} from '../../features/palette/model/colorUtils';
import type { BaseColor, HslColor } from '../../features/palette/model/types';
import { useAppTheme } from '../theme/useAppTheme';

interface CustomColorPickerProps {
  color: BaseColor;
  onChange: (color: BaseColor) => void;
}

interface ContinuousSliderProps {
  colors: string[];
  label: string;
  max: number;
  min: number;
  onChange: (value: number) => void;
  value: number;
}

function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max);
}

function ContinuousSlider({
  colors,
  label,
  max,
  min,
  onChange,
  value,
}: ContinuousSliderProps) {
  const theme = useAppTheme();
  const trackRef = useRef<View | null>(null);
  const [trackPageX, setTrackPageX] = useState(0);
  const [trackWidth, setTrackWidth] = useState(0);

  function captureTrackMetrics() {
    trackRef.current?.measureInWindow((pageX, _pageY, width) => {
      setTrackPageX(pageX);
      setTrackWidth(width);
    });
  }

  function applyPosition(pageX: number) {
    const width = trackWidth;

    if (!width) {
      return;
    }

    const ratio = clamp((pageX - trackPageX) / width, 0, 1);
    const nextValue = Math.round(min + ratio * (max - min));
    onChange(nextValue);
  }

  const panResponder = useMemo(
    () =>
      PanResponder.create({
        onStartShouldSetPanResponder: () => true,
        onMoveShouldSetPanResponder: () => true,
        onPanResponderGrant: (event) => {
          captureTrackMetrics();
          applyPosition(event.nativeEvent.pageX);
        },
        onPanResponderMove: (event) => {
          applyPosition(event.nativeEvent.pageX);
        },
      }),
    [max, min, trackPageX, trackWidth],
  );

  const thumbLeft = trackWidth
    ? ((value - min) / (max - min || 1)) * trackWidth
    : 0;

  return (
    <View style={styles.sliderRow}>
      <Text style={[styles.sliderLabel, { color: theme.textMuted }]}>
        {label}
      </Text>
      <View style={styles.sliderTrackArea}>
        <View
          accessibilityActions={[
            { name: 'increment', label: `Increase ${label}` },
            { name: 'decrement', label: `Decrease ${label}` },
          ]}
          accessibilityHint={`Adjusts ${label} value`}
          accessibilityLabel={`${label} slider`}
          accessibilityRole="adjustable"
          accessibilityValue={{ min, max, now: value, text: String(value) }}
          {...panResponder.panHandlers}
          onAccessibilityAction={(event) => {
            if (event.nativeEvent.actionName === 'increment') {
              onChange(clamp(value + 1, min, max));
            }

            if (event.nativeEvent.actionName === 'decrement') {
              onChange(clamp(value - 1, min, max));
            }
          }}
          ref={trackRef}
          onLayout={(event) => {
            setTrackWidth(event.nativeEvent.layout.width);
            requestAnimationFrame(captureTrackMetrics);
          }}
          style={styles.sliderTrackWrap}
        >
          <View style={styles.sliderTrack}>
            {colors.map((color, index) => (
              <View
                key={`${label}-${index}`}
                style={[styles.sliderSegment, { backgroundColor: color }]}
              />
            ))}
          </View>
          <View style={[styles.sliderThumbWrap, { left: thumbLeft }]}>
            <View
              style={[
                styles.sliderThumb,
                {
                  shadowColor: theme.shadow,
                },
              ]}
            >
              <View
                style={[
                  styles.sliderThumbTriangle,
                  {
                    borderTopColor: theme.surface,
                  },
                ]}
              />
            </View>
          </View>
        </View>
      </View>
      <View style={styles.valueControls}>
        <Pressable
          accessibilityLabel={`Decrease ${label}`}
          accessibilityRole="button"
          onPress={() => onChange(clamp(value - 1, min, max))}
          style={({ pressed }) => [
            styles.stepButton,
            {
              backgroundColor: theme.surface,
              borderColor: theme.border,
            },
            pressed && styles.pressed,
          ]}
        >
          <Text style={[styles.stepButtonText, { color: theme.text }]}>-</Text>
        </Pressable>
        <TextInput
          accessibilityLabel={`${label} value`}
          keyboardType="number-pad"
          onChangeText={(nextValue) => {
            const sanitized = nextValue.replace(/[^0-9]/g, '');

            if (!sanitized.length) {
              onChange(min);
              return;
            }

            onChange(clamp(Number(sanitized), min, max));
          }}
          style={[
            styles.sliderValueInput,
            {
              backgroundColor: theme.background,
              borderColor: theme.border,
              color: theme.text,
            },
          ]}
          value={String(value)}
        />
        <Pressable
          accessibilityLabel={`Increase ${label}`}
          accessibilityRole="button"
          onPress={() => onChange(clamp(value + 1, min, max))}
          style={({ pressed }) => [
            styles.stepButton,
            {
              backgroundColor: theme.surface,
              borderColor: theme.border,
            },
            pressed && styles.pressed,
          ]}
        >
          <Text style={[styles.stepButtonText, { color: theme.text }]}>+</Text>
        </Pressable>
      </View>
    </View>
  );
}

export function CustomColorPicker({ color, onChange }: CustomColorPickerProps) {
  const theme = useAppTheme();
  const [name, setName] = useState(color.name);

  useEffect(() => {
    setName(color.name);
  }, [color.name]);

  function pushColor(nextHsl: HslColor, nextName = name) {
    onChange(buildCustomBaseColor(nextName, nextHsl));
  }

  function updateName(nextName: string) {
    setName(nextName);
    onChange(buildCustomBaseColor(nextName, color.hsl, color.hex));
  }

  function updateHsl(partial: Partial<HslColor>) {
    const nextHsl: HslColor = {
      h: normalizeHue(partial.h ?? color.hsl.h),
      s: clamp(partial.s ?? color.hsl.s, 0, 100),
      l: clamp(partial.l ?? color.hsl.l, 0, 100),
    };

    pushColor(nextHsl);
  }

  const hueColors = Array.from({ length: 48 }, (_, index) =>
    hslToHex({ h: index * 7.5, s: 100, l: 50 }),
  );
  const saturationColors = Array.from({ length: 48 }, (_, index) =>
    hslToHex({
      h: color.hsl.h,
      s: Math.round((index / 47) * 100),
      l: color.hsl.l,
    }),
  );
  const lightnessColors = Array.from({ length: 48 }, (_, index) =>
    hslToHex({
      h: color.hsl.h,
      s: color.hsl.s,
      l: Math.round((index / 47) * 100),
    }),
  );

  const quickSwatches = useMemo(
    () =>
      [
        { name: 'Soft', s: 18, l: 48 },
        { name: 'Cream', s: 24, l: 92 },
        { name: 'Core', s: 55, l: 45 },
        { name: 'Deep', s: 34, l: 22 },
        { name: 'Ink', s: 22, l: 8 },
      ].map((tone) => ({
        ...tone,
        hex: hslToHex({ h: color.hsl.h, s: tone.s, l: tone.l }),
      })),
    [color.hsl.h],
  );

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
        <View>
          <Text style={[styles.kicker, { color: theme.primary }]}>
            Custom color
          </Text>
          <Text style={[styles.headerTitle, { color: theme.text }]}>
            Tune your base shade
          </Text>
        </View>
        <View
          style={[
            styles.hexBadge,
            { backgroundColor: theme.primarySoft, borderColor: theme.border },
          ]}
        >
          <Text style={[styles.hexBadgeText, { color: theme.primary }]}>
            {color.hex}
          </Text>
        </View>
      </View>

      <View
        style={[
          styles.previewPanel,
          {
            backgroundColor: color.hex,
            borderColor: theme.border,
          },
        ]}
      >
        <Text style={styles.previewName}>{name || 'Custom Color'}</Text>
        <Text style={styles.previewHex}>{color.hex}</Text>
      </View>

      <View style={styles.controls}>
        <View style={styles.nameRow}>
          <Text style={[styles.fieldLabel, { color: theme.text }]}>Name</Text>
          <TextInput
            accessibilityLabel="Custom color name"
            onChangeText={updateName}
            placeholder="Bright Yellow"
            placeholderTextColor={theme.textMuted}
            style={[
              styles.nameInput,
              {
                backgroundColor: theme.background,
                borderColor: theme.border,
                color: theme.text,
              },
            ]}
            value={name}
          />
        </View>

        <View
          style={[
            styles.sliderCard,
            {
              backgroundColor: theme.background,
              borderColor: theme.border,
            },
          ]}
        >
          <ContinuousSlider
            colors={hueColors}
            label="H"
            max={359}
            min={0}
            onChange={(next) => updateHsl({ h: next })}
            value={color.hsl.h}
          />
          <ContinuousSlider
            colors={saturationColors}
            label="S"
            max={100}
            min={0}
            onChange={(next) => updateHsl({ s: next })}
            value={color.hsl.s}
          />
          <ContinuousSlider
            colors={lightnessColors}
            label="L"
            max={100}
            min={0}
            onChange={(next) => updateHsl({ l: next })}
            value={color.hsl.l}
          />
        </View>

        <View style={styles.paletteSection}>
          <Text style={[styles.fieldLabel, { color: theme.text }]}>
            Quick tones
          </Text>
          <View style={styles.paletteRow}>
            {quickSwatches.map((tone) => (
              <Pressable
                accessibilityLabel={`${tone.name} quick tone`}
                accessibilityRole="button"
                key={tone.name}
                onPress={() =>
                  onChange(
                    buildCustomBaseColor(
                      name,
                      {
                        h: color.hsl.h,
                        s: tone.s,
                        l: tone.l,
                      },
                      tone.hex,
                    ),
                  )
                }
                style={({ pressed }) => [
                  styles.paletteSwatchWrap,
                  pressed && styles.pressed,
                ]}
              >
                <View
                  style={[
                    styles.paletteSwatch,
                    {
                      backgroundColor: tone.hex,
                      borderColor: theme.border,
                    },
                  ]}
                />
                <Text style={[styles.paletteName, { color: theme.textMuted }]}>
                  {tone.name}
                </Text>
              </Pressable>
            ))}
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 26,
    borderWidth: 1,
    overflow: 'hidden',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.12,
    shadowRadius: 28,
  },
  controls: {
    gap: 18,
    padding: 16,
  },
  fieldLabel: {
    fontSize: 15,
    fontWeight: '700',
  },
  header: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: '800',
    letterSpacing: -0.4,
    marginTop: 4,
  },
  hexBadge: {
    borderRadius: 999,
    borderWidth: 1,
    paddingHorizontal: 12,
    paddingVertical: 9,
  },
  hexBadgeText: {
    fontSize: 12,
    fontWeight: '800',
  },
  kicker: {
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 0.5,
    textTransform: 'uppercase',
  },
  nameInput: {
    borderRadius: 14,
    borderWidth: 1,
    fontSize: 16,
    fontWeight: '700',
    marginTop: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  nameRow: {
    gap: 6,
  },
  paletteName: {
    fontSize: 12,
    fontWeight: '700',
    marginTop: 8,
    textAlign: 'center',
  },
  paletteRow: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 12,
  },
  paletteSection: {
    marginTop: 2,
  },
  paletteSwatch: {
    borderRadius: 18,
    borderWidth: 1,
    height: 54,
    width: 54,
  },
  paletteSwatchWrap: {
    alignItems: 'center',
    minWidth: 54,
  },
  pressed: {
    opacity: 0.84,
  },
  previewHex: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: '800',
    marginTop: 8,
  },
  previewName: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '700',
  },
  previewPanel: {
    borderRadius: 22,
    borderWidth: 1,
    margin: 16,
    minHeight: 160,
    padding: 18,
  },
  sliderCard: {
    borderRadius: 20,
    borderWidth: 1,
    gap: 16,
    padding: 14,
  },
  sliderLabel: {
    fontSize: 14,
    fontWeight: '800',
    width: 18,
  },
  sliderRow: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 10,
  },
  sliderSegment: {
    flex: 1,
    height: 18,
  },
  stepButton: {
    alignItems: 'center',
    borderRadius: 10,
    borderWidth: 1,
    height: 36,
    justifyContent: 'center',
    width: 36,
  },
  stepButtonText: {
    fontSize: 18,
    fontWeight: '700',
    lineHeight: 18,
  },
  sliderThumb: {
    elevation: 3,
    alignItems: 'center',
    height: 18,
    justifyContent: 'flex-start',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.18,
    shadowRadius: 10,
    width: 24,
  },
  sliderThumbTriangle: {
    borderLeftColor: 'transparent',
    borderLeftWidth: 10,
    borderRightColor: 'transparent',
    borderRightWidth: 10,
    borderTopWidth: 16,
  },
  sliderThumbWrap: {
    marginLeft: -12,
    position: 'absolute',
    top: -8,
  },
  sliderTrack: {
    borderRadius: 999,
    flexDirection: 'row',
    overflow: 'hidden',
  },
  sliderTrackArea: {
    flex: 1,
  },
  sliderTrackWrap: {
    justifyContent: 'center',
    minHeight: 44,
  },
  sliderValueInput: {
    borderRadius: 10,
    borderWidth: 1,
    fontSize: 15,
    fontWeight: '700',
    minWidth: 48,
    paddingHorizontal: 8,
    paddingVertical: 4,
    textAlign: 'right',
  },
  valueControls: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 8,
    justifyContent: 'flex-end',
    width: 120,
  },
});
