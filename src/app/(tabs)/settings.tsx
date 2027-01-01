import { Switch, Text, View } from 'react-native';

import { Card } from '@/components/Card';
import { PrimaryButton } from '@/components/PrimaryButton';
import { Screen } from '@/components/Screen';
import { LANGUAGE_LABELS } from '@/core/layouts';
import { KEYBOARD_HEIGHT_MAX, KEYBOARD_HEIGHT_MIN } from '@/core/settings';
import type { ThemeId } from '@/core/types';
import { useSettings } from '@/hooks/useSettings';
import { THEMES } from '@/theme/tokens';

const THEME_IDS: ThemeId[] = ['warm', 'light', 'dark'];

export default function SettingsScreen() {
  const { settings, updateSettings } = useSettings();
  const theme = THEMES[settings.theme];

  return (
    <Screen title="Settings" subtitle="Stored locally. Nothing here is uploaded." theme={theme}>
      <Card theme={theme}>
        <Text style={{ color: theme.text, fontWeight: '700' }}>Language</Text>
        <Text style={{ color: theme.muted }}>{LANGUAGE_LABELS[settings.language]}</Text>
        <PrimaryButton
          label="Switch language"
          theme={theme}
          onPress={() =>
            void updateSettings({ language: settings.language === 'en' ? 'bn-Latn' : 'en' })
          }
        />
      </Card>
      <Card theme={theme}>
        <Text style={{ color: theme.text, fontWeight: '700' }}>Theme</Text>
        <View style={{ gap: 8 }}>
          {THEME_IDS.map((id) => (
            <PrimaryButton
              key={id}
              label={id}
              theme={theme}
              onPress={() => void updateSettings({ theme: id })}
            />
          ))}
        </View>
      </Card>
      <Card theme={theme}>
        <Text style={{ color: theme.text, fontWeight: '700' }}>
          Keyboard height ({settings.keyboardHeight})
        </Text>
        <PrimaryButton
          label="Shorter"
          theme={theme}
          onPress={() => void updateSettings({ keyboardHeight: settings.keyboardHeight - 16 })}
        />
        <PrimaryButton
          label="Taller"
          theme={theme}
          onPress={() => void updateSettings({ keyboardHeight: settings.keyboardHeight + 16 })}
        />
        <Text style={{ color: theme.muted }}>
          Range {KEYBOARD_HEIGHT_MIN}–{KEYBOARD_HEIGHT_MAX}
        </Text>
      </Card>
      <Card theme={theme}>
        <SettingSwitch
          label="Haptics"
          value={settings.hapticsEnabled}
          onValueChange={(hapticsEnabled) => void updateSettings({ hapticsEnabled })}
          color={theme.text}
        />
        <SettingSwitch
          label="Clipboard history"
          value={settings.clipboardHistoryEnabled}
          onValueChange={(clipboardHistoryEnabled) =>
            void updateSettings({ clipboardHistoryEnabled })
          }
          color={theme.text}
        />
        <SettingSwitch
          label="Bangla transliteration"
          value={settings.transliterationEnabled}
          onValueChange={(transliterationEnabled) =>
            void updateSettings({ transliterationEnabled })
          }
          color={theme.text}
        />
      </Card>
    </Screen>
  );
}

function SettingSwitch({
  label,
  value,
  onValueChange,
  color,
}: {
  label: string;
  value: boolean;
  onValueChange: (value: boolean) => void;
  color: string;
}) {
  return (
    <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
      <Text style={{ color }}>{label}</Text>
      <Switch value={value} onValueChange={onValueChange} />
    </View>
  );
}
