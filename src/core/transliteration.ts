/**
 * Tiny Avro-inspired Latin-to-Bangla map for the typing lab.
 * TODO: replace with a real phonetic engine and dictionary.
 */
const PHONETIC_MAP: Record<string, string> = {
  a: 'আ',
  b: 'ব',
  c: 'চ',
  d: 'দ',
  e: 'এ',
  g: 'গ',
  h: 'হ',
  i: 'ই',
  j: 'জ',
  k: 'ক',
  l: 'ল',
  m: 'ম',
  n: 'ন',
  o: 'ও',
  p: 'প',
  r: 'র',
  s: 'স',
  t: 'ত',
  u: 'উ',
  z: 'য',
};

export function transliterateLatinToBangla(input: string): string {
  return input
    .split('')
    .map((char) => PHONETIC_MAP[char.toLowerCase()] ?? char)
    .join('');
}

export function maybeTransliterate(char: string, enabled: boolean, language: string): string {
  if (!enabled || language !== 'bn-Latn' || char.length !== 1) {
    return char;
  }
  return PHONETIC_MAP[char.toLowerCase()] ?? char;
}
