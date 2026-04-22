# Store Screenshot Plan

Last updated: April 22, 2026

## Important

Real store screenshots still need to be captured from release or internal-distribution builds on actual simulators/devices. This sandbox cannot produce truthful app-store screenshots from running native builds.

## Screenshot set

Capture the following screens in both light mode and dark mode where visually useful.

### Screenshot 1

- Title: `Start with a color`
- Screen: Home
- State: preset color selected, `Choose the vibe` visible, generated palette visible
- Goal: show immediate value and fast palette generation

### Screenshot 2

- Title: `Custom color control`
- Screen: Home in custom color mode
- State: H/S/L controls visible with a polished custom color selected
- Goal: show fine-grained control and offline creation flow

### Screenshot 3

- Title: `Compare palettes faster`
- Screen: Palette Detail
- State: chosen color plus top, middle, bottom compare slots filled
- Goal: show decision-making workflow for paint, styling, and design use

### Screenshot 4

- Title: `Save what works`
- Screen: Favorites
- State: at least 2 saved palettes visible
- Goal: show offline saved palettes and quick revisit behavior

### Screenshot 5

- Title: `Simple, private, offline`
- Screen: Settings or Privacy Policy
- State: dark mode and privacy-policy entry visible
- Goal: reinforce lightweight utility and offline trust

## Device capture matrix

### iPhone

- 6.9-inch class screenshots
- 6.5-inch class screenshots if needed by current App Store Connect requirements

### iPad

- 13-inch class screenshots because the app supports tablets
- Optional additional 11-inch validation capture for layout review

### Android

- Phone portrait screenshots for Play listing
- 7-inch and 10-inch tablet screenshots if you plan to emphasize tablet support in Play assets

## Capture rules

- Use production-like data, not debug overlays
- Hide system notifications and carrier clutter where possible
- Keep consistent base colors and palette names across the set
- Avoid duplicated screens that communicate the same value
- Re-check text wrapping on small devices before export

## File naming

- `01-home-preset-light.png`
- `02-home-custom-light.png`
- `03-detail-compare-dark.png`
- `04-favorites-light.png`
- `05-settings-privacy-dark.png`
