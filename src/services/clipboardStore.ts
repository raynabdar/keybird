import { togglePinned, upsertClipboardHistory } from '@/core/clipboardPolicy';
import type { ClipboardItem } from '@/core/types';
import { readJson, STORAGE_KEYS, writeJson } from '@/services/storage';

export async function loadClipboardHistory(): Promise<ClipboardItem[]> {
  return readJson<ClipboardItem[]>(STORAGE_KEYS.clipboard, []);
}

export async function saveClipboardHistory(history: ClipboardItem[]): Promise<void> {
  await writeJson(STORAGE_KEYS.clipboard, history);
}

export async function rememberClipboardText(text: string): Promise<ClipboardItem[]> {
  const history = await loadClipboardHistory();
  const next = upsertClipboardHistory(history, text);
  await saveClipboardHistory(next);
  return next;
}

export async function pinClipboardItem(id: string): Promise<ClipboardItem[]> {
  const history = await loadClipboardHistory();
  const next = togglePinned(history, id);
  await saveClipboardHistory(next);
  return next;
}

export async function clearClipboardHistory(): Promise<void> {
  await saveClipboardHistory([]);
}
