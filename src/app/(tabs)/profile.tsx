import { Redirect, useRouter } from 'expo-router';
import { useState, type ReactNode } from 'react';
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  type TextProps,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { SymbolView } from 'expo-symbols';

import { BottomTabInset, MaxContentWidth, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { useLocaleFont, useLocaleFontBold } from '@/hooks/use-locale-font';
import { useAuthContext } from '@/lib/auth/provider';
import { LOCALE_LABELS, SUPPORTED_LOCALES, useLocale } from '@/lib/i18n/I18nProvider';
import type { Locale, TranslationKey } from '@/lib/i18n/types';

interface LocalizedProps {
  textKey: TranslationKey;
  bold?: boolean;
  style?: TextProps['style'];
  numberOfLines?: number;
}

function Localized({ textKey, bold = false, style, numberOfLines }: LocalizedProps) {
  const { t } = useLocale();
  const font = bold ? useLocaleFontBold() : useLocaleFont();
  return (
    <Text
      style={[style, font.isMyanmar ? { fontFamily: font.fontFamily } : null]}
      numberOfLines={numberOfLines}>
      {t(textKey)}
    </Text>
  );
}

function CheckIcon({ visible, color }: { visible: boolean; color: string }) {
  if (!visible) return null;
  return (
    <SymbolView
      tintColor={color}
      name={{ ios: 'checkmark', android: 'check', web: 'check' }}
      size={18}
    />
  );
}

export default function ProfileScreen() {
  const { user, isLoading, signOut } = useAuthContext();
  const { locale, setLocale, t, isMyanmar } = useLocale();
  const theme = useTheme();
  const router = useRouter();
  const myanmarFont = useLocaleFont();
  const [loggingOut, setLoggingOut] = useState(false);

  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator color={theme.text} />
      </View>
    );
  }

  if (!user) {
    return <Redirect href="/login" />;
  }

  const displayName = user.name?.trim() || user.email || t('profile.noName');
  const isNameFallback = !user.name?.trim();

  async function handleLogout() {
    setLoggingOut(true);
    try {
      await signOut();
      router.replace('/login');
    } finally {
      setLoggingOut(false);
    }
  }

  function handleLocaleChange(next: Locale) {
    if (next === locale) return;
    void setLocale(next);
  }

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        <View style={styles.container}>
          <Localized
            textKey="profile.title"
            bold
            style={styles.headerTitle}
          />

          {/* Account card */}
          <View style={[styles.card, { backgroundColor: theme.backgroundElement }]}>
            <Localized
              textKey="profile.account"
              style={[styles.cardLabel, { color: theme.textSecondary }]}
            />
            <Localized
              textKey={isNameFallback ? 'profile.noName' : displayName as TranslationKey}
              bold
              style={[
                styles.accountName,
                isMyanmar ? { fontFamily: myanmarFont.fontFamily } : null,
              ]}
            />
            <Localized
              textKey="profile.signedInAs"
              style={[styles.cardMeta, { color: theme.textSecondary }]}
            />
            <Text style={[styles.accountEmail, { color: theme.text }]} numberOfLines={1}>
              {user.email}
            </Text>
          </View>

          {/* Language card */}
          <View style={[styles.card, { backgroundColor: theme.backgroundElement }]}>
            <Localized
              textKey="profile.language"
              bold
              style={styles.cardSectionTitle}
            />
            <Localized
              textKey="profile.languageHint"
              style={[styles.cardHint, { color: theme.textSecondary }]}
            />

            <View style={styles.localeList}>
              {SUPPORTED_LOCALES.map((code) => {
                const isActive = code === locale;
                const labelKey: TranslationKey =
                  code === 'en' ? 'profile.languageEnglish' : 'profile.languageMyanmar';
                return (
                  <Pressable
                    key={code}
                    onPress={() => handleLocaleChange(code)}
                    style={({ pressed }) => [
                      styles.localeRow,
                      pressed && styles.pressed,
                      isActive && {
                        backgroundColor: theme.backgroundSelected,
                        borderColor: theme.text,
                      },
                    ]}
                    android_ripple={{ color: theme.backgroundSelected }}
                    accessibilityRole="button"
                    accessibilityState={{ selected: isActive }}>
                    <View style={styles.localeRowText}>
                      <Text
                        style={[
                          styles.localeNative,
                          code === 'my' && isMyanmar
                            ? { fontFamily: myanmarFont.fontFamily }
                            : null,
                        ]}>
                        {LOCALE_LABELS[code]}
                      </Text>
                      <Localized
                        textKey={labelKey}
                        style={[
                          styles.localeSubtitle,
                          { color: theme.textSecondary },
                        ]}
                      />
                    </View>
                    <CheckIcon visible={isActive} color={theme.text} />
                  </Pressable>
                );
              })}
            </View>
          </View>

          {/* Logout button */}
          <Pressable
            onPress={handleLogout}
            disabled={loggingOut}
            style={({ pressed }) => [
              styles.logoutButton,
              pressed && styles.logoutPressed,
              loggingOut && styles.logoutDisabled,
            ]}
            accessibilityRole="button">
            {loggingOut ? (
              <ActivityIndicator color="#FFFFFF" />
            ) : (
              <Localized
                textKey="profile.logout"
                bold
                style={styles.logoutText}
              />
            )}
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  scrollContent: {
    paddingBottom: BottomTabInset + Spacing.six,
  },
  container: {
    flex: 1,
    width: '100%',
    maxWidth: MaxContentWidth,
    alignSelf: 'center',
    paddingHorizontal: Spacing.four,
    paddingTop: Spacing.four,
    gap: Spacing.four,
  },
  headerTitle: {
    fontSize: 28,
    lineHeight: 34,
    fontWeight: '700',
    color: '#111827',
    marginBottom: Spacing.two,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
  },
  card: {
    borderRadius: Spacing.four,
    padding: Spacing.four,
    gap: Spacing.one,
  },
  cardLabel: {
    fontSize: 13,
    lineHeight: 18,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  accountName: {
    fontSize: 22,
    lineHeight: 28,
    fontWeight: '700',
    marginTop: Spacing.one,
  },
  cardMeta: {
    fontSize: 13,
    lineHeight: 18,
    fontWeight: '500',
    marginTop: Spacing.two,
  },
  accountEmail: {
    fontSize: 15,
    lineHeight: 22,
    fontWeight: '500',
  },
  cardSectionTitle: {
    fontSize: 16,
    lineHeight: 22,
    fontWeight: '700',
  },
  cardHint: {
    fontSize: 13,
    lineHeight: 18,
    marginBottom: Spacing.two,
  },
  localeList: {
    gap: Spacing.two,
    marginTop: Spacing.one,
  },
  localeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: Spacing.three,
    paddingHorizontal: Spacing.three,
    borderRadius: Spacing.three,
    borderWidth: 1,
    borderColor: 'transparent',
    backgroundColor: '#FFFFFF',
    minHeight: 56,
  },
  pressed: {
    opacity: 0.7,
  },
  localeRowText: {
    flex: 1,
    gap: 2,
  },
  localeNative: {
    fontSize: 16,
    lineHeight: 22,
    fontWeight: '600',
    color: '#111827',
  },
  localeSubtitle: {
    fontSize: 13,
    lineHeight: 18,
    fontWeight: '500',
  },
  logoutButton: {
    marginTop: Spacing.three,
    backgroundColor: '#B91C1C',
    paddingVertical: Spacing.three,
    borderRadius: Spacing.three,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 48,
  },
  logoutPressed: {
    opacity: 0.85,
  },
  logoutDisabled: {
    opacity: 0.6,
  },
  logoutText: {
    color: '#FFFFFF',
    fontSize: 15,
    lineHeight: 20,
    fontWeight: '700',
  },
});

// Re-export `useLocale` indirectly to keep tree-shaking honest in this file.
// (Expo Router treats the default export as the screen.)
void (null as unknown as ReactNode);
