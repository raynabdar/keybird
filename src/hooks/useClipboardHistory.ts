import { useCallback, useEffect, useState } from 'react';

import type { ClipboardItem } from '@/core/types';
import {
  clearClipboardHistory,
  loadClipboardHistory,
  pinClipboardItem,
  rememberClipboardText,
} from '@/services/clipboardStore';

export function useClipboardHistory() {
  const [items, setItems] = useState<ClipboardItem[]>([]);

  const refresh = useCallback(async () => {
    setItems(await loadClipboardHistory());
  }, []);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  return {
    items,
    refresh,
    remember: async (text: string) => setItems(await rememberClipboardText(text)),
    pin: async (id: string) => setItems(await pinClipboardItem(id)),
    clear: async () => {
      await clearClipboardHistory();
      setItems([]);
    },
  };
}
