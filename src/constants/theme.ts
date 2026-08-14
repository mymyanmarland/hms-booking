/**
 * Below are the colors that are used in the app. The colors are defined in the light and dark mode.
 * There are many other ways to style your app. For example, [Nativewind](https://www.nativewind.dev/), [Tamagui](https://tamagui.dev/), [unistyles](https://reactnativeunistyles.vercel.app), etc.
 */

import '@/global.css';

import { Platform } from 'react-native';

export const Colors = {
  light: {
    text: '#000000',
    background: '#ffffff',
    backgroundElement: '#F0F0F3',
    backgroundSelected: '#E0E1E6',
    textSecondary: '#60646C',
  },
  dark: {
    text: '#ffffff',
    background: '#000000',
    backgroundElement: '#212225',
    backgroundSelected: '#2E3135',
    textSecondary: '#B0B4BA',
  },
} as const;

export type ThemeColor = keyof typeof Colors.light & keyof typeof Colors.dark;

/**
 * Premium palette used by the Profile screen hero, avatar, badge, and accents.
 * Kept separate from `Colors` so global light/dark tokens stay stable.
 */
export const ProfilePalette = {
  light: {
    tierPlatinum: '#6366F1',
    accent: '#6366F1',
    accentSoft: '#A5B4FC',
    destructive: '#B91C1C',
    destructiveSoft: '#FECACA',
    heroGradientStart: '#EEF2FF',
    heroGradientEnd: '#F5F3FF',
    chipBg: 'rgba(99,102,241,0.08)',
    chipBorder: 'rgba(99,102,241,0.18)',
    chipValue: '#4338CA',
    surfaceGlass: 'rgba(255,255,255,0.55)',
    surfaceGlassBorder: 'rgba(15,23,42,0.06)',
    avatarRing: '#FFFFFF',
    badgeBg: 'rgba(99,102,241,0.12)',
    badgeBorder: 'rgba(99,102,241,0.28)',
    badgeText: '#4338CA',
    iconBg: 'rgba(99,102,241,0.10)',
    iconFg: '#4338CA',
    logoutTint: 'rgba(185,28,28,0.10)',
    logoutBorder: 'rgba(185,28,28,0.28)',
    logoutText: '#B91C1C',
  },
  dark: {
    tierPlatinum: '#A5B4FC',
    accent: '#818CF8',
    accentSoft: '#C7D2FE',
    destructive: '#F87171',
    destructiveSoft: '#7F1D1D',
    heroGradientStart: '#1E1B4B',
    heroGradientEnd: '#0F172A',
    chipBg: 'rgba(165,180,252,0.12)',
    chipBorder: 'rgba(165,180,252,0.24)',
    chipValue: '#C7D2FE',
    surfaceGlass: 'rgba(30,30,40,0.55)',
    surfaceGlassBorder: 'rgba(255,255,255,0.08)',
    avatarRing: '#0B0B10',
    badgeBg: 'rgba(165,180,252,0.16)',
    badgeBorder: 'rgba(165,180,252,0.32)',
    badgeText: '#C7D2FE',
    iconBg: 'rgba(165,180,252,0.14)',
    iconFg: '#C7D2FE',
    logoutTint: 'rgba(248,113,113,0.14)',
    logoutBorder: 'rgba(248,113,113,0.32)',
    logoutText: '#F87171',
  },
} as const;

export type ProfilePaletteColor = keyof typeof ProfilePalette.light &
  keyof typeof ProfilePalette.dark;

export const Radii = {
  sm: 12,
  md: 18,
  lg: 24,
  xl: 32,
  pill: 999,
} as const;

export const Shadows = {
  card: {
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.08,
    shadowRadius: 24,
    elevation: 4,
  },
  floating: {
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 16 },
    shadowOpacity: 0.12,
    shadowRadius: 32,
    elevation: 8,
  },
} as const;

export const Fonts = Platform.select({
  ios: {
    /** iOS `UIFontDescriptorSystemDesignDefault` */
    sans: 'system-ui',
    /** iOS `UIFontDescriptorSystemDesignSerif` */
    serif: 'ui-serif',
    /** iOS `UIFontDescriptorSystemDesignRounded` */
    rounded: 'ui-rounded',
    /** iOS `UIFontDescriptorSystemDesignMonospaced` */
    mono: 'ui-monospace',
    myanmarRegular: 'NotoSansMyanmar-Regular',
    myanmarBold: 'NotoSansMyanmar-Bold',
  },
  default: {
    sans: 'normal',
    serif: 'serif',
    rounded: 'normal',
    mono: 'monospace',
    myanmarRegular: 'NotoSansMyanmar-Regular',
    myanmarBold: 'NotoSansMyanmar-Bold',
  },
  web: {
    sans: 'var(--font-display)',
    serif: 'var(--font-serif)',
    rounded: 'var(--font-rounded)',
    mono: 'var(--font-mono)',
    myanmarRegular: 'NotoSansMyanmar-Regular',
    myanmarBold: 'NotoSansMyanmar-Bold',
  },
});

/** Font family to use for Myanmar-script text regardless of current locale. */
export const MyanmarFonts = {
  regular: Fonts?.myanmarRegular ?? 'NotoSansMyanmar-Regular',
  bold: Fonts?.myanmarBold ?? 'NotoSansMyanmar-Bold',
} as const;

export const Spacing = {
  half: 2,
  one: 4,
  two: 8,
  three: 16,
  four: 24,
  five: 32,
  six: 64,
} as const;

export const BottomTabInset = Platform.select({ ios: 50, android: 80 }) ?? 0;
export const MaxContentWidth = 800;
