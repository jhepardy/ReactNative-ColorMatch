import { describe, expect, it } from 'vitest';

import { buildCustomBaseColor } from './customBaseColor';
import {
  generatePalette,
  generatePaletteFromBaseColor,
  getBaseColorById,
} from './generatePalette';

describe('generatePalette', () => {
  it('returns the default base color when the id is unknown', () => {
    expect(getBaseColorById('missing-color').id).toBe('black');
  });

  it('generates a stable safe palette for a preset color', () => {
    const palette = generatePalette('rosewood', 'safe');

    expect(palette.paletteName).toBe('Rosewood Everyday Harmony');
    expect(palette.styleLabel).toBe('Everyday Harmony');
    expect(palette.colors).toHaveLength(4);
    expect(palette.colors.map((swatch) => swatch.label)).toEqual([
      'Highlight',
      'Main Tone',
      'Depth',
      'Accent',
    ]);
    expect(palette.colors.map((swatch) => swatch.hex)).toEqual([
      '#CFA5BA',
      '#B97484',
      '#944747',
      '#CAAAA0',
    ]);
    expect(palette.essentials.map((swatch) => swatch.label)).toEqual([
      'Black',
      'White',
      'Gold',
      'Silver',
    ]);
  });

  it('generates neutral palettes from undertone-aware bundled rules', () => {
    const warmPalette = generatePalette('camel', 'neutral');
    const coolPalette = generatePalette('blue', 'neutral');

    expect(warmPalette.colors.map((swatch) => swatch.hex)).toEqual([
      '#F7F1E8',
      '#D9C3A1',
      '#C7BCB2',
      '#4C3A30',
    ]);
    expect(coolPalette.colors.map((swatch) => swatch.hex)).toEqual([
      '#F3F6F8',
      '#CDD5DF',
      '#ADC3E1',
      '#25313B',
    ]);
  });

  it('supports custom colors with bold output and preserved naming', () => {
    const customColor = buildCustomBaseColor('Studio Lime', {
      h: 71,
      s: 76,
      l: 52,
    });
    const palette = generatePaletteFromBaseColor(customColor, 'bold');

    expect(palette.baseColorName).toBe('Studio Lime');
    expect(palette.paletteName).toBe('Studio Lime Statement Pop');
    expect(palette.colors).toHaveLength(5);
    expect(palette.colors.map((swatch) => swatch.label)).toEqual([
      'Pulse',
      'Triad One',
      'Triad Two',
      'Softener',
      'Anchor',
    ]);
    expect(palette.colors.map((swatch) => swatch.hex)).toEqual([
      '#48DF0C',
      '#2ECCEF',
      '#EF4DD2',
      '#E3E495',
      '#5C6827',
    ]);
  });
});
