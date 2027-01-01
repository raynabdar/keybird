# Keybird roadmap

Android ships first. iOS starts after the Android MVP is in Play internal testing. Shared TypeScript and the IME bridge stay cross-platform the whole time.

## Milestone 0 — Scaffold (this change)

- Stack decision, architecture, agent instructions
- Expo companion app with typing lab, clipboard, settings
- Native Android IME skeleton that can commit Latin characters
- CI: lint, typecheck, unit tests

## Milestone 1 — Android keyboard foundation

- Development/preview APK via EAS
- Enable Keybird in system settings and type in another app
- Shift, backspace repeat, symbols, enter/action keys
- Persist height, theme, and language for the IME process
- Manual test matrix: gesture nav, landscape, password fields

## Milestone 2 — MVP on Play internal testing

- English layout production quality
- Bangla phonetic typing beyond the demo map
- Clipboard history in the IME, with password-field exclusion
- Undo/redo and cursor keys where the editor allows
- Onboarding that walks through enable + switch
- Privacy copy in the Play listing
- Internal testing track, crash-free typing on at least two devices

## Milestone 3 — Productivity

- Saved snippets
- Desktop-style shortcut row
- Themes and one-handed / height controls
- On-device speech-to-text
- Language pack download without uploading typed text

## Milestone 4 — iOS

- Apple Developer account
- Companion app on iOS using the same Expo screens
- Custom Keyboard Extension
- App Group settings
- Feature matrix that respects missing iOS APIs (undo, surrounding text)

## Milestone 5 — Shared engine hardening

- If the IME cannot share the TypeScript engine cheaply, port `src/core` to Kotlin Multiplatform
- Keep the companion app on Expo
- Add instrumentation tests for the IME

## Out of scope until after MVP

- User accounts
- Cloud clipboard sync
- Paid themes
- Desktop clients
