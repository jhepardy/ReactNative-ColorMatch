import { DarkTheme, DefaultTheme, type Theme } from '@react-navigation/native';

import type { ThemeMode } from '../../features/palette/model/types';
import { themes } from './tokens';

export function buildNavigationTheme(mode: ThemeMode): Theme {
  const baseTheme = mode === 'dark' ? DarkTheme : DefaultTheme;
  const colors = themes[mode];

  return {
    ...baseTheme,
    colors: {
      ...baseTheme.colors,
      background: colors.background,
      border: colors.border,
      card: colors.surface,
      primary: colors.primary,
      text: colors.text,
      notification: colors.danger,
    },
  };
}
