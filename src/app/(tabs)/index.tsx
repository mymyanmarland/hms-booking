import { Redirect } from 'expo-router';
import * as Device from 'expo-device';
import { Platform, Pressable, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AnimatedIcon } from '@/components/animated-icon';
import { HintRow } from '@/components/hint-row';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { WebBadge } from '@/components/web-badge';
import { BottomTabInset, MaxContentWidth, Spacing } from '@/constants/theme';
import { useAuthContext } from '@/lib/auth/provider';
import { useLocale } from '@/lib/i18n/I18nProvider';

function getDevMenuHint(t: ReturnType<typeof useLocale>['t']) {
  if (Platform.OS === 'web') {
    return <ThemedText type="small">{t('home.devToolsWebHint')}</ThemedText>;
  }
  if (Device.isDevice) {
    return (
      <ThemedText type="small">
        {t('home.devToolsDeviceHint')} <ThemedText type="code">m</ThemedText> in terminal
      </ThemedText>
    );
  }
  const shortcut = Platform.OS === 'android' ? 'cmd+m (or ctrl+m)' : 'cmd+d';
  return (
    <ThemedText type="small">
      {t('home.devToolsSimulatorHint')} <ThemedText type="code">{shortcut}</ThemedText>
    </ThemedText>
  );
}

export default function HomeScreen() {
  const { user, isLoading, signOut } = useAuthContext();
  const { t } = useLocale();

  if (isLoading) {
    return (
      <ThemedView style={styles.loadingContainer}>
        <ThemedText type="default" style={styles.loadingText}>
          {t('home.connecting')}
        </ThemedText>
      </ThemedView>
    );
  }

  if (!user) {
    return <Redirect href="/login" />;
  }

  return (
    <ThemedView style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.signedInRow}>
          <ThemedText type="small">
            {t('profile.signedInAs')} {user.email}
          </ThemedText>
          <Pressable
            onPress={() => {
              void signOut();
            }}
            hitSlop={Spacing.two}>
            {({ pressed }) => (
              <ThemedText type="linkPrimary" style={pressed && styles.linkPressed}>
                {t('profile.logout')}
              </ThemedText>
            )}
          </Pressable>
        </View>

        <ThemedView style={styles.heroSection}>
          <AnimatedIcon />
          <ThemedText type="title" style={styles.title}>
            {t('home.title')}
          </ThemedText>
        </ThemedView>

        <ThemedText type="code" style={styles.code}>
          {t('home.subtitle')}
        </ThemedText>

        <ThemedView type="backgroundElement" style={styles.stepContainer}>
          <HintRow
            title={t('home.welcome')}
            hint={
              <ThemedText type="code">
                {user.name || user.email || t('home.welcomeFallback')}
              </ThemedText>
            }
          />
          <HintRow title={t('home.devTools')} hint={getDevMenuHint(t)} />
          <HintRow
            title={t('home.freshStart')}
            hint={<ThemedText type="code">npm run reset-project</ThemedText>}
          />
        </ThemedView>

        {Platform.OS === 'web' && <WebBadge />}
      </SafeAreaView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    flexDirection: 'row',
  },
  safeArea: {
    flex: 1,
    paddingHorizontal: Spacing.four,
    alignItems: 'center',
    gap: Spacing.three,
    paddingBottom: BottomTabInset + Spacing.three,
    maxWidth: MaxContentWidth,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    textAlign: 'center',
  },
  signedInRow: {
    flexDirection: 'row',
    alignSelf: 'stretch',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.two,
    paddingTop: Spacing.two,
  },
  linkPressed: {
    opacity: 0.6,
  },
  heroSection: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
    paddingHorizontal: Spacing.four,
    gap: Spacing.four,
  },
  title: {
    textAlign: 'center',
  },
  code: {
    textTransform: 'uppercase',
  },
  stepContainer: {
    gap: Spacing.three,
    alignSelf: 'stretch',
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.four,
    borderRadius: Spacing.four,
  },
});
