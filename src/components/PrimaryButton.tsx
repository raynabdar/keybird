import { Pressable, StyleSheet, Text } from 'react-native';

import type { ThemeTokens } from '@/theme/tokens';

type Props = {
  label: string;
  onPress: () => void;
  theme: ThemeTokens;
};

export function PrimaryButton({ label, onPress, theme }: Props) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        { backgroundColor: theme.accent, opacity: pressed ? 0.85 : 1 },
      ]}
    >
      <Text style={styles.label}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 16,
    alignItems: 'center',
  },
  label: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 16,
  },
});
