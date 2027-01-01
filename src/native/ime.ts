import { Platform } from 'react-native';

export type ImeStatus = {
  platform: 'android' | 'ios' | 'web' | 'unknown';
  available: boolean;
  enabled: boolean;
  reason: string;
};

/**
 * Platform-gated IME bridge.
 * Android: native InputMethodService in modules/keybird-ime.
 * iOS: placeholder until a keyboard extension is added.
 */
export async function getImeStatus(): Promise<ImeStatus> {
  if (Platform.OS === 'android') {
    try {
      const native = await import('../../modules/keybird-ime/src');
      return native.getImeStatus();
    } catch {
      return {
        platform: 'android',
        available: false,
        enabled: false,
        reason: 'Native IME module is unavailable in this runtime. Use a development build.',
      };
    }
  }

  if (Platform.OS === 'ios') {
    return {
      platform: 'ios',
      available: false,
      enabled: false,
      reason: 'iOS keyboard extension is planned after the Android MVP.',
    };
  }

  return {
    platform: Platform.OS === 'web' ? 'web' : 'unknown',
    available: false,
    enabled: false,
    reason: 'System keyboards are available on Android first, then iOS.',
  };
}

export async function openImeSettings(): Promise<void> {
  if (Platform.OS !== 'android') {
    return;
  }
  const native = await import('../../modules/keybird-ime/src');
  await native.openImeSettings();
}

export async function showImePicker(): Promise<void> {
  if (Platform.OS !== 'android') {
    return;
  }
  const native = await import('../../modules/keybird-ime/src');
  await native.showImePicker();
}
