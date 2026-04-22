# Device QA Checklist

Last updated: April 22, 2026

## Status

Repo-side prep completed.
Hands-on device QA still needs to be executed on real simulators/devices before release sign-off.

## Target matrix

### Small phone

- iPhone SE class or equivalent small Android phone
- Verify above-the-fold Home content
- Verify no clipping in custom color controls
- Verify compare pairing block remains stable

### Standard phone

- iPhone 15 / 16 class or Pixel class device
- Verify primary happy path end to end
- Verify bottom tabs feel native and readable

### Large phone

- Pro Max / Plus class or large Android phone
- Verify layout balance, not excessive whitespace
- Verify screenshot candidate states

### Tablet

- iPad portrait
- Android tablet portrait if targeted
- Verify favorites, privacy policy, and compare pairing scale well

## Functional QA passes

- Home loads with preset mode and generates a palette in under one second
- Custom color sliders open at the correct current value
- H/S/L values support drag, typing, and plus/minus adjustment
- Palette Detail compare actions update chosen, top, middle, and bottom correctly
- Saving from Palette Detail preserves compare selections in favorites
- Favorites reopen with saved compare pairing intact
- Dark mode toggles instantly and persists after app restart
- Privacy policy screen is reachable from Settings
- Clipboard copy works for hex values

## Visual QA passes

- No button overlap on small screens
- No text truncation in generated palette card for long palette names
- Compare pairing panels keep fixed layout without jumping
- Custom color UI aligns touch target with visible thumb position
- Tab bar icons and labels remain readable on light and dark themes

## Platform QA passes

- iOS splash screen uses the branded asset and correct background color
- Android adaptive icon renders cleanly on launcher
- No unexpected permission prompts appear during normal use
- App works offline after first launch with network disabled

## Submission sign-off

Mark complete only after:

- screenshots are captured from release-quality builds
- permissions are rechecked against generated native artifacts
- privacy policy is published at a public HTTPS URL
- QA matrix above is executed and logged
