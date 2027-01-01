# Keybird architecture

## What exists today

The original repository contained only product docs, the GPL-3.0 license, and the logo. This architecture adds a working companion app, a shared typing engine, and a native Android IME skeleton. There was no prior One or Kotlin app to preserve.

## System context

```
Other Android apps
        │  text field focus
        ▼
Keybird IME  (native Android service)
        │  reads/writes local settings + clipboard
        ▼
On-device storage  ◄────  Keybird companion app (Expo)
                              │
                              ├── onboarding / enable IME
                              ├── typing lab (shared engine)
                              ├── clipboard manager
                              └── settings / languages / themes
```

iOS later replaces the IME box with a Custom Keyboard Extension. The companion app and `src/core` stay.

## Modules

| Module        | Path                        | Responsibility                                                            |
| ------------- | --------------------------- | ------------------------------------------------------------------------- |
| Routes        | `src/app`                   | Expo Router screens only                                                  |
| UI            | `src/components`            | Reusable presentational pieces                                            |
| Core engine   | `src/core`                  | Layouts, input engine, transliteration, clipboard policy, settings schema |
| State         | `src/state`                 | Settings store                                                            |
| Hooks         | `src/hooks`                 | Screen-facing state                                                       |
| Services      | `src/services`              | Persistence                                                               |
| Native gate   | `src/native`                | Platform checks around the IME module                                     |
| IME module    | `modules/keybird-ime`       | Android service + JS API; iOS stub                                        |
| Config plugin | `plugins/withKeybirdIme.js` | Declares the IME service at prebuild                                      |
| iOS notes     | `native/ios`                | Placeholder until the extension exists                                    |

## Data flow

1. User changes a setting in the companion app.
2. `settingsStore` writes AsyncStorage.
3. Typing lab reads settings and renders `getLayout()`.
4. Key presses go through `applyKeyAction()` (insert, delete, undo, transliteration).
5. Clipboard saves go through `clipboardPolicy` so sensitive-looking strings are dropped.
6. After a native rebuild, the Android IME is enabled from system settings. The IME currently types with a native QWERTY `KeyboardView`. Next step: feed it the same layout/settings data the typing lab uses.

No network hop exists in the MVP path.

## Folder structure

```
.
├── AGENTS.md
├── app.json
├── eas.json
├── docs/
├── src/
│   ├── app/                 # routes
│   ├── components/
│   ├── core/                # platform-agnostic engine
│   ├── hooks/
│   ├── native/              # Platform.OS gates
│   ├── services/
│   ├── state/
│   └── theme/
├── modules/keybird-ime/
│   ├── android/             # IME + Expo module
│   ├── ios/                 # stub
│   └── src/                 # JS API
├── plugins/
├── native/ios/              # iOS shipping notes
├── __tests__/
└── legacy/                  # recovered old prototypes, if any
```

Generated `/android` and `/ios` folders are not committed. Change native behavior in the module and config plugin.

## Platform rules

- Shared TypeScript must not import Android-only or iOS-only APIs.
- `Platform.OS` checks belong in `src/native`, `src/app` only when rendering a platform message, or native modules.
- Android IME code lives in Kotlin under `modules/keybird-ime/android`.
- iOS keyboard code will live in a Swift extension, not in Expo Router screens.
- Never log keystrokes, editor text, or clipboard contents.

## Privacy

Typing, clipboard history, and settings stay on device. The IME must ignore password fields for clipboard capture and learning. Network is off unless the user later downloads a language pack.
