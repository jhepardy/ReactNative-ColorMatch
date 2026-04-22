import type { MatchType } from '../model/types';

export const MATCH_TYPE_OPTIONS: {
  key: MatchType;
  label: string;
  description: string;
}[] = [
  {
    key: 'safe',
    label: 'Safe',
    description: 'Low-risk tonal matches for everyday styling.',
  },
  {
    key: 'neutral',
    label: 'Neutral',
    description: 'Soft base pairings with wearable neutrals.',
  },
  {
    key: 'contrast',
    label: 'Contrast',
    description: 'Balanced opposing tones that still feel polished.',
  },
  {
    key: 'bold',
    label: 'Bold',
    description: 'Statement colors for high-energy looks.',
  },
];

export const PALETTE_STYLE_BY_MATCH_TYPE: Record<MatchType, string> = {
  safe: 'Everyday Harmony',
  neutral: 'Soft Minimal',
  contrast: 'Modern Contrast',
  bold: 'Statement Pop',
};

export const SWATCH_LABELS_BY_MATCH_TYPE: Record<MatchType, string[]> = {
  safe: ['Highlight', 'Main Tone', 'Depth', 'Accent'],
  neutral: ['Light Neutral', 'Soft Neutral', 'Tinted Base', 'Anchor'],
  contrast: ['Lift', 'Counter Tone', 'Sharp Edge', 'Balance'],
  bold: ['Pulse', 'Triad One', 'Triad Two', 'Softener', 'Anchor'],
};

export const WARM_NEUTRALS = [
  '#F7F1E8',
  '#D9C3A1',
  '#BC8E6A',
  '#4C3A30',
] as const;
export const COOL_NEUTRALS = [
  '#F3F6F8',
  '#CDD5DF',
  '#96A4B4',
  '#25313B',
] as const;
