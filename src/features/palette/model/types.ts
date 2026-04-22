export type MatchType = 'safe' | 'neutral' | 'contrast' | 'bold';

export type ThemeMode = 'light' | 'dark';
export type Undertone = 'warm' | 'cool';
export type BaseColorCategory =
  | 'Most-used'
  | 'Interior'
  | 'Fashion'
  | 'Spectrum'
  | 'Brand';

export interface HslColor {
  h: number;
  s: number;
  l: number;
}

export interface BaseColor {
  category: BaseColorCategory;
  id: string;
  name: string;
  hex: string;
  undertone: Undertone;
  hsl: HslColor;
  isCustom?: boolean;
}

export interface PaletteSwatch {
  id: string;
  label: string;
  hex: string;
}

export interface ComparePairingSnapshot {
  chosen: PaletteSwatch;
  top: PaletteSwatch | null;
  middle: PaletteSwatch | null;
  bottom: PaletteSwatch | null;
}

export interface GeneratedPalette {
  id: string;
  baseColorId: string;
  baseColorName: string;
  baseColorHex: string;
  comparePairing?: ComparePairingSnapshot;
  essentials: PaletteSwatch[];
  matchType: MatchType;
  paletteName: string;
  styleLabel: string;
  colors: PaletteSwatch[];
}

export interface SavedPalette extends GeneratedPalette {
  savedAt: string;
}
