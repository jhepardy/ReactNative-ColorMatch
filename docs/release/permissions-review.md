# Permissions Review

Last reviewed: April 22, 2026

## Scope

This review is based on the current app config, bundled dependencies, and app behavior in this repository.

## Current app behavior

Color Match:

- generates palettes locally
- stores favorites and theme locally
- copies color hex values to the clipboard on explicit user action
- does not use login, camera, microphone, contacts, location, photos, or push notifications

## Android review

No explicit dangerous Android permissions are configured in [app.json](/Users/user/dev/projects/Mobile%20App_ReactNative/app.json).

Because the app uses Expo-managed dependencies, Android may still include standard non-sensitive permissions such as network access that are bundled by platform libraries. Based on the current codebase, there is no feature that should require the following dangerous permissions:

- camera
- microphone
- contacts
- location
- photo library or media access
- bluetooth
- nearby devices

Release recommendation:

- Inspect the generated Android manifest from the production build before submission.
- If an unexpected dangerous permission appears, block it in Expo config before shipping.

## iOS review

Based on the current feature set, the app should not need iOS usage description strings for:

- camera
- microphone
- photo library
- location
- contacts
- calendars

Release recommendation:

- Inspect the final iOS build settings and privacy manifest output before App Store submission.
- Confirm App Store Connect privacy answers match the production binary and third-party SDK set.

## Clipboard note

Clipboard copying is user-triggered and does not require a platform permission prompt in the current feature set.

## Submission summary

Working recommendation for this release:

- No sensitive runtime permission access is intentionally used by the app.
- Privacy disclosures should focus on local storage, clipboard copy on demand, and no backend collection.
