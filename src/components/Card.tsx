import type { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';

import type { ThemeTokens } from '@/theme/tokens';

export function Card({ theme, children }: { theme: ThemeTokens; children: ReactNode }) {
  return (
    <View style={[styles.card, { backgroundColor: theme.surface, borderColor: theme.border }]}>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderWidth: 1,
    borderRadius: 16,
    padding: 16,
    gap: 8,
  },
});
