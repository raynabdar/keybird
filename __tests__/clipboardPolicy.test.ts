import { looksSensitive, upsertClipboardHistory } from '@/core/clipboardPolicy';

describe('clipboardPolicy', () => {
  it('rejects sensitive-looking clips', () => {
    expect(looksSensitive('my password is hunter2')).toBe(true);
    expect(looksSensitive('482911')).toBe(true);
    expect(looksSensitive('meet at 5')).toBe(false);
  });

  it('deduplicates and keeps newest first', () => {
    const first = upsertClipboardHistory([], 'hello', 1);
    const second = upsertClipboardHistory(first, 'world', 2);
    const third = upsertClipboardHistory(second, 'hello', 3);
    expect(third.map((item) => item.text)).toEqual(['hello', 'world']);
  });
});
