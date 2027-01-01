# AGENTS.md — Keybird

You are building **Keybird**, Rayn Abdar's open-source mobile keyboard. Read this file before every task. Also read `docs/TECH_STACK.md`, `docs/ARCHITECTURE.md`, and `docs/ROADMAP.md`.

## Product summary

Keybird is a desktop-inspired keyboard for phones. It should make mobile typing faster and less restrictive: multilingual input, clipboard history, text recovery, and familiar editing shortcuts, without collecting what people type.

The product has two runtimes:

1. **System keyboard** — Android `InputMethodService` now; iOS Custom Keyboard Extension later. This is what appears in other apps.
2. **Companion app** — Expo Router app for onboarding, settings, clipboard, languages, and a typing lab.

The public repo started as README + license + logo. There was no previous One or Kotlin app in git.

## Goals

- Ship a usable Android keyboard through Play internal testing.
- Keep shared TypeScript ready for iOS.
- Stay local-first and cheap: no backend or auth for MVP.
- Prefer small, tested increments over large rewrites.

## Platform priority

1. **Android now.** Package id `me.raynabdar.keybird`.
2. **iOS later.** Bundle id is reserved in `app.json`. `extra.iosShippingEnabled` is `false`. `npm run ios` is disabled on purpose.
3. Keep `src/core`, components, hooks, and screens platform-agnostic.
4. Gate platform-specific code:
   - JS: `src/native/*` and `modules/keybird-ime/src`
   - Android native: `modules/keybird-ime/android`
   - iOS native: `modules/keybird-ime/ios` stub now; keyboard extension later
5. Do not add Android-only UI to shared screens. If a native API is required, add it to the IME module with a matching iOS method that can no-op until implemented.

## Stack and versions

- Node 22+
- Expo SDK 58 (`expo@~58.1.5`)
- React Native 0.88, React 19.3
- Expo Router (routes in `src/app`)
- TypeScript strict
- Biome for lint/format
- Jest + jest-expo
- AsyncStorage for local MVP data
- EAS Build for Android APK/AAB
- Native Android IME in Kotlin

Do not migrate the companion app to One, Flutter, or pure Compose unless Rayn explicitly changes the stack docs.

Expo APIs change every SDK. Before using an Expo or React Native API, check the SDK 58 docs (`https://docs.expo.dev/versions/v58.0.0/` or `npx @expo/agent-cli docs:search`).

## Folder conventions

- `src/app/` — routes only. No business logic.
- `src/components/` — reusable UI.
- `src/core/` — pure TypeScript engine. No React Native imports.
- `src/hooks/`, `src/state/`, `src/services/` — app state and persistence.
- `src/native/` — platform gates.
- `modules/keybird-ime/` — native IME bridge.
- `plugins/` — Expo config plugins.
- `__tests__/` — unit tests for core logic.
- `legacy/` — recovered old prototypes only. Never delete working recovered code.
- Do not commit generated `/android` or `/ios`. Use prebuild + config plugins.

Path alias: `@/` → `src/`.

## Coding standards

- TypeScript strict. No `any` unless isolating an untyped native payload, and then narrow immediately.
- Pure functions in `src/core` with unit tests.
- Screens stay thin: hooks + components.
- Prefer Expo modules already in the SDK.
- Install native/JS SDK packages with `npx expo install <pkg>` so versions match SDK 58.
- Keep functions small. Name things after keyboard concepts (`commit`, `layout`, `clipboard`), not generic `data`.
- User-facing copy should mention Android first when a feature is platform-limited.

## Commands

```bash
npm install
npm start                 # Metro
npm run android           # companion app on Android
npm run lint
npm run typecheck
npm test
npm run prebuild:android  # generate native Android project locally
npm run build:android:preview     # EAS APK
npm run build:android:production  # EAS AAB
```

Expo Go can preview companion screens. The system keyboard needs a development or preview build.

## How to add a feature

1. Read the roadmap and pick the next MVP item. Do not skip to iOS or cloud sync.
2. If the feature is editing, layout, language, or clipboard policy, implement it in `src/core` first and add a unit test.
3. Expose it through a hook or service.
4. Add or update a screen in `src/app`.
5. If the system keyboard must use it, extend `modules/keybird-ime` and keep the JS API platform-neutral.
6. Update docs if architecture or commands change.
7. Run lint, typecheck, and tests.
8. For IME behavior, verify on an Android emulator or device: enable Keybird, switch to it, type in another app.

## Definition of done

- Feature works on Android for the companion app, and on the IME if it is a typing feature.
- Shared code has no unguarded platform APIs.
- Unit tests cover new core logic.
- `npm run lint`, `npm run typecheck`, and `npm test` pass.
- No secrets, keystores, or `.env` files committed.
- No typed text or clipboard contents in logs.
- README/docs updated if setup or architecture changed.

## Testing rules

- Every change to `src/core` needs a Jest test.
- Do not snapshot entire screens unless a visual regression is the point.
- Mock AsyncStorage and native modules in unit tests; do not require a device for CI.
- IME changes need a manual Android check. Record the device/API level in the PR.
- CI must stay green: lint, typecheck, test.

## Do

- Keep the IME native and light.
- Reuse `src/core` from the typing lab so behavior stays consistent.
- Drop sensitive-looking clipboard values.
- Treat password fields as no-learning, no-clipboard-history.
- Keep iOS stubs compiling and documented.
- Preserve existing working code. Move obsolete experiments to `legacy/` instead of deleting them.

## Don't

- Don't put a JS runtime inside the IME unless a measured prototype beats native latency and memory.
- Don't add Firebase/Supabase/auth for MVP.
- Don't upload keystrokes, clipboard history, or analytics that include text.
- Don't enable iOS shipping or `npm run ios` until the Android MVP is in internal testing and an Apple account exists.
- Don't hand-edit generated `android/` or `ios/` folders.
- Don't use Expo Go as proof that the system keyboard works.
- Don't log secrets or personal text.

## Security and secrets

- `.env.example` is the only env file in git.
- Signing keys, Play service accounts, and EAS tokens stay in the secret store / EAS credentials, never in the repo.
- `app.json` `extra.eas.projectId` is a placeholder until `eas init` is run.
- Clipboard and IME code must fail closed: if unsure whether a field is sensitive, do not store it.

## Prioritized MVP backlog

1. Make the Android IME production-usable: shift, repeat backspace, symbols, editor actions, landscape.
2. Share settings (height, theme, language) with the IME process.
3. Replace the demo Bangla map with a real phonetic engine.
4. Clipboard panel inside the IME, excluding password fields.
5. Undo/redo and cursor movement through `InputConnection` where supported.
6. Onboarding that detects whether Keybird is enabled.
7. EAS preview APK and Play internal testing listing.
8. On-device speech-to-text.
9. Themes and snippet manager polish.
10. iOS companion app + keyboard extension.

Work top to bottom. If a task is blocked on Play or Apple accounts, continue with the next local Android item.
