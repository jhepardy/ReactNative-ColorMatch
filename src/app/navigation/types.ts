import type { NavigatorScreenParams } from '@react-navigation/native';

import type {
  GeneratedPalette,
  SavedPalette,
} from '../../features/palette/model/types';

export type PaletteRoutePayload = {
  palette: GeneratedPalette | SavedPalette;
};

export type MainTabParamList = {
  Home: undefined;
  Favorites: undefined;
  Settings: undefined;
};

export type RootStackParamList = {
  MainTabs: NavigatorScreenParams<MainTabParamList>;
  PaletteDetail: PaletteRoutePayload;
  PrivacyPolicy: undefined;
};
