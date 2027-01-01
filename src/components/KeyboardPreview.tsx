import { Pressable, StyleSheet, Text, View } from 'react-native';

import type { KeyboardLayout, KeyDefinition } from '@/core/types';
import type { ThemeTokens } from '@/theme/tokens';

type Props = {
  layout: KeyboardLayout;
  theme: ThemeTokens;
  height: number;
  onKeyPress: (key: KeyDefinition) => void;
};

export function KeyboardPreview({ layout, theme, height, onKeyPress }: Props) {
  return (
    <View
      style={[
        styles.keyboard,
        { height, backgroundColor: theme.background, borderColor: theme.border },
      ]}
    >
      {layout.rows.map((row) => (
        <View key={row.map((key) => key.id).join('-')} style={styles.row}>
          {row.map((key) => (
            <Pressable
              key={key.id}
              onPress={() => onKeyPress(key)}
              style={({ pressed }) => [
                styles.key,
                {
                  flex: key.flex ?? 1,
                  backgroundColor: theme.key,
                  borderColor: theme.border,
                  opacity: pressed ? 0.7 : 1,
                },
              ]}
            >
              <Text style={[styles.label, { color: theme.keyText }]}>{key.label}</Text>
            </Pressable>
          ))}
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  keyboard: {
    borderWidth: 1,
    borderRadius: 16,
    padding: 8,
    gap: 6,
    justifyContent: 'space-between',
  },
  row: {
    flexDirection: 'row',
    gap: 4,
    flex: 1,
  },
  key: {
    borderWidth: 1,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 36,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
  },
});
