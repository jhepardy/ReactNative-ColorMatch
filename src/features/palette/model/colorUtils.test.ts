import { describe, expect, it } from 'vitest';

import {
  getReadableTextColor,
  hexToHsl,
  hexToRgb,
  hslToHex,
  isValidHexColor,
  normalizeHexColor,
  normalizeHue,
  shiftHsl,
} from './colorUtils';

describe('colorUtils', () => {
  it('normalizes hue values into the 0-359 range', () => {
    expect(normalizeHue(361)).toBe(1);
    expect(normalizeHue(-10)).toBe(350);
  });

  it('shifts and clamps hsl channels safely', () => {
    expect(shiftHsl({ h: 350, s: 95, l: 2 }, 20, 30, -10)).toEqual({
      h: 10,
      s: 92,
      l: 8,
    });
  });

  it('converts hsl to hex and hex back to rgb/hsl', () => {
    expect(hslToHex({ h: 346, s: 41, l: 53 })).toBe('#B8566D');
    expect(hexToRgb('#B8576E')).toEqual({ r: 184, g: 87, b: 110 });
    expect(hexToHsl('#1B1B1B')).toEqual({ h: 0, s: 0, l: 11 });
  });

  it('validates and normalizes hex colors', () => {
    expect(isValidHexColor('#31b99e')).toBe(true);
    expect(isValidHexColor('xyz')).toBe(false);
    expect(normalizeHexColor('31b99e')).toBe('#31B99E');
    expect(normalizeHexColor('#bad')).toBeNull();
  });

  it('returns readable text colors for light and dark swatches', () => {
    expect(getReadableTextColor('#FFFFFF')).toBe('#17202A');
    expect(getReadableTextColor('#111111')).toBe('#F8FAFC');
  });
});
