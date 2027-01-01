import * as Clipboard from 'expo-clipboard';
import { Pressable, Text } from 'react-native';

import { Card } from '@/components/Card';
import { PrimaryButton } from '@/components/PrimaryButton';
import { Screen } from '@/components/Screen';
import { useClipboardHistory } from '@/hooks/useClipboardHistory';
import { useSettings } from '@/hooks/useSettings';
import { THEMES } from '@/theme/tokens';

export default function ClipboardScreen() {
  const { settings } = useSettings();
  const theme = THEMES[settings.theme];
  const clipboard = useClipboardHistory();

  return (
    <Screen
      title="Clipboard"
      subtitle="History stays on this device. Sensitive-looking values are not stored."
      theme={theme}
    >
      <PrimaryButton
        label="Save current clipboard"
        theme={theme}
        onPress={() => {
          void Clipboard.getStringAsync().then((text) => clipboard.remember(text));
        }}
      />
      <PrimaryButton label="Clear history" theme={theme} onPress={() => void clipboard.clear()} />
      {clipboard.items.length === 0 ? (
        <Card theme={theme}>
          <Text style={{ color: theme.muted }}>No saved clips yet.</Text>
        </Card>
      ) : (
        clipboard.items.map((item) => (
          <Card key={item.id} theme={theme}>
            <Text style={{ color: theme.text }}>{item.text}</Text>
            <Pressable onPress={() => void clipboard.pin(item.id)}>
              <Text style={{ color: theme.accent }}>{item.pinned ? 'Unpin' : 'Pin snippet'}</Text>
            </Pressable>
          </Card>
        ))
      )}
    </Screen>
  );
}
