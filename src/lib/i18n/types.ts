export type Locale = 'en' | 'my';

export const DEFAULT_LOCALE: Locale = 'en';

export const SUPPORTED_LOCALES: ReadonlyArray<Locale> = ['en', 'my'];

export const LOCALE_LABELS: Record<Locale, string> = {
  en: 'English',
  my: 'မြန်မာ',
};

export type TranslationKey =
  // Tab labels
  | 'tab.home'
  | 'tab.profile'
  // Profile screen
  | 'profile.title'
  | 'profile.account'
  | 'profile.signedInAs'
  | 'profile.noName'
  | 'profile.language'
  | 'profile.languageHint'
  | 'profile.languageEnglish'
  | 'profile.languageMyanmar'
  | 'profile.logout'
  | 'profile.loggingOut'
  | 'profile.editProfile'
  | 'profile.notifications'
  | 'profile.paymentMethods'
  | 'profile.helpSupport'
  | 'profile.memberTier'
  | 'profile.statsBookings'
  | 'profile.statsNights'
  | 'profile.statsRewards'
  | 'profile.tierPlatinum'
  | 'profile.signedInBadge'
  | 'profile.preferences'
  | 'profile.accountSection'
  | 'profile.tabPersonal'
  | 'profile.tabAccount'
  | 'profile.tabNotifications'
  | 'profile.changePassword'
  | 'profile.connectedDevices'
  | 'profile.connectedDevicesSub'
  | 'profile.deleteAccount'
  | 'profile.emailNotifications'
  | 'profile.smsNotifications'
  | 'profile.pushNotifications'
  // Home screen
  | 'home.title'
  | 'home.subtitle'
  | 'home.welcome'
  | 'home.welcomeFallback'
  | 'home.devTools'
  | 'home.freshStart'
  | 'home.devToolsWebHint'
  | 'home.devToolsDeviceHint'
  | 'home.devToolsSimulatorHint'
  | 'home.connecting'
  // Auth screen
  | 'auth.brand'
  | 'auth.welcomeBack'
  | 'auth.loginSubtitle'
  | 'auth.enterCode'
  | 'auth.confirmViaEmail'
  | 'auth.email'
  | 'auth.password'
  | 'auth.confirmPassword'
  | 'auth.show'
  | 'auth.hide'
  | 'auth.forgotPassword'
  | 'auth.sendCode'
  | 'auth.sending'
  | 'auth.sendResetCode'
  | 'auth.sendingReset'
  | 'auth.backToLogin'
  | 'auth.googleContinue'
  | 'auth.googleOpening'
  | 'auth.googleUnavailable'
  | 'auth.googleUnavailableShort'
  | 'auth.dontHaveAccount'
  | 'auth.signUp'
  | 'auth.registerTitle'
  | 'auth.registerSubtitle'
  | 'auth.verifyEmailTitle'
  | 'auth.codeSentTo'
  | 'auth.name'
  | 'auth.createAccount'
  | 'auth.haveAccount'
  | 'auth.signIn'
  | 'auth.forgotTitle'
  | 'auth.forgotSubtitle'
  | 'auth.forgotOtpTitle'
  | 'auth.forgotOtpSubtitle'
  | 'auth.unableCreateAccount'
  | 'auth.unableSendReset'
  | 'auth.invalidEmail'
  // Generic
  | 'common.cancel'
  | 'common.loading'
  | 'common.error';

export type Translations = Record<TranslationKey, string>;
