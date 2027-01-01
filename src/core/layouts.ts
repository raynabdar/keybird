import type { KeyboardLayer, KeyboardLayout, KeyDefinition, LanguageId } from '@/core/types';

function charKey(value: string, label = value): KeyDefinition {
  return { id: `char-${value}`, label, action: { type: 'char', value } };
}

function letterRow(letters: string): KeyDefinition[] {
  return letters.split('').map((letter) => charKey(letter));
}

const BOTTOM_ROW: KeyDefinition[] = [
  { id: 'layer-symbols', label: '?123', action: { type: 'layer', layer: 'symbols' }, flex: 1.4 },
  { id: 'language', label: '🌐', action: { type: 'language' }, flex: 1.1 },
  { id: 'space', label: 'space', action: { type: 'space' }, flex: 4 },
  { id: 'enter', label: 'enter', action: { type: 'enter' }, flex: 1.6 },
];

const LETTER_LAYOUTS: Record<LanguageId, KeyboardLayout> = {
  en: {
    id: 'en-letters',
    language: 'en',
    layer: 'letters',
    rows: [
      letterRow('qwertyuiop'),
      letterRow('asdfghjkl'),
      [
        { id: 'shift', label: '⇧', action: { type: 'shift' }, flex: 1.4 },
        ...letterRow('zxcvbnm'),
        { id: 'backspace', label: '⌫', action: { type: 'backspace' }, flex: 1.4 },
      ],
      BOTTOM_ROW,
    ],
  },
  'bn-Latn': {
    id: 'bn-latn-letters',
    language: 'bn-Latn',
    layer: 'letters',
    rows: [
      letterRow('qwertyuiop'),
      letterRow('asdfghjkl'),
      [
        { id: 'shift', label: '⇧', action: { type: 'shift' }, flex: 1.4 },
        ...letterRow('zxcvbnm'),
        { id: 'backspace', label: '⌫', action: { type: 'backspace' }, flex: 1.4 },
      ],
      BOTTOM_ROW,
    ],
  },
};

const SYMBOL_LAYOUT: KeyboardLayout = {
  id: 'symbols',
  language: 'en',
  layer: 'symbols',
  rows: [
    letterRow('1234567890'),
    ['@', '#', '$', '%', '&', '-', '+', '(', ')'].map((value) => charKey(value)),
    [
      { id: 'layer-letters', label: 'ABC', action: { type: 'layer', layer: 'letters' }, flex: 1.4 },
      ...['*', '"', "'", ':', ';', '!', '?'].map((value) => charKey(value)),
      { id: 'backspace', label: '⌫', action: { type: 'backspace' }, flex: 1.4 },
    ],
    BOTTOM_ROW,
  ],
};

export function getLayout(language: LanguageId, layer: KeyboardLayer): KeyboardLayout {
  if (layer === 'symbols') {
    return { ...SYMBOL_LAYOUT, language };
  }
  return LETTER_LAYOUTS[language];
}

export function applyShift(layout: KeyboardLayout, shifted: boolean): KeyboardLayout {
  if (!shifted || layout.layer !== 'letters') {
    return layout;
  }

  return {
    ...layout,
    rows: layout.rows.map((row) =>
      row.map((key) => {
        if (key.action.type !== 'char' || key.action.value.length !== 1) {
          return key;
        }
        const upper = key.action.value.toUpperCase();
        return { ...key, label: upper, action: { type: 'char', value: upper } };
      }),
    ),
  };
}

export const LANGUAGE_LABELS: Record<LanguageId, string> = {
  en: 'English',
  'bn-Latn': 'Bangla (Avro-style)',
};
