import * as Clipboard from 'expo-clipboard';
import * as Haptics from 'expo-haptics';
import { useState } from 'react';
import { Text, TextInput, View } from 'react-native';

import { Card } from '@/components/Card';
import { KeyboardPreview } from '@/components/KeyboardPreview';
import { PrimaryButton } from '@/components/PrimaryButton';
import { Screen } from '@/components/Screen';
import { selectedText } from '@/core/inputEngine';
import { LANGUAGE_LABELS } from '@/core/layouts';
import { DESKTOP_SHORTCUTS } from '@/core/shortcuts';
import { useClipboardHistory } from '@/hooks/useClipboardHistory';
import { useSettings } from '@/hooks/useSettings';
import { useTypingSession } from '@/hooks/useTypingSession';
import { updateSettings } from '@/state/settingsStore';
import { THEMES } from '@/theme/tokens';

export default function TypeScreen() {
  const { settings } = useSettings();
  const theme = THEMES[settings.theme];
  const session = useTypingSession(settings);
  const clipboard = useClipboardHistory();
  const [clipboardText, setClipboardText] = useState('');

  async function handleShortcut(id: (typeof DESKTOP_SHORTCUTS)[number]['id']) {
    if (id === 'copy') {
      const value = selectedText(session.engine) || session.engine.text;
      await Clipboard.setStringAsync(value);
      if (settings.clipboardHistoryEnabled) {
        await clipboard.remember(value);
      }
      setClipboardText(value);
      return;
    }
    if (id === 'paste') {
      const value = await Clipboard.getStringAsync();
      setClipboardText(value);
      session.dispatch({ type: 'shortcut', id: 'paste' }, value);
      return;
    }
    session.dispatch({ type: 'shortcut', id });
  }

  return (
    <Screen
      title="Typing lab"
      subtitle="This in-app keyboard uses the same layout and editing engine the system IME will share."
      theme={theme}
    >
      <Card theme={theme}>
        <Text style={{ color: theme.muted }}>
          {LANGUAGE_LABELS[settings.language]} · {session.engine.text.length} chars
        </Text>
        <TextInput
          multiline
          value={session.engine.text}
          onChangeText={session.setText}
          placeholder="Type with the Keybird layout below"
          placeholderTextColor={theme.muted}
          style={{
            minHeight: 120,
            color: theme.text,
            textAlignVertical: 'top',
          }}
        />
      </Card>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
        {DESKTOP_SHORTCUTS.map((shortcut) => (
          <PrimaryButton
            key={shortcut.id}
            label={shortcut.keys}
            theme={theme}
            onPress={() => void handleShortcut(shortcut.id)}
          />
        ))}
      </View>
      <KeyboardPreview
        layout={session.layout}
        theme={theme}
        height={settings.keyboardHeight}
        onKeyPress={(key) => {
          if (settings.hapticsEnabled) {
            void Haptics.selectionAsync();
          }
          if (key.action.type === 'language') {
            const next = settings.language === 'en' ? 'bn-Latn' : 'en';
            void updateSettings({ language: next });
            return;
          }
          session.dispatch(key.action, clipboardText);
        }}
      />
    </Screen>
  );
}
