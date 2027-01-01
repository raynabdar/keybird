import { useEffect, useState } from 'react';
import { Text } from 'react-native';

import { Card } from '@/components/Card';
import { PrimaryButton } from '@/components/PrimaryButton';
import { Screen } from '@/components/Screen';
import { useSettings } from '@/hooks/useSettings';
import { getImeStatus, type ImeStatus, openImeSettings, showImePicker } from '@/native/ime';
import { THEMES } from '@/theme/tokens';

export default function HomeScreen() {
  const { settings } = useSettings();
  const theme = THEMES[settings.theme];
  const [status, setStatus] = useState<ImeStatus | null>(null);

  useEffect(() => {
    void getImeStatus().then(setStatus);
  }, []);

  return (
    <Screen
      title="Keybird"
      subtitle="A desktop-inspired keyboard for Android first. Type, recover, and reuse text without giving up privacy."
      theme={theme}
    >
      <Card theme={theme}>
        <Text style={{ color: theme.text, fontWeight: '700' }}>Keyboard status</Text>
        <Text style={{ color: theme.muted }}>
          {status?.reason ?? 'Checking whether Keybird can be enabled as a system keyboard…'}
        </Text>
        <PrimaryButton
          label="Enable Keybird"
          theme={theme}
          onPress={() => void openImeSettings()}
        />
        <PrimaryButton label="Switch keyboard" theme={theme} onPress={() => void showImePicker()} />
      </Card>
      <Card theme={theme}>
        <Text style={{ color: theme.text, fontWeight: '700' }}>MVP focus</Text>
        <Text style={{ color: theme.muted }}>
          Android system keyboard, English + Bangla typing lab, clipboard history, undo/redo, and
          local settings. iOS stays in config as a later milestone.
        </Text>
      </Card>
    </Screen>
  );
}
