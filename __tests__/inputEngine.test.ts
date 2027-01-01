import { applyKeyAction, createEngineState, selectedText } from '@/core/inputEngine';
import { DEFAULT_SETTINGS } from '@/core/settings';

describe('inputEngine', () => {
  it('inserts characters and supports undo', () => {
    let state = createEngineState();
    state = applyKeyAction(state, { type: 'char', value: 'h' }, DEFAULT_SETTINGS);
    state = applyKeyAction(state, { type: 'char', value: 'i' }, DEFAULT_SETTINGS);
    expect(state.text).toBe('hi');

    state = applyKeyAction(state, { type: 'shortcut', id: 'undo' }, DEFAULT_SETTINGS);
    expect(state.text).toBe('h');
  });

  it('deletes the current selection', () => {
    let state = createEngineState('keybird');
    state = applyKeyAction(state, { type: 'shortcut', id: 'selectAll' }, DEFAULT_SETTINGS);
    expect(selectedText(state)).toBe('keybird');
    state = applyKeyAction(state, { type: 'backspace' }, DEFAULT_SETTINGS);
    expect(state.text).toBe('');
  });

  it('transliterates Latin keys when Bangla mode is on', () => {
    let state = createEngineState();
    state = applyKeyAction(
      state,
      { type: 'char', value: 'k' },
      { language: 'bn-Latn', transliterationEnabled: true },
    );
    expect(state.text).toBe('ক');
  });
});
