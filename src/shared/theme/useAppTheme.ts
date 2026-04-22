import { useSettingsStore } from '../../store/useSettingsStore';
import { themes } from './tokens';

export function useAppTheme() {
  const themeMode = useSettingsStore((state) => state.themeMode);

  return themes[themeMode];
}
