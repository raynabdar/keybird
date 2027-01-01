import { useMemo, useState } from 'react';

import { applyKeyAction, createEngineState, type EngineState } from '@/core/inputEngine';
import { applyShift, getLayout } from '@/core/layouts';
import type { KeyAction, KeybirdSettings, KeyboardLayer } from '@/core/types';

export function useTypingSession(settings: KeybirdSettings) {
  const [layer, setLayer] = useState<KeyboardLayer>('letters');
  const [engine, setEngine] = useState<EngineState>(createEngineState());

  const layout = useMemo(
    () => applyShift(getLayout(settings.language, layer), engine.shifted),
    [engine.shifted, layer, settings.language],
  );

  function dispatch(action: KeyAction, clipboardText = '') {
    if (action.type === 'layer') {
      setLayer(action.layer);
      return;
    }
    setEngine((current) => applyKeyAction(current, action, settings, clipboardText));
  }

  return {
    engine,
    layout,
    layer,
    dispatch,
    setText: (text: string) => setEngine(createEngineState(text)),
  };
}
