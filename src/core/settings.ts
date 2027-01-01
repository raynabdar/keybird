import type { KeybirdSettings } from '@/core/types';

export const DEFAULT_SETTINGS: KeybirdSettings = {
  language: 'en',
  theme: 'warm',
  keyboardHeight: 280,
  hapticsEnabled: true,
  clipboardHistoryEnabled: true,
  transliterationEnabled: true,
};

export const KEYBOARD_HEIGHT_MIN = 220;
export const KEYBOARD_HEIGHT_MAX = 360;

export function clampKeyboardHeight(height: number): number {
  return Math.min(KEYBOARD_HEIGHT_MAX, Math.max(KEYBOARD_HEIGHT_MIN, Math.round(height)));
}

export function mergeSettings(
  partial: Partial<KeybirdSettings> | null | undefined,
): KeybirdSettings {
  return {
    ...DEFAULT_SETTINGS,
    ...partial,
    keyboardHeight: clampKeyboardHeight(partial?.keyboardHeight ?? DEFAULT_SETTINGS.keyboardHeight),
  };
}
