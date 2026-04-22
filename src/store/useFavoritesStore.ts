import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

import type {
  GeneratedPalette,
  SavedPalette,
} from '../features/palette/model/types';

interface FavoritesState {
  clearFavorites: () => void;
  favorites: SavedPalette[];
  hasHydrated: boolean;
  setHasHydrated: (value: boolean) => void;
  savePalette: (palette: GeneratedPalette | SavedPalette) => void;
  removeFavorite: (paletteId: string) => void;
  isFavorite: (paletteId: string) => boolean;
}

export const useFavoritesStore = create<FavoritesState>()(
  persist(
    (set, get) => ({
      clearFavorites: () => set({ favorites: [] }),
      favorites: [],
      hasHydrated: false,
      setHasHydrated: (value) => set({ hasHydrated: value }),
      savePalette: (palette) =>
        set((state) => {
          const savedPalette: SavedPalette = {
            ...palette,
            savedAt: new Date().toISOString(),
          };
          const nextFavorites = state.favorites.filter(
            (item) => item.id !== palette.id,
          );

          return {
            favorites: [savedPalette, ...nextFavorites],
          };
        }),
      removeFavorite: (paletteId) =>
        set((state) => ({
          favorites: state.favorites.filter(
            (palette) => palette.id !== paletteId,
          ),
        })),
      isFavorite: (paletteId) =>
        get().favorites.some((palette) => palette.id === paletteId),
    }),
    {
      name: 'color-match-favorites',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({ favorites: state.favorites }),
      onRehydrateStorage: () => (state) => {
        state?.setHasHydrated(true);
      },
    },
  ),
);
