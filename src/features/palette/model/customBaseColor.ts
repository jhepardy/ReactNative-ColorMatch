import { hslToHex, normalizeHexColor } from './colorUtils';
import type { BaseColor, HslColor, Undertone } from './types';

function slugify(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

export function inferUndertone(color: HslColor): Undertone {
  const hue = color.h;

  if ((hue >= 45 && hue <= 179) || hue >= 330 || hue <= 20) {
    return 'warm';
  }

  return 'cool';
}

export function buildCustomBaseColor(
  name: string,
  hsl: HslColor,
  hexOverride?: string,
): BaseColor {
  const fallbackName = name.trim() || 'Custom Color';
  const hex = normalizeHexColor(hexOverride ?? hslToHex(hsl)) ?? hslToHex(hsl);

  return {
    id: `custom-${slugify(fallbackName) || 'color'}-${hex.slice(1).toLowerCase()}`,
    name: fallbackName,
    category: 'Spectrum',
    hex,
    hsl,
    undertone: inferUndertone(hsl),
    isCustom: true,
  };
}
