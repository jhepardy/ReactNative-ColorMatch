import type { ThemeMode } from '../../features/palette/model/types';

export interface AppTheme {
  mode: ThemeMode;
  background: string;
  surface: string;
  surfaceMuted: string;
  text: string;
  textMuted: string;
  primary: string;
  primarySoft: string;
  border: string;
  success: string;
  danger: string;
  shadow: string;
}

export const themes: Record<ThemeMode, AppTheme> = {
  light: {
    mode: 'light',
    background: '#F7F5F1',
    surface: '#FFFFFF',
    surfaceMuted: '#EFEAE2',
    text: '#1E2024',
    textMuted: '#666B74',
    primary: '#2F6FED',
    primarySoft: '#DDE6FF',
    border: '#D9D5CD',
    success: '#287A4B',
    danger: '#AF3F43',
    shadow: 'rgba(23, 29, 42, 0.08)',
  },
  dark: {
    mode: 'dark',
    background: '#111318',
    surface: '#1A1E25',
    surfaceMuted: '#222934',
    text: '#F6F7F9',
    textMuted: '#ABB2BF',
    primary: '#7FA7FF',
    primarySoft: '#22345B',
    border: '#313A46',
    success: '#68C48D',
    danger: '#F38A8D',
    shadow: 'rgba(0, 0, 0, 0.28)',
  },
};
