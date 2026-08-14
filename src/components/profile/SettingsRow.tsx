import { SymbolView, type SymbolViewProps } from 'expo-symbols';
import { useState, type ReactNode } from 'react';
import { Pressable, StyleSheet, Switch, Text, View } from 'react-native';

import { ProfilePalette, Radii, Spacing } from '@/constants/theme';
import { useLocaleFont, useLocaleFontBold } from '@/hooks/use-locale-font';
import { useLocale } from '@/lib/i18n/I18nProvider';
import type { TranslationKey } from '@/lib/i18n/types';

type RowIconName = SymbolViewProps['name'];
type Trailing = 'chevron' | 'switch' | 'value';

interface SettingsRowProps {
  icon: RowIconName;
  titleKey: TranslationKey;
  subtitleKey?: TranslationKey;
  trailing?: Trailing;
  value?: string;
  destructive?: boolean;
  onPress?: () => void;
}

export function SettingsRow({
  icon,
  titleKey,
  subtitleKey,
  trailing = 'chevron',
  value,
  destructive = false,
  onPress,
}: SettingsRowProps) {
  const { t } = useLocale();
  const regularFont = useLocaleFont();
  const boldFont = useLocaleFontBold();
  const [pressed, setPressed] = useState(false);
  const [switchOn, setSwitchOn] = useState(false);

  const titleColor = destructive
    ? ProfilePalette.light.logoutText
    : ProfilePalette.light.badgeText;
  const iconColor = destructive
    ? ProfilePalette.light.logoutText
    : ProfilePalette.light.iconFg;
  const iconBg = destructive
    ? ProfilePalette.light.logoutTint
    : ProfilePalette.light.iconBg;

  const subtitleNode: ReactNode = subtitleKey ? (
    <Text
      style={[
        styles.subtitle,
        regularFont.isMyanmar ? { fontFamily: regularFont.fontFamily } : null,
      ]}
      numberOfLines={1}>
      {t(subtitleKey)}
    </Text>
  ) : null;

  const trailingNode: ReactNode = (() => {
    if (trailing === 'switch') {
      return (
        <Switch
          value={switchOn}
          onValueChange={setSwitchOn}
          trackColor={{ false: '#CBD5E1', true: ProfilePalette.light.accent }}
          thumbColor="#FFFFFF"
          ios_backgroundColor="#CBD5E1"
        />
      );
    }
    if (trailing === 'value' && value) {
      return (
        <Text
          style={[
            styles.value,
            { color: ProfilePalette.light.badgeText },
            regularFont.isMyanmar ? { fontFamily: regularFont.fontFamily } : null,
          ]}
          numberOfLines={1}>
          {value}
        </Text>
      );
    }
    return (
      <SymbolView
        tintColor={ProfilePalette.light.badgeText}
        name={{ ios: 'chevron.right', android: 'chevron_right', web: 'chevron_right' }}
        size={16}
      />
    );
  })();

  const row = (
    <View style={styles.rowInner}>
      <View
        style={[
          styles.iconCircle,
          { backgroundColor: iconBg },
        ]}>
        <SymbolView
          tintColor={iconColor}
          name={icon}
          size={18}
        />
      </View>
      <View style={styles.textColumn}>
        <Text
          style={[
            styles.title,
            { color: titleColor },
            boldFont.isMyanmar ? { fontFamily: boldFont.fontFamily } : null,
          ]}
          numberOfLines={1}>
          {t(titleKey)}
        </Text>
        {subtitleNode}
      </View>
      <View style={styles.trailing}>{trailingNode}</View>
    </View>
  );

  if (trailing === 'switch' || !onPress) {
    return <View style={styles.container}>{row}</View>;
  }

  return (
    <Pressable
      onPress={onPress}
      onPressIn={() => setPressed(true)}
      onPressOut={() => setPressed(false)}
      android_ripple={{ color: ProfilePalette.light.surfaceGlassBorder, borderless: false }}
      style={({ pressed: rnPressed }) => [
        styles.container,
        (pressed || rnPressed) && { opacity: 0.85 },
      ]}
      accessibilityRole="button"
      accessibilityState={{ expanded: false }}>
      {row}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    overflow: 'hidden',
  },
  rowInner: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: Spacing.three,
    paddingHorizontal: Spacing.three,
    gap: Spacing.three,
    minHeight: 60,
  },
  iconCircle: {
    width: 40,
    height: 40,
    borderRadius: Radii.pill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  textColumn: {
    flex: 1,
    gap: 2,
  },
  title: {
    fontSize: 15,
    lineHeight: 20,
    fontWeight: '700',
    letterSpacing: 0.2,
  },
  subtitle: {
    fontSize: 12,
    lineHeight: 16,
    fontWeight: '500',
    color: '#64748B',
  },
  value: {
    fontSize: 14,
    lineHeight: 18,
    fontWeight: '600',
    maxWidth: 140,
  },
  trailing: {
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: Spacing.two,
  },
});