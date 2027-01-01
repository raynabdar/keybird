# iOS placeholder

iOS shipping is disabled until the Android MVP is on Play internal testing.

When iOS starts:

1. Keep `ios.bundleIdentifier` = `me.raynabdar.keybird` in `app.json`.
2. Add a Custom Keyboard Extension target. Apple requires a separate extension; the companion app cannot type system-wide by itself.
3. Implement the same IME bridge methods as `modules/keybird-ime`.
4. Share settings through an App Group. Do not request Full Access unless a feature truly needs it.
5. Re-enable the `ios` script in `package.json` only after an Apple Developer account exists.

Generated `ios/` and `android/` folders stay out of git. Native behavior belongs in config plugins and `modules/`.
