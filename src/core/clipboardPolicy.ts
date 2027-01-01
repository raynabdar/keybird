import type { ClipboardItem } from '@/core/types';

const SENSITIVE_PATTERN = /(password|passwd|otp|one[- ]time|cvv|ssn|secret|api[_-]?key|token)/i;

export const CLIPBOARD_HISTORY_LIMIT = 50;

export function looksSensitive(text: string): boolean {
  const trimmed = text.trim();
  if (trimmed.length === 0) {
    return true;
  }
  if (SENSITIVE_PATTERN.test(trimmed)) {
    return true;
  }
  // Digit-only secrets such as PINs or OTPs.
  if (/^\d{4,8}$/.test(trimmed)) {
    return true;
  }
  return false;
}

export function createClipboardItem(text: string, now = Date.now()): ClipboardItem {
  return {
    id: `${now}-${Math.random().toString(36).slice(2, 8)}`,
    text,
    createdAt: now,
    pinned: false,
  };
}

export function upsertClipboardHistory(
  history: ClipboardItem[],
  text: string,
  now = Date.now(),
): ClipboardItem[] {
  if (looksSensitive(text)) {
    return history;
  }

  const withoutDuplicate = history.filter((item) => item.text !== text);
  const next = [createClipboardItem(text, now), ...withoutDuplicate];
  const pinned = next.filter((item) => item.pinned);
  const unpinned = next.filter((item) => !item.pinned);
  return [...pinned, ...unpinned].slice(0, CLIPBOARD_HISTORY_LIMIT);
}

export function togglePinned(history: ClipboardItem[], id: string): ClipboardItem[] {
  return history.map((item) => (item.id === id ? { ...item, pinned: !item.pinned } : item));
}
