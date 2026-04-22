import { BASE_COLORS, DEFAULT_BASE_COLOR } from '../data/baseColors';
import {
  COOL_NEUTRALS,
  PALETTE_STYLE_BY_MATCH_TYPE,
  SWATCH_LABELS_BY_MATCH_TYPE,
  WARM_NEUTRALS,
} from '../data/paletteRecipes';
import { hslToHex, shiftHsl } from './colorUtils';
import type {
  BaseColor,
  GeneratedPalette,
  HslColor,
  MatchType,
  PaletteSwatch,
} from './types';

function createSwatches(labels: string[], colors: string[]): PaletteSwatch[] {
  return colors.map((hex, index) => ({
    id: `${labels[index] ?? 'swatch'}-${index}`,
    label: labels[index] ?? `Color ${index + 1}`,
    hex,
  }));
}

function buildEssentials(): PaletteSwatch[] {
  return [
    { id: 'essential-black', label: 'Black', hex: '#111111' },
    { id: 'essential-white', label: 'White', hex: '#F7F7F2' },
    { id: 'essential-gold', label: 'Gold', hex: '#C9A227' },
    { id: 'essential-silver', label: 'Silver', hex: '#B8C0C8' },
  ];
}

function buildSafePalette(base: HslColor) {
  return [
    hslToHex(shiftHsl(base, -16, -10, 20)),
    hslToHex(shiftHsl(base, 0, -8, 6)),
    hslToHex(shiftHsl(base, 14, -6, -10)),
    hslToHex(shiftHsl(base, 28, -12, 18)),
  ];
}

function buildNeutralPalette(baseColor: BaseColor) {
  const softenedBase = hslToHex(shiftHsl(baseColor.hsl, -4, -22, 20));
  const neutralSet =
    baseColor.undertone === 'warm' ? WARM_NEUTRALS : COOL_NEUTRALS;

  return [neutralSet[0], neutralSet[1], softenedBase, neutralSet[3]];
}

function buildContrastPalette(base: HslColor) {
  return [
    hslToHex(shiftHsl(base, -18, -10, 24)),
    hslToHex(shiftHsl(base, 180, 4, 0)),
    hslToHex(shiftHsl(base, 212, 6, -8)),
    hslToHex(shiftHsl(base, 154, -8, 16)),
  ];
}

function buildBoldPalette(base: HslColor) {
  return [
    hslToHex(shiftHsl(base, 32, 14, -6)),
    hslToHex(shiftHsl(base, 120, 10, 4)),
    hslToHex(shiftHsl(base, 240, 8, 10)),
    hslToHex(shiftHsl(base, -10, -16, 22)),
    hslToHex(shiftHsl(base, 0, -30, -24)),
  ];
}

function buildPaletteColors(baseColor: BaseColor, matchType: MatchType) {
  switch (matchType) {
    case 'safe':
      return buildSafePalette(baseColor.hsl);
    case 'neutral':
      return buildNeutralPalette(baseColor);
    case 'contrast':
      return buildContrastPalette(baseColor.hsl);
    case 'bold':
      return buildBoldPalette(baseColor.hsl);
    default:
      return buildSafePalette(baseColor.hsl);
  }
}

export function getBaseColorById(baseColorId: string) {
  return (
    BASE_COLORS.find((color) => color.id === baseColorId) ?? DEFAULT_BASE_COLOR
  );
}

export function generatePaletteFromBaseColor(
  baseColor: BaseColor,
  matchType: MatchType,
): GeneratedPalette {
  const colors = buildPaletteColors(baseColor, matchType);
  const labels = SWATCH_LABELS_BY_MATCH_TYPE[matchType];
  const styleLabel = PALETTE_STYLE_BY_MATCH_TYPE[matchType];

  return {
    id: `${baseColor.id}-${matchType}`,
    baseColorId: baseColor.id,
    baseColorName: baseColor.name,
    baseColorHex: baseColor.hex,
    essentials: buildEssentials(),
    matchType,
    paletteName: `${baseColor.name} ${styleLabel}`,
    styleLabel,
    colors: createSwatches(labels, colors),
  };
}

export function generatePalette(
  baseColorId: string,
  matchType: MatchType,
): GeneratedPalette {
  const baseColor = getBaseColorById(baseColorId);
  return generatePaletteFromBaseColor(baseColor, matchType);
}
