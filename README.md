# Keybird — A limitless, desktop-inspired AI keyboard

<p align="center">
  <img src="./Keybird%20Logo%20on%20Warm%20Gradient.png" alt="Keybird Logo" width="100%" />
</p>

<p align="center">
  <strong>A better way to type on mobile.</strong>
  <br />
  An open-source keyboard built for speed, productivity, and freedom.
</p>

Android ships first. iOS comes later on the same shared TypeScript core.

## About

**Keybird** is an open-source mobile keyboard for people who want desktop-style control on a phone: fast typing, multilingual input, clipboard history, text recovery, and familiar editing shortcuts.

The system keyboard itself is native, because Android and iOS require an IME / keyboard extension. The companion app, settings, clipboard manager, and typing engine are shared TypeScript on Expo so iOS can reuse them later.

## Features

- Fast typing with a native Android input method
- English and Bangla (phonetic) typing lab
- Clipboard history and pinned snippets, stored locally
- Undo, redo, copy, paste, and cursor shortcuts in the typing lab
- Themes, keyboard height, and language switching
- Privacy-first, local storage, no account required

## Stack

See [`docs/TECH_STACK.md`](./docs/TECH_STACK.md). Short version:

- Companion app: Expo SDK 58 + Expo Router + TypeScript
- System keyboard: native Android `InputMethodService` in `modules/keybird-ime`
- Builds: EAS APK for testing, AAB for Play internal testing
- iOS: config reserved, shipping disabled

## Setup

Requirements: Node 22+, npm, and for device builds either Android Studio or an Expo account for EAS.

```bash
npm install
npm start
```

Then:

```bash
npm run android          # open on Android emulator/device
npm run lint
npm run typecheck
npm test
```

### Android preview build

```bash
npx eas-cli@latest login
npx eas-cli@latest build --platform android --profile preview
```

The preview profile produces an APK you can sideload. After install:

1. Open Keybird.
2. Enable Keybird in system keyboard settings.
3. Switch to Keybird and type in another app.

A development or preview build is required for the native IME. Expo Go can run the companion screens, but it cannot load the custom keyboard service.

### iOS

iOS is intentionally not a current ship target. `app.json` already contains the iOS bundle identifier. See [`native/ios/README.md`](./native/ios/README.md).

## Project docs

- [`docs/TECH_STACK.md`](./docs/TECH_STACK.md) — chosen stack and rejected alternatives
- [`docs/ARCHITECTURE.md`](./docs/ARCHITECTURE.md) — modules and data flow
- [`docs/ROADMAP.md`](./docs/ROADMAP.md) — milestones
- [`AGENTS.md`](./AGENTS.md) — instructions for coding agents

## Privacy

Keybird keeps typing, clipboard history, and settings on the device. Do not log keystrokes or clipboard contents. Password fields must not feed clipboard history or learning.

## Contributing

Open an issue before large changes. Follow `AGENTS.md`. Keep pull requests additive and covered by tests for engine logic.

## License

GPL-3.0. See [`LICENSE`](./LICENSE).

## Support

Keybird is built to make mobile typing more powerful, accessible, and open.

<p align="center">
  <a href="https://github.com/sponsors/raynabdar">
    <img src="https://img.shields.io/badge/Sponsor-Keybird-DB61A2?style=for-the-badge&logo=githubsponsors&logoColor=white" alt="Sponsor Keybird" />
  </a>
  <a href="https://ko-fi.com/raynabdar">
    <img src="https://img.shields.io/badge/Support%20on-Ko--fi-FF5E5B?style=for-the-badge&logo=ko-fi&logoColor=white" alt="Support on Ko-fi" />
  </a>
</p>
