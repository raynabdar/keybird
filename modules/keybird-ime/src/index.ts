import { requireOptionalNativeModule } from 'expo-modules-core';
import { Platform } from 'react-native';

type NativeImeModule = {
  isEnabled(): Promise<boolean>;
  openSettings(): Promise<void>;
  showPicker(): Promise<void>;
};

const nativeModule = requireOptionalNativeModule<NativeImeModule>('KeybirdIme');

export async function getImeStatus() {
  if (Platform.OS !== 'android') {
    return {
      platform: Platform.OS === 'ios' ? ('ios' as const) : ('unknown' as const),
      available: false,
      enabled: false,
      reason:
        Platform.OS === 'ios'
          ? 'iOS keyboard extension is not implemented yet.'
          : 'IME APIs are Android-first.',
    };
  }

  if (!nativeModule) {
    return {
      platform: 'android' as const,
      available: false,
      enabled: false,
      reason: 'Install a development or preview build to load the Keybird IME module.',
    };
  }

  const enabled = await nativeModule.isEnabled();
  return {
    platform: 'android' as const,
    available: true,
    enabled,
    reason: enabled
      ? 'Keybird is enabled as an Android input method.'
      : 'Keybird is installed but not enabled yet. Open system keyboard settings.',
  };
}

export async function openImeSettings(): Promise<void> {
  await nativeModule?.openSettings();
}

export async function showImePicker(): Promise<void> {
  await nativeModule?.showPicker();
}
