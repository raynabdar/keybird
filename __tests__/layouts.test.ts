import { applyShift, getLayout } from '@/core/layouts';
import { clampKeyboardHeight, mergeSettings } from '@/core/settings';

describe('layouts and settings', () => {
  it('returns a QWERTY letter layout', () => {
    const layout = getLayout('en', 'letters');
    expect(layout.rows[0]?.map((key) => key.label).join('')).toBe('qwertyuiop');
  });

  it('uppercases letters when shifted', () => {
    const layout = applyShift(getLayout('en', 'letters'), true);
    expect(layout.rows[0]?.[0]?.label).toBe('Q');
  });

  it('clamps keyboard height', () => {
    expect(clampKeyboardHeight(10)).toBe(220);
    expect(mergeSettings({ keyboardHeight: 999 }).keyboardHeight).toBe(360);
  });
});
