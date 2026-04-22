# Color Match

Color Match is an offline-first React Native MVP for generating outfit-style matching palettes from a preset base color. The app ships with bundled matching rules, local persistence, and no backend dependency.

## Why this stack

- **Expo + React Native + TypeScript**: fastest path to a reliable cross-platform MVP with a clean native upgrade path later.
- **React Navigation**: production-proven navigation with native transitions and straightforward nested stacks/tabs.
- **Zustand**: minimal state management with less boilerplate than Redux for a small app.
- **AsyncStorage**: enough for MVP-scale favorites and theme persistence while keeping dependencies lightweight.

This keeps the app simple today while still allowing us to swap the persistence layer behind the stores later if favorites or analytics become more complex.

## Recommended architecture

Use a **feature-first, hooks-based modular architecture**:

- **UI** lives in screens and shared components.
- **Business logic** lives in the palette feature (`generatePalette.ts`, recipe constants, color helpers).
- **State + persistence** live in small Zustand stores.
- **Theme** is centralized in shared tokens so React Navigation and custom components stay in sync.

This is effectively an MVP-friendly MVVM variant:

- Screens = view layer
- Hooks/stores = view model layer
- Matching logic/data = domain layer
- Persist middleware = persistence layer

## Folder structure

```text
.
├── App.tsx
├── app.json
├── package.json
├── src
│   ├── app
│   │   └── navigation
│   │       ├── AppNavigator.tsx
│   │       └── types.ts
│   ├── features
│   │   ├── favorites
│   │   │   └── screens
│   │   │       └── FavoritesScreen.tsx
│   │   ├── home
│   │   │   └── screens
│   │   │       └── HomeScreen.tsx
│   │   ├── palette
│   │   │   ├── data
│   │   │   │   ├── baseColors.ts
│   │   │   │   └── paletteRecipes.ts
│   │   │   ├── model
│   │   │   │   ├── colorUtils.ts
│   │   │   │   ├── generatePalette.ts
│   │   │   │   └── types.ts
│   │   │   └── screens
│   │   │       └── PaletteDetailScreen.tsx
│   │   └── settings
│   │       └── screens
│   │           └── SettingsScreen.tsx
│   ├── shared
│   │   ├── components
│   │   ├── hooks
│   │   └── theme
│   └── store
│       ├── useFavoritesStore.ts
│       └── useSettingsStore.ts
└── tsconfig.json
```

## Data models

Core types live in [`src/features/palette/model/types.ts`](/Users/user/dev/projects/Mobile App_ReactNative/src/features/palette/model/types.ts).

- `BaseColor`: bundled picker color with `hex`, `hsl`, and warm/cool undertone.
- `MatchType`: `safe | neutral | contrast | bold`
- `PaletteSwatch`: labeled hex swatch shown in results and detail
- `GeneratedPalette`: deterministic palette built from base color + match type
- `SavedPalette`: persisted palette with `savedAt`

## Local color dataset

The bundled dataset is split into:

- [`src/features/palette/data/baseColors.ts`](/Users/user/dev/projects/Mobile App_ReactNative/src/features/palette/data/baseColors.ts): preset base colors shown on Home.
- [`src/features/palette/data/paletteRecipes.ts`](/Users/user/dev/projects/Mobile App_ReactNative/src/features/palette/data/paletteRecipes.ts): style labels, swatch labels, and warm/cool neutral anchors.

Palette generation is deterministic and local in [`src/features/palette/model/generatePalette.ts`](/Users/user/dev/projects/Mobile App_ReactNative/src/features/palette/model/generatePalette.ts). It uses fixed tonal, neutral, complement, and triad-style rules so generation stays well under one second and requires no network access.

## Navigation

- Root native stack
- Nested bottom tabs for `Home`, `Favorites`, and `Settings`
- `PaletteDetail` pushed on top of tabs

See [`src/app/navigation/AppNavigator.tsx`](/Users/user/dev/projects/Mobile App_ReactNative/src/app/navigation/AppNavigator.tsx).

## Local persistence

- Favorites are stored via Zustand `persist` in [`src/store/useFavoritesStore.ts`](/Users/user/dev/projects/Mobile App_ReactNative/src/store/useFavoritesStore.ts)
- Dark mode preference is stored in [`src/store/useSettingsStore.ts`](/Users/user/dev/projects/Mobile App_ReactNative/src/store/useSettingsStore.ts)

