import { DEFAULT_SETTINGS, mergeSettings } from '@/core/settings';
import type { KeybirdSettings } from '@/core/types';
import { readJson, STORAGE_KEYS, writeJson } from '@/services/storage';

type Listener = (settings: KeybirdSettings) => void;

let current: KeybirdSettings = DEFAULT_SETTINGS;
const listeners = new Set<Listener>();
let hydrated = false;

function emit() {
  for (const listener of listeners) {
    listener(current);
  }
}

export function getSettings(): KeybirdSettings {
  return current;
}

export function subscribeSettings(listener: Listener): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export async function hydrateSettings(): Promise<KeybirdSettings> {
  if (!hydrated) {
    const stored = await readJson<Partial<KeybirdSettings> | null>(STORAGE_KEYS.settings, null);
    current = mergeSettings(stored);
    hydrated = true;
    emit();
  }
  return current;
}

export async function updateSettings(partial: Partial<KeybirdSettings>): Promise<KeybirdSettings> {
  current = mergeSettings({ ...current, ...partial });
  await writeJson(STORAGE_KEYS.settings, current);
  emit();
  return current;
}
