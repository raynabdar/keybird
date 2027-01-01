import { maybeTransliterate } from '@/core/transliteration';
import type { EditorSnapshot, KeyAction, KeybirdSettings, ShortcutId } from '@/core/types';

export type EngineState = EditorSnapshot & {
  undoStack: EditorSnapshot[];
  redoStack: EditorSnapshot[];
  shifted: boolean;
};

const MAX_HISTORY = 100;

export function createEngineState(text = ''): EngineState {
  return {
    text,
    selectionStart: text.length,
    selectionEnd: text.length,
    undoStack: [],
    redoStack: [],
    shifted: false,
  };
}

function snapshot(state: EngineState): EditorSnapshot {
  return {
    text: state.text,
    selectionStart: state.selectionStart,
    selectionEnd: state.selectionEnd,
  };
}

function pushHistory(state: EngineState): EngineState {
  const undoStack = [...state.undoStack, snapshot(state)].slice(-MAX_HISTORY);
  return { ...state, undoStack, redoStack: [] };
}

function replaceSelection(state: EngineState, insertion: string): EngineState {
  const start = Math.min(state.selectionStart, state.selectionEnd);
  const end = Math.max(state.selectionStart, state.selectionEnd);
  const text = `${state.text.slice(0, start)}${insertion}${state.text.slice(end)}`;
  const cursor = start + insertion.length;
  return { ...state, text, selectionStart: cursor, selectionEnd: cursor };
}

function deleteBackward(state: EngineState): EngineState {
  const start = Math.min(state.selectionStart, state.selectionEnd);
  const end = Math.max(state.selectionStart, state.selectionEnd);
  if (start !== end) {
    return replaceSelection(state, '');
  }
  if (start === 0) {
    return state;
  }
  const text = `${state.text.slice(0, start - 1)}${state.text.slice(start)}`;
  return { ...state, text, selectionStart: start - 1, selectionEnd: start - 1 };
}

function moveCursor(state: EngineState, delta: number): EngineState {
  const next = Math.max(0, Math.min(state.text.length, state.selectionEnd + delta));
  return { ...state, selectionStart: next, selectionEnd: next };
}

function applyShortcut(state: EngineState, id: ShortcutId, clipboardText: string): EngineState {
  switch (id) {
    case 'undo': {
      const previous = state.undoStack.at(-1);
      if (!previous) {
        return state;
      }
      return {
        ...state,
        ...previous,
        undoStack: state.undoStack.slice(0, -1),
        redoStack: [...state.redoStack, snapshot(state)],
      };
    }
    case 'redo': {
      const next = state.redoStack.at(-1);
      if (!next) {
        return state;
      }
      return {
        ...state,
        ...next,
        redoStack: state.redoStack.slice(0, -1),
        undoStack: [...state.undoStack, snapshot(state)],
      };
    }
    case 'selectAll':
      return { ...state, selectionStart: 0, selectionEnd: state.text.length };
    case 'cursorLeft':
      return moveCursor(state, -1);
    case 'cursorRight':
      return moveCursor(state, 1);
    case 'paste':
      return clipboardText ? replaceSelection(pushHistory(state), clipboardText) : state;
    case 'copy':
      return state;
    default:
      return state;
  }
}

export function applyKeyAction(
  state: EngineState,
  action: KeyAction,
  settings: Pick<KeybirdSettings, 'language' | 'transliterationEnabled'>,
  clipboardText = '',
): EngineState {
  switch (action.type) {
    case 'char': {
      const value = maybeTransliterate(
        action.value,
        settings.transliterationEnabled,
        settings.language,
      );
      const next = replaceSelection(pushHistory(state), value);
      return { ...next, shifted: false };
    }
    case 'space':
      return replaceSelection(pushHistory(state), ' ');
    case 'enter':
      return replaceSelection(pushHistory(state), '\n');
    case 'backspace':
      return deleteBackward(pushHistory(state));
    case 'shift':
      return { ...state, shifted: !state.shifted };
    case 'shortcut':
      return applyShortcut(state, action.id, clipboardText);
    case 'layer':
    case 'language':
      return state;
    default:
      return state;
  }
}

export function selectedText(state: EngineState): string {
  const start = Math.min(state.selectionStart, state.selectionEnd);
  const end = Math.max(state.selectionStart, state.selectionEnd);
  return state.text.slice(start, end);
}
