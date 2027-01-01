# Keybird tech stack

## Product constraint

Keybird is a **system keyboard**: an Android input method (IME) now, and an iOS Custom Keyboard Extension later. It is also a companion app for onboarding, settings, clipboard, and language tools.

A system keyboard is a native OS feature. Expo, One, and other UI frameworks can build the companion app. They cannot, by themselves, become the keyboard that appears in WhatsApp, Chrome, or Messages. Android requires an `InputMethodService`. iOS requires a separate keyboard extension with tight memory and API limits.

That is why the stack is hybrid: native where the OS requires it, shared TypeScript everywhere else.

## Chosen stack

| Layer                       | Choice                                                                            | Why                                                                                                      |
| --------------------------- | --------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| Companion app               | Expo SDK 58, React Native 0.88, Expo Router                                       | Production-ready Android builds, one TypeScript codebase, iOS later with the same screens                |
| Language                    | TypeScript strict                                                                 | Shared layouts, editing, clipboard policy, settings                                                      |
| Keyboard engine UI (system) | Native Android `InputMethodService` + `KeyboardView` now; custom native view next | Keyboards must be fast and light. RN-in-IME is too new and heavy for the default path                    |
| Native bridge               | Local Expo module `modules/keybird-ime`                                           | Android implementation now; iOS Swift stub with the same JS API                                          |
| Shared logic                | `src/core` TypeScript                                                             | Layouts, transliteration, undo/redo, clipboard policy reused by the typing lab and later by native hosts |
| Local data                  | AsyncStorage for settings and clipboard MVP                                       | Lean and offline. Move clipboard to `expo-sqlite` when history grows                                     |
| Backend / auth              | None for MVP                                                                      | Privacy-first and cheap. No accounts required to type                                                    |
| Optional later network      | Language-pack CDN only                                                            | Download dictionaries; never upload typed text                                                           |
| Lint / format               | Biome                                                                             | One fast tool for lint + format                                                                          |
| Tests                       | Jest + `jest-expo`                                                                | Unit-test the engine without a device                                                                    |
| CI                          | GitHub Actions                                                                    | lint, typecheck, test on every PR                                                                        |
| Android delivery            | EAS Build preview APK, production AAB, Play internal track                        | No Apple account needed. Sideload APK while Play listing is prepared                                     |
| iOS delivery                | Placeholder config only                                                           | Bundle id reserved; shipping script disabled until an Apple Developer account exists                     |

Package id: `me.raynabdar.keybird`.

## Why not the alternatives

### Keep One (`onestack.dev`)

One is interesting for universal React apps. As of the current One status page, web is stable, iOS is mostly stable, and **Android is still Developing**. Keybird's first ship target is Android. One also has no first-class IME host, so a Kotlin `InputMethodService` would still be required. The public Keybird repo never contained One application code, so there is nothing to migrate.

### Expo / React Native only

The companion app fits Expo well. A JS-only app cannot register as a system keyboard. Shipping Expo without a native IME would produce a settings demo, not Keybird.

### `react-native-keyboard-bridge`

This library can host React Native inside an Android IME and an iOS keyboard extension. It is promising for a later experiment, but it is 0.2.x, lightly used, and still unverified against iOS extension memory limits. Keybird's README already requires a native keyboard engine for speed and reliability. Revisit the library only after the native IME types reliably.

### Pure Kotlin + Jetpack Compose

This matches the original README table and is the right choice for the **IME**. Using Kotlin for the companion app as well would make iOS a second UI rewrite. The user constraint is Android now, iOS later, with shared code wherever the product does not require native APIs.

### Flutter

Same IME limitation as Expo, with a smaller keyboard-native ecosystem and no existing Keybird Dart code.

### Kotlin Multiplatform for all shared logic

KMP is a good later option if the IME must run layout/transliteration off the JS thread. For the MVP, TypeScript shared logic is enough for the companion app and typing lab. If profiling shows the IME needs the same engine in-process, port `src/core` to Kotlin/KMP rather than hosting a JS runtime in the keyboard.

## Android now / iOS later

1. **Now:** Expo companion app + Android IME module. EAS builds APK/AAB. Testers enable Keybird in system settings.
2. **Shared from day one:** layouts, settings schema, clipboard policy, shortcut model, TypeScript types.
3. **Later iOS:** same companion screens; add a keyboard extension; implement the `KeybirdIme` module methods in Swift; share settings through an App Group.
4. **Never:** put Android `Intent` or iOS `UITextDocumentProxy` calls in shared screens. Gate them in `src/native` and `modules/keybird-ime`.

iOS config is present in `app.json` (`bundleIdentifier`, display name) and disabled for shipping (`extra.iosShippingEnabled: false`, `npm run ios` exits).

## Cost notes

- Expo / EAS: free tier is enough for internal APKs. Production Play builds can stay on the free or low-cost EAS plan at first.
- Google Play developer account: required for internal testing distribution beyond sideload. One-time fee.
- Apple Developer account: deferred. No iOS spend until Android MVP is in testers' hands.
- Backend: $0 for MVP. Do not add Firebase, Supabase, or auth until a feature truly needs sync.
- CI: GitHub Actions free minutes on a public repo.
- Speech-to-text: prefer on-device Android `SpeechRecognizer` before any paid cloud API.

## Versions to keep aligned

- Node 22+
- Expo SDK 58 (`expo@~58.1.5`)
- React Native 0.88
- TypeScript strict
- Android package `me.raynabdar.keybird`
