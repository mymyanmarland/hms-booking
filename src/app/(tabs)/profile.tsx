import { Redirect, useRouter } from 'expo-router';
import { SymbolView } from 'expo-symbols';
import { useState } from 'react';
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Avatar } from '@/components/profile/Avatar';
import { MembershipBadge, type MembershipTier } from '@/components/profile/MembershipBadge';
import { SettingsRow } from '@/components/profile/SettingsRow';
import {
  BottomTabInset,
  Colors,
  MaxContentWidth,
  ProfilePalette,
  Radii,
  Shadows,
  Spacing,
} from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { useLocaleFont, useLocaleFontBold } from '@/hooks/use-locale-font';
import { useAuthContext } from '@/lib/auth/provider';
import {
  LOCALE_LABELS,
  SUPPORTED_LOCALES,
  useLocale,
} from '@/lib/i18n/I18nProvider';
import type { Locale, TranslationKey } from '@/lib/i18n/types';

// ─── Sub-components ──────────────────────────────────────────────────────────

interface LocalizedProps {
  textKey: TranslationKey;
  bold?: boolean;
  numberOfLines?: number;
}

function Localized({ textKey, bold = false, numberOfLines }: LocalizedProps) {
  const { t } = useLocale();
  const font = bold ? useLocaleFontBold() : useLocaleFont();
  return (
    <Text
      numberOfLines={numberOfLines}
      style={font.isMyanmar ? { fontFamily: font.fontFamily } : undefined}>
      {t(textKey)}
    </Text>
  );
}

type TabId = 'personal' | 'account' | 'notifications';

interface TabProps {
  id: TabId;
  labelKey: TranslationKey;
  icon: Parameters<typeof SymbolView>[0]['name'];
  active: boolean;
  onPress: (id: TabId) => void;
}

function Tab({ id, labelKey, icon, active, onPress }: TabProps) {
  return (
    <Pressable
      onPress={() => onPress(id)}
      style={[styles.tab, active && styles.tabActive]}>
      <SymbolView
        tintColor={active ? '#FFFFFF' : ProfilePalette.light.iconFg}
        name={icon}
        size={14}
      />
      <Text
        style={[
          styles.tabLabel,
          { color: active ? '#FFFFFF' : ProfilePalette.light.iconFg },
        ]}>
        <Localized textKey={labelKey} bold={active} />
      </Text>
    </Pressable>
  );
}

interface StatCardProps {
  label: string;
  value: string;
}

