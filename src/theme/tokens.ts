import type { ThemeId } from '@/core/types';

export type ThemeTokens = {
  background: string;
  surface: string;
  text: string;
  muted: string;
  accent: string;
  key: string;
  keyText: string;
  border: string;
};

export const THEMES: Record<ThemeId, ThemeTokens> = {
  warm: {
    background: '#F6E6D0',
    surface: '#FFF8EE',
    text: '#2B2118',
    muted: '#7A6554',
    accent: '#C46B2C',
    key: '#FFFFFF',
    keyText: '#2B2118',
    border: '#E2C8A8',
  },
  light: {
    background: '#F4F5F7',
    surface: '#FFFFFF',
    text: '#111827',
    muted: '#6B7280',
    accent: '#2563EB',
    key: '#FFFFFF',
    keyText: '#111827',
    border: '#E5E7EB',
  },
  dark: {
    background: '#121417',
    surface: '#1C1F24',
    text: '#F3F4F6',
    muted: '#9CA3AF',
    accent: '#F0B27A',
    key: '#2A2F36',
    keyText: '#F3F4F6',
    border: '#343A43',
  },
};