Everything works offline from first launch because the app ships with local rules and only writes to device storage.

## Theme handling

- Shared design tokens live in [`src/shared/theme/tokens.ts`](/Users/user/dev/projects/Mobile App_ReactNative/src/shared/theme/tokens.ts)
- React Navigation theme mapping lives in [`src/shared/theme/navigationTheme.ts`](/Users/user/dev/projects/Mobile App_ReactNative/src/shared/theme/navigationTheme.ts)
- `themeMode` toggles instantly and updates the whole app tree

## Reusable components

- [`AppScreen`](/Users/user/dev/projects/Mobile App_ReactNative/src/shared/components/AppScreen.tsx)
- [`ActionButton`](/Users/user/dev/projects/Mobile App_ReactNative/src/shared/components/ActionButton.tsx)
- [`BaseColorPicker`](/Users/user/dev/projects/Mobile App_ReactNative/src/shared/components/BaseColorPicker.tsx)
- [`MatchTypeSelector`](/Users/user/dev/projects/Mobile App_ReactNative/src/shared/components/MatchTypeSelector.tsx)
- [`PaletteCard`](/Users/user/dev/projects/Mobile App_ReactNative/src/shared/components/PaletteCard.tsx)
- [`ColorSwatch`](/Users/user/dev/projects/Mobile App_ReactNative/src/shared/components/ColorSwatch.tsx)
- [`FeedbackToast`](/Users/user/dev/projects/Mobile App_ReactNative/src/shared/components/FeedbackToast.tsx)

## Screens

- Home: [`src/features/home/screens/HomeScreen.tsx`](/Users/user/dev/projects/Mobile App_ReactNative/src/features/home/screens/HomeScreen.tsx)
- Palette detail: [`src/features/palette/screens/PaletteDetailScreen.tsx`](/Users/user/dev/projects/Mobile App_ReactNative/src/features/palette/screens/PaletteDetailScreen.tsx)
- Favorites: [`src/features/favorites/screens/FavoritesScreen.tsx`](/Users/user/dev/projects/Mobile App_ReactNative/src/features/favorites/screens/FavoritesScreen.tsx)
- Settings: [`src/features/settings/screens/SettingsScreen.tsx`](/Users/user/dev/projects/Mobile App_ReactNative/src/features/settings/screens/SettingsScreen.tsx)

## Offline readiness notes

- No API calls or remote config
- Matching rules are bundled in the app package
- Favorites and theme are persisted locally
- Startup remains fast because data is tiny and synchronous to compute
- Users can also switch to a custom color input flow and generate palettes from live hex/HSL edits without any network access

## MVP deployment notes

- Install dependencies with `npm install`
- Start locally with `npm run start`
- Build Android/iOS with `npm run android` / `npm run ios`
- Release assets are configured in [app.json](/Users/user/dev/projects/Mobile%20App_ReactNative/app.json) and generated into [assets/branding](/Users/user/dev/projects/Mobile%20App_ReactNative/assets/branding)
- Privacy policy draft: [docs/release/privacy-policy.md](/Users/user/dev/projects/Mobile%20App_ReactNative/docs/release/privacy-policy.md)
- Permissions review: [docs/release/permissions-review.md](/Users/user/dev/projects/Mobile%20App_ReactNative/docs/release/permissions-review.md)
- Screenshot plan: [docs/release/store-screenshots.md](/Users/user/dev/projects/Mobile%20App_ReactNative/docs/release/store-screenshots.md)
- Device QA checklist: [docs/release/device-qa-checklist.md](/Users/user/dev/projects/Mobile%20App_ReactNative/docs/release/device-qa-checklist.md)
- Release summary and remaining manual steps: [docs/release/release-readiness.md](/Users/user/dev/projects/Mobile%20App_ReactNative/docs/release/release-readiness.md)
- Remaining work before submission is a manual pass: publish the privacy-policy URL, capture actual store screenshots, review generated manifests, and run device QA on phones/tablets
- If favorites grow beyond simple key-value storage, move the store persistence behind a repository and swap AsyncStorage for MMKV or SQLite without changing the screens