function StatCard({ label, value }: StatCardProps) {
  return (
    <View style={[styles.statCard, Shadows.card]}>
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}

// ─── Constants ────────────────────────────────────────────────────────────────

const CURRENT_TIER: MembershipTier = 'platinum';

const PLACEHOLDER_STATS = {
  bookings: '12',
  nights: '47',
  rewards: '3,240',
} as const;

// ─── Screen ──────────────────────────────────────────────────────────────────

export default function ProfileScreen() {
  const { user, isLoading, signOut } = useAuthContext();
  const { locale, setLocale, t, isMyanmar } = useLocale();
  const theme = useTheme();
  const router = useRouter();
  const myanmarFont = useLocaleFont();
  const [activeTab, setActiveTab] = useState<TabId>('personal');
  const [loggingOut, setLoggingOut] = useState(false);

  if (isLoading) {
    return (
      <View style={[styles.loadingContainer, { backgroundColor: Colors.light.background }]}>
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

  function handleEditProfile() {
    // TODO: route to /profile/edit
  }

  function handleNotifications() {
    // TODO: route to /profile/notifications
  }

  function handlePaymentMethods() {
    // TODO: route to /profile/payment-methods
  }

  function handleHelpSupport() {
    // TODO: route to /help
  }

  const myanmarStyle = isMyanmar ? { fontFamily: myanmarFont.fontFamily } : undefined;

  return (
    <SafeAreaView
      style={[styles.safeArea, { backgroundColor: Colors.light.background }]}
      edges={['top']}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        {/* ── Page header ── */}
        <View style={styles.pageHeader}>
          <Text style={styles.pageTitle}>
            <Localized textKey="profile.title" bold />
          </Text>
        </View>

        {/* ── Hero profile card ── */}
        <View style={[styles.heroCard, Shadows.card]}>
          {/* Avatar */}
          <View style={styles.avatarWrap}>
            <Avatar name={user.name} email={user.email} size={80} />
          </View>

          {/* Info */}
          <View style={styles.heroInfo}>
            <View style={styles.nameRow}>
              <Text
                style={[styles.userName, myanmarStyle]}
                numberOfLines={1}>
                {isNameFallback ? t('profile.noName') : displayName}
              </Text>
              <MembershipBadge
                tier={CURRENT_TIER}
                label={t('profile.tierPlatinum')}
                style={styles.tierBadge}
              />
            </View>

            <Text
              style={[styles.userEmail, { color: theme.textSecondary }]}
              numberOfLines={1}>
              {user.email}
            </Text>

            <Pressable
              onPress={handleEditProfile}
              style={({ pressed }) => [
                styles.editButton,
                pressed && styles.editButtonPressed,
              ]}>
              <SymbolView
                tintColor={ProfilePalette.light.accent}
                name={{ ios: 'pencil', android: 'edit', web: 'edit' }}
                size={14}
              />
              <Text style={[styles.editButtonText, { color: ProfilePalette.light.accent }]}>
                <Localized textKey="profile.editProfile" bold />
              </Text>
            </Pressable>
          </View>
        </View>

        {/* ── Stats row ── */}
        <View style={styles.statsRow}>
          <StatCard label={t('profile.statsBookings')} value={PLACEHOLDER_STATS.bookings} />
          <StatCard label={t('profile.statsNights')} value={PLACEHOLDER_STATS.nights} />
          <StatCard label={t('profile.statsRewards')} value={PLACEHOLDER_STATS.rewards} />
        </View>

        {/* ── Tab bar ── */}
        <View style={styles.tabBar}>
          <Tab
            id="personal"
            labelKey="profile.tabPersonal"
            icon={{ ios: 'person.fill', android: 'person', web: 'person' }}
            active={activeTab === 'personal'}
            onPress={setActiveTab}
          />
          <Tab
            id="account"
            labelKey="profile.tabAccount"
            icon={{ ios: 'lock.fill', android: 'lock', web: 'lock' }}
            active={activeTab === 'account'}
            onPress={setActiveTab}
          />
          <Tab
            id="notifications"
            labelKey="profile.tabNotifications"
            icon={{ ios: 'bell.fill', android: 'notifications', web: 'notifications' }}
            active={activeTab === 'notifications'}
            onPress={setActiveTab}
          />
        </View>

        {/* ── Tab content ── */}
        <View style={styles.tabContent}>
          {/* Personal tab */}
          {activeTab === 'personal' && (
            <>
              {/* Language section */}
              <View style={[styles.card, Shadows.card]}>
                <View style={styles.cardHeader}>
                  <SymbolView
                    tintColor={ProfilePalette.light.iconFg}
                    name={{ ios: 'globe', android: 'language', web: 'language' }}
                    size={16}
                  />
                  <Text style={styles.cardTitle}>
                    <Localized textKey="profile.language" bold />
                  </Text>
                </View>
                <Text style={[styles.cardHint, { color: theme.textSecondary }]}>
                  <Localized textKey="profile.languageHint" />
                </Text>

                <View style={styles.languageList}>
                  {SUPPORTED_LOCALES.map((code) => {
                    const isActive = code === locale;
                    const labelKey: TranslationKey =
                      code === 'en' ? 'profile.languageEnglish' : 'profile.languageMyanmar';
                    return (
                      <Pressable
                        key={code}
                        onPress={() => handleLocaleChange(code)}
                        style={({ pressed }) => [
                          styles.languageRow,
                          isActive && { backgroundColor: ProfilePalette.light.chipBg },
                          pressed && styles.languageRowPressed,
                        ]}>
                        <View style={styles.languageText}>
                          <Text
                            style={[styles.languageName, myanmarStyle]}
                            numberOfLines={1}>
                            {LOCALE_LABELS[code]}
                          </Text>
                          <Text
                            style={[styles.languageSub, { color: theme.textSecondary }]}
                            numberOfLines={1}>
                            <Localized textKey={labelKey} />
                          </Text>
                        </View>
                        {isActive ? (
                          <SymbolView
                            tintColor={ProfilePalette.light.accent}
                            name={{ ios: 'checkmark', android: 'check', web: 'check' }}
                            size={18}
                          />
                        ) : (
                          <View style={styles.languageDot} />
                        )}
                      </Pressable>
                    );
                  })}
                </View>
              </View>

              {/* Preferences section */}
              <View style={[styles.card, Shadows.card]}>
                <View style={styles.cardHeader}>
                  <SymbolView
                    tintColor={ProfilePalette.light.iconFg}
                    name={{ ios: 'slider.horizontal.3', android: 'tune', web: 'tune' }}
                    size={16}
                  />
                  <Text style={styles.cardTitle}>
                    <Localized textKey="profile.preferences" bold />
                  </Text>
                </View>

                <View style={styles.settingsList}>
                  <SettingsRow
                    icon={{ ios: 'person.crop.circle', android: 'person', web: 'person' }}
                    titleKey="profile.editProfile"
                    onPress={handleEditProfile}
                  />
                  <View style={styles.rowDivider} />
                  <SettingsRow
                    icon={{ ios: 'bell', android: 'notifications', web: 'notifications' }}
                    titleKey="profile.notifications"
                    onPress={handleNotifications}
                  />
                  <View style={styles.rowDivider} />
                  <SettingsRow
                    icon={{ ios: 'creditcard', android: 'credit_card', web: 'credit_card' }}
                    titleKey="profile.paymentMethods"
                    onPress={handlePaymentMethods}
                  />
                  <View style={styles.rowDivider} />
                  <SettingsRow
                    icon={{ ios: 'questionmark.circle', android: 'help', web: 'help' }}
                    titleKey="profile.helpSupport"
                    onPress={handleHelpSupport}
                  />
                </View>
              </View>
            </>
          )}

          {/* Account tab */}
          {activeTab === 'account' && (
            <View style={[styles.card, Shadows.card]}>
              <View style={styles.cardHeader}>
                <SymbolView
                  tintColor={ProfilePalette.light.iconFg}
                  name={{ ios: 'lock.fill', android: 'lock', web: 'lock' }}
                  size={16}
                />
                <Text style={styles.cardTitle}>
                  <Localized textKey="profile.tabAccount" bold />
                </Text>
              </View>

              <View style={styles.settingsList}>
                <SettingsRow
                  icon={{ ios: 'key', android: 'key', web: 'key' }}
                  titleKey="profile.changePassword"
                  onPress={() => {}}
                />
                <View style={styles.rowDivider} />
                <SettingsRow
                  icon={{ ios: 'laptopcomputer', android: 'devices', web: 'devices' }}
                  titleKey="profile.connectedDevices"
                  subtitleKey="profile.connectedDevicesSub"
                  trailing="chevron"
                  onPress={() => {}}
                />
                <View style={styles.rowDivider} />
                <SettingsRow
                  icon={{ ios: 'trash', android: 'delete', web: 'delete' }}
                  titleKey="profile.deleteAccount"
                  destructive
                  onPress={() => {}}
                />
              </View>
            </View>
          )}

          {/* Notifications tab */}
          {activeTab === 'notifications' && (
            <View style={[styles.card, Shadows.card]}>
              <View style={styles.cardHeader}>
                <SymbolView
                  tintColor={ProfilePalette.light.iconFg}
                  name={{ ios: 'bell.fill', android: 'notifications', web: 'notifications' }}
                  size={16}
                />
                <Text style={styles.cardTitle}>
                  <Localized textKey="profile.tabNotifications" bold />
                </Text>
              </View>

              <View style={styles.settingsList}>
                <SettingsRow
                  icon={{ ios: 'envelope', android: 'email', web: 'email' }}
                  titleKey="profile.emailNotifications"
                  trailing="switch"
                />
                <View style={styles.rowDivider} />
                <SettingsRow
                  icon={{ ios: 'message', android: 'chat', web: 'chat' }}
                  titleKey="profile.smsNotifications"
                  trailing="switch"
                />
                <View style={styles.rowDivider} />
                <SettingsRow
                  icon={{ ios: 'bell.badge', android: 'notifications_active', web: 'notifications_active' }}
                  titleKey="profile.pushNotifications"
                  trailing="switch"
                />
              </View>
            </View>
          )}
        </View>

        {/* ── Logout ── */}
        <Pressable
          onPress={handleLogout}
          disabled={loggingOut}
          style={({ pressed }) => [
            styles.logoutButton,
            pressed && !loggingOut && styles.logoutButtonPressed,
          ]}>
          {loggingOut ? (
            <View style={styles.logoutRow}>
              <ActivityIndicator color={ProfilePalette.light.logoutText} />
              <Text style={[styles.logoutText, myanmarStyle]}>
                <Localized textKey="profile.loggingOut" bold />
              </Text>
            </View>
          ) : (
            <View style={styles.logoutRow}>
              <SymbolView
                tintColor={ProfilePalette.light.logoutText}
                name={{ ios: 'rectangle.portrait.and.arrow.right', android: 'logout', web: 'logout' }}
                size={18}
              />
              <Text style={[styles.logoutText, myanmarStyle]}>
                <Localized textKey="profile.logout" bold />
              </Text>
            </View>
          )}
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

// ─── Styles ─────────────────────────────────────────────────────────────────

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: BottomTabInset + Spacing.four,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  pageHeader: {
    paddingHorizontal: Spacing.four,
    paddingTop: Spacing.three,
    paddingBottom: Spacing.two,
  },
  pageTitle: {
    fontSize: 28,
    fontWeight: '800',
    color: '#0F172A',
    letterSpacing: -0.5,
  },

  // Hero card
  heroCard: {
    marginHorizontal: Spacing.four,
    borderRadius: Radii.xl,
    backgroundColor: '#FFFFFF',
    padding: Spacing.four,
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: Spacing.three,
  },
  avatarWrap: {
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 12,
    elevation: 4,
  },
  heroInfo: {
    flex: 1,
    gap: 4,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
    flexWrap: 'wrap',
  },
  userName: {
    fontSize: 20,
    fontWeight: '700',
    color: '#0F172A',
    letterSpacing: -0.3,
    flexShrink: 1,
  },
  tierBadge: {
    // tight spacing so badge sits next to name
  },
  userEmail: {
    fontSize: 13,
    fontWeight: '500',
  },
  editButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: Spacing.two,
    alignSelf: 'flex-start',
    paddingHorizontal: Spacing.two,
    paddingVertical: Spacing.one,
    borderRadius: Radii.sm,
    backgroundColor: ProfilePalette.light.chipBg,
  },
  editButtonPressed: {
    opacity: 0.75,
  },
  editButtonText: {
    fontSize: 13,
    fontWeight: '700',
    letterSpacing: 0.1,
  },

  // Stats
  statsRow: {
    flexDirection: 'row',
    gap: Spacing.two,
    marginHorizontal: Spacing.four,
    marginTop: Spacing.three,
  },
  statCard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: Radii.lg,
    paddingVertical: Spacing.three,
    paddingHorizontal: Spacing.two,
    alignItems: 'center',
    gap: 4,
  },
  statValue: {
    fontSize: 22,
    fontWeight: '800',
    color: ProfilePalette.light.accent,
    letterSpacing: -0.3,
  },
  statLabel: {
    fontSize: 10,
    fontWeight: '600',
    color: '#64748B',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },

  // Tab bar
  tabBar: {
    flexDirection: 'row',
    gap: Spacing.one,
    marginHorizontal: Spacing.four,
    marginTop: Spacing.four,
    backgroundColor: '#F1F5F9',
    borderRadius: Radii.lg,
    padding: 4,
  },
  tab: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 10,
    paddingHorizontal: Spacing.two,
    borderRadius: Radii.md,
  },
  tabActive: {
    backgroundColor: ProfilePalette.light.accent,
  },
  tabLabel: {
    fontSize: 13,
    fontWeight: '600',
  },

  // Tab content
  tabContent: {
    marginHorizontal: Spacing.four,
    marginTop: Spacing.three,
    gap: Spacing.three,
  },

  // Card (shadcn-style)
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: Radii.xl,
    padding: Spacing.three,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
    marginBottom: Spacing.two,
  },
  cardTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#0F172A',
    letterSpacing: 0.1,
  },
  cardHint: {
    fontSize: 13,
    lineHeight: 18,
    marginBottom: Spacing.two,
    paddingLeft: 28, // align with card title (icon width 16 + gap 8 + text)
  },

  // Language list
  languageList: {
    gap: 0,
  },
  languageRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: Spacing.three,
    paddingHorizontal: Spacing.two,
    borderRadius: Radii.md,
    minHeight: 56,
    gap: Spacing.three,
  },
  languageRowPressed: {
    opacity: 0.75,
  },
  languageText: {
    flex: 1,
    gap: 2,
  },
  languageName: {
    fontSize: 15,
    fontWeight: '600',
    color: '#0F172A',
  },
  languageSub: {
    fontSize: 12,
    fontWeight: '500',
  },
  languageDot: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 1.5,
    borderColor: '#CBD5E1',
  },

  // Settings list
  settingsList: {
    gap: 0,
  },
  rowDivider: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: 'rgba(15,23,42,0.06)',
    marginHorizontal: Spacing.two,
  },

  // Logout
  logoutButton: {
    marginHorizontal: Spacing.four,
    marginTop: Spacing.four,
    backgroundColor: ProfilePalette.light.logoutTint,
    borderRadius: Radii.lg,
    borderWidth: 1,
    borderColor: 'rgba(185,28,28,0.20)',
    paddingVertical: Spacing.three,
    paddingHorizontal: Spacing.four,
  },
  logoutButtonPressed: {
    opacity: 0.75,
  },
  logoutRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.two,
    minHeight: 24,
  },
  logoutText: {
    fontSize: 15,
    fontWeight: '700',
    color: ProfilePalette.light.logoutText,
    letterSpacing: 0.2,
  },
});
