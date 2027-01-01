import { useEffect, useState } from 'react';

import type { KeybirdSettings } from '@/core/types';
import {
  getSettings,
  hydrateSettings,
  subscribeSettings,
  updateSettings,
} from '@/state/settingsStore';

export function useSettings() {
  const [settings, setSettings] = useState<KeybirdSettings>(getSettings());
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const unsubscribe = subscribeSettings(setSettings);
    void hydrateSettings().finally(() => setReady(true));
    return unsubscribe;
  }, []);

  return {
    settings,
    ready,
    updateSettings,
  };
}
