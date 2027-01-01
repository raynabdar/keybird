export type LanguageId = 'en' | 'bn-Latn';

export type KeyboardLayer = 'letters' | 'symbols';

export type KeyAction =
  | { type: 'char'; value: string }
  | { type: 'backspace' }
  | { type: 'space' }
  | { type: 'enter' }
  | { type: 'shift' }
  | { type: 'layer'; layer: KeyboardLayer }
  | { type: 'language' }
  | { type: 'shortcut'; id: ShortcutId };

export type ShortcutId =
  'undo' | 'redo' | 'copy' | 'paste' | 'selectAll' | 'cursorLeft' | 'cursorRight';

export type KeyDefinition = {
  id: string;
  label: string;
  action: KeyAction;
  flex?: number;
};

export type KeyboardLayout = {
  id: string;
  language: LanguageId;
  layer: KeyboardLayer;
  rows: KeyDefinition[][];
};

export type EditorSnapshot = {
  text: string;
  selectionStart: number;
  selectionEnd: number;
};

export type ClipboardItem = {
  id: string;
  text: string;
  createdAt: number;
  pinned: boolean;
};

export type ThemeId = 'warm' | 'dark' | 'light';

export type KeybirdSettings = {
  language: LanguageId;
  theme: ThemeId;
  keyboardHeight: number;
  hapticsEnabled: boolean;
  clipboardHistoryEnabled: boolean;
  transliterationEnabled: boolean;
};
