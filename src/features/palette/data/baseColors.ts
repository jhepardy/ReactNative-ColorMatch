import type { BaseColor, BaseColorCategory } from '../model/types';

type BaseColorInput = Omit<BaseColor, 'category'>;

function withCategory(
  category: BaseColorCategory,
  colors: BaseColorInput[],
): BaseColor[] {
  return colors.map((color) => ({
    ...color,
    category,
  }));
}

const MOST_USED_COLORS = withCategory('Most-used', [
  {
    id: 'black',
    name: 'Black',
    hex: '#1B1B1B',
    undertone: 'cool',
    hsl: { h: 0, s: 0, l: 11 },
  },
  {
    id: 'white',
    name: 'White',
    hex: '#F7F6F1',
    undertone: 'warm',
    hsl: { h: 50, s: 27, l: 96 },
  },
  {
    id: 'beige',
    name: 'Beige',
    hex: '#D9C6A5',
    undertone: 'warm',
    hsl: { h: 38, s: 40, l: 75 },
  },
  {
    id: 'gray',
    name: 'Gray',
    hex: '#8B9098',
    undertone: 'cool',
    hsl: { h: 217, s: 6, l: 57 },
  },
  {
    id: 'navy',
    name: 'Navy',
    hex: '#263A59',
    undertone: 'cool',
    hsl: { h: 216, s: 40, l: 25 },
  },
]);

const INTERIOR_COLORS = withCategory('Interior', [
  {
    id: 'sage',
    name: 'Sage',
    hex: '#9AA37B',
    undertone: 'warm',
    hsl: { h: 74, s: 18, l: 56 },
  },
  {
    id: 'terracotta',
    name: 'Terracotta',
    hex: '#C77453',
    undertone: 'warm',
    hsl: { h: 17, s: 51, l: 55 },
  },
  {
    id: 'sand',
    name: 'Sand',
    hex: '#D8BE95',
    undertone: 'warm',
    hsl: { h: 37, s: 46, l: 72 },
  },
  {
    id: 'dusty-blue',
    name: 'Dusty Blue',
    hex: '#7D97B8',
    undertone: 'cool',
    hsl: { h: 214, s: 29, l: 61 },
  },
  {
    id: 'slate',
    name: 'Slate',
    hex: '#556270',
    undertone: 'cool',
    hsl: { h: 211, s: 14, l: 39 },
  },
]);

const FASHION_COLORS = withCategory('Fashion', [
  {
    id: 'ivory',
    name: 'Ivory',
    hex: '#F8F2E7',
    undertone: 'warm',
    hsl: { h: 39, s: 55, l: 94 },
  },
  {
    id: 'camel',
    name: 'Camel',
    hex: '#B68A5C',
    undertone: 'warm',
    hsl: { h: 31, s: 38, l: 54 },
  },
  {
    id: 'blush',
    name: 'Blush',
    hex: '#D9A0A8',
    undertone: 'warm',
    hsl: { h: 352, s: 42, l: 74 },
  },
  {
    id: 'rosewood',
    name: 'Rosewood',
    hex: '#B8576E',
    undertone: 'warm',
    hsl: { h: 346, s: 41, l: 53 },
  },
  {
    id: 'charcoal',
    name: 'Charcoal',
    hex: '#34373F',
    undertone: 'cool',
    hsl: { h: 224, s: 10, l: 23 },
  },
]);

const SPECTRUM_COLORS = withCategory('Spectrum', [
  {
    id: 'crimson',
    name: 'Crimson',
    hex: '#C84452',
    undertone: 'warm',
    hsl: { h: 354, s: 55, l: 53 },
  },
  {
    id: 'orange',
    name: 'Orange',
    hex: '#E58732',
    undertone: 'warm',
    hsl: { h: 28, s: 78, l: 55 },
  },
  {
    id: 'yellow',
    name: 'Yellow',
    hex: '#DDBB28',
    undertone: 'warm',
    hsl: { h: 49, s: 72, l: 51 },
  },
  {
    id: 'green',
    name: 'Green',
    hex: '#43A45C',
    undertone: 'cool',
    hsl: { h: 135, s: 42, l: 45 },
  },
  {
    id: 'teal',
    name: 'Teal',
    hex: '#2B8E92',
    undertone: 'cool',
    hsl: { h: 182, s: 55, l: 37 },
  },
  {
    id: 'blue',
    name: 'Blue',
    hex: '#4C7FDD',
    undertone: 'cool',
    hsl: { h: 219, s: 68, l: 58 },
  },
  {
    id: 'violet',
    name: 'Violet',
    hex: '#8A62CF',
    undertone: 'cool',
    hsl: { h: 262, s: 53, l: 60 },
  },
]);

const BRAND_COLORS = withCategory('Brand', [
  {
    id: 'coral',
    name: 'Coral',
    hex: '#F16F61',
    undertone: 'warm',
    hsl: { h: 6, s: 84, l: 66 },
  },
  {
    id: 'amber',
    name: 'Amber',
    hex: '#D7A332',
    undertone: 'warm',
    hsl: { h: 41, s: 68, l: 52 },
  },
  {
    id: 'mint',
    name: 'Mint',
    hex: '#66C8A5',
    undertone: 'cool',
    hsl: { h: 159, s: 47, l: 59 },
  },
  {
    id: 'cobalt',
    name: 'Cobalt',
    hex: '#4866D5',
    undertone: 'cool',
    hsl: { h: 227, s: 62, l: 56 },
  },
  {
    id: 'plum',
    name: 'Plum',
    hex: '#8E4D86',
    undertone: 'cool',
    hsl: { h: 307, s: 30, l: 43 },
  },
]);

export const BASE_COLOR_GROUPS: {
  category: BaseColorCategory;
  colors: BaseColor[];
}[] = [
  { category: 'Most-used', colors: MOST_USED_COLORS },
  { category: 'Interior', colors: INTERIOR_COLORS },
  { category: 'Fashion', colors: FASHION_COLORS },
  { category: 'Spectrum', colors: SPECTRUM_COLORS },
  { category: 'Brand', colors: BRAND_COLORS },
];

export const BASE_COLORS = BASE_COLOR_GROUPS.flatMap((group) => group.colors);

export const DEFAULT_BASE_COLOR = BASE_COLORS[0]!;
