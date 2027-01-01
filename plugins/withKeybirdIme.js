const { withAndroidManifest, AndroidConfig } = require('expo/config-plugins');

/**
 * Ensures the Keybird IME service is visible after prebuild.
 * The service implementation lives in modules/keybird-ime.
 */
function withKeybirdIme(config) {
  return withAndroidManifest(config, (mod) => {
    const application = AndroidConfig.Manifest.getMainApplicationOrThrow(mod.modResults);
    application.service = application.service ?? [];

    const alreadyDeclared = application.service.some(
      (service) =>
        service.$?.['android:name'] === 'me.raynabdar.keybird.ime.KeybirdInputMethodService',
    );

    if (!alreadyDeclared) {
      application.service.push({
        $: {
          'android:name': 'me.raynabdar.keybird.ime.KeybirdInputMethodService',
          'android:exported': 'true',
          'android:label': 'Keybird',
          'android:permission': 'android.permission.BIND_INPUT_METHOD',
        },
        'intent-filter': [
          {
            action: [{ $: { 'android:name': 'android.view.InputMethod' } }],
          },
        ],
        'meta-data': [
          {
            $: {
              'android:name': 'android.view.im',
              'android:resource': '@xml/method',
            },
          },
        ],
      });
    }

    return mod;
  });
}

module.exports = withKeybirdIme;
