import type { ShortcutId } from '@/core/types';

export const DESKTOP_SHORTCUTS: { id: ShortcutId; label: string; keys: string }[] = [
  { id: 'undo', label: 'Undo', keys: 'Ctrl+Z' },
  { id: 'redo', label: 'Redo', keys: 'Ctrl+Y' },
  { id: 'copy', label: 'Copy', keys: 'Ctrl+C' },
  { id: 'paste', label: 'Paste', keys: 'Ctrl+V' },
  { id: 'selectAll', label: 'Select all', keys: 'Ctrl+A' },
  { id: 'cursorLeft', label: 'Cursor left', keys: '←' },
  { id: 'cursorRight', label: 'Cursor right', keys: '→' },
];
