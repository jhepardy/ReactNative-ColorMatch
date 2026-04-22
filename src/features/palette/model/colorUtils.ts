import type { HslColor } from './types';

function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max);
}

function clampChannel(value: number) {
  return Math.min(Math.max(value, 0), 255);
}

export function normalizeHue(value: number) {
  return ((value % 360) + 360) % 360;
}

export function shiftHsl(
  color: HslColor,
  hueOffset: number,
  saturationOffset: number,
  lightnessOffset: number,
): HslColor {
  return {
    h: normalizeHue(color.h + hueOffset),
    s: clamp(color.s + saturationOffset, 6, 92),
    l: clamp(color.l + lightnessOffset, 8, 94),
  };
}

export function hslToHex({ h, s, l }: HslColor) {
  const hue = normalizeHue(h);
  const saturation = clamp(s, 0, 100) / 100;
  const lightness = clamp(l, 0, 100) / 100;

  const chroma = (1 - Math.abs(2 * lightness - 1)) * saturation;
  const x = chroma * (1 - Math.abs(((hue / 60) % 2) - 1));
  const match = lightness - chroma / 2;

  let red = 0;
  let green = 0;
  let blue = 0;

  if (hue < 60) {
    red = chroma;
    green = x;
  } else if (hue < 120) {
    red = x;
    green = chroma;
  } else if (hue < 180) {
    green = chroma;
    blue = x;
  } else if (hue < 240) {
    green = x;
    blue = chroma;
  } else if (hue < 300) {
    red = x;
    blue = chroma;
  } else {
    red = chroma;
    blue = x;
  }

  const toHex = (value: number) =>
    Math.round((value + match) * 255)
      .toString(16)
      .padStart(2, '0')
      .toUpperCase();

  return `#${toHex(red)}${toHex(green)}${toHex(blue)}`;
}

export function isValidHexColor(value: string) {
  return /^#?[0-9A-Fa-f]{6}$/.test(value.trim());
}

export function normalizeHexColor(value: string) {
  const trimmed = value.trim().replace('#', '').toUpperCase();

  if (!/^[0-9A-F]{6}$/.test(trimmed)) {
    return null;
  }

  return `#${trimmed}`;
}

export function hexToHsl(hex: string): HslColor {
  const normalized = normalizeHexColor(hex);

  if (!normalized) {
    throw new Error(`Invalid hex color: ${hex}`);
  }

  const red = Number.parseInt(normalized.slice(1, 3), 16) / 255;
  const green = Number.parseInt(normalized.slice(3, 5), 16) / 255;
  const blue = Number.parseInt(normalized.slice(5, 7), 16) / 255;
  const max = Math.max(red, green, blue);
  const min = Math.min(red, green, blue);
  const lightness = (max + min) / 2;
  const delta = max - min;

  if (delta === 0) {
    return {
      h: 0,
      s: 0,
      l: Math.round(lightness * 100),
    };
  }

  const saturation = delta / (1 - Math.abs(2 * lightness - 1));

  let hue: number;

  switch (max) {
    case red:
      hue = ((green - blue) / delta) % 6;
      break;
    case green:
      hue = (blue - red) / delta + 2;
      break;
    default:
      hue = (red - green) / delta + 4;
      break;
  }

  return {
    h: Math.round(normalizeHue(hue * 60)),
    s: Math.round(saturation * 100),
    l: Math.round(lightness * 100),
  };
}

export function hexToRgb(hex: string) {
  const normalized = normalizeHexColor(hex);

  if (!normalized) {
    throw new Error(`Invalid hex color: ${hex}`);
  }

  return {
    r: Number.parseInt(normalized.slice(1, 3), 16),
    g: Number.parseInt(normalized.slice(3, 5), 16),
    b: Number.parseInt(normalized.slice(5, 7), 16),
  };
}

export function getReadableTextColor(hex: string) {
  const { r, g, b } = hexToRgb(hex);
  const luminance =
    (0.299 * clampChannel(r) +
      0.587 * clampChannel(g) +
      0.114 * clampChannel(b)) /
    255;

  return luminance > 0.62 ? '#17202A' : '#F8FAFC';
}
