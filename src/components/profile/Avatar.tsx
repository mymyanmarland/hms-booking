import { StyleSheet, Text, View, type ViewStyle } from 'react-native';

import { ProfilePalette, Radii } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

interface AvatarProps {
  name?: string;
  email?: string;
  size?: number;
  style?: ViewStyle;
}

const FALLBACK_INITIAL = '?';

function getInitials(name?: string, email?: string): string {
  const trimmed = name?.trim();
  if (trimmed) {
    const parts = trimmed.split(/\s+/u).filter(Boolean);
    if (parts.length === 1) {
      return parts[0].slice(0, 1).toUpperCase();
    }
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }
  const local = email?.split('@')[0]?.trim();
  if (local) {
    return local.slice(0, 1).toUpperCase();
  }
  return FALLBACK_INITIAL;
}

/**
 * A premium monogram avatar. Uses two layered views to create a tinted gradient
 * look without requiring `expo-linear-gradient` (the native ViewManager for
 * which is not always present in every dev build).
 */
export function Avatar({ name, email, size = 96, style }: AvatarProps) {
  const theme = useTheme();
  const initials = getInitials(name, email);
  const ringSize = size + 8;

  return (
    <View
      style={[
        styles.ring,
        {
          width: ringSize,
          height: ringSize,
          borderRadius: Radii.pill,
          backgroundColor: theme.background,
          borderColor: ProfilePalette.light.surfaceGlassBorder,
        },
        style,
      ]}>
      <View
        style={[
          styles.gradient,
          styles.gradientBackdrop,
          {
            width: size,
            height: size,
            borderRadius: Radii.pill,
          },
        ]}
      />
      <View
        style={[
          styles.gradient,
          styles.gradientFront,
          {
            width: size,
            height: size,
            borderRadius: Radii.pill,
          },
        ]}>
        <Text
          style={[
            styles.initials,
            { fontSize: Math.round(size * 0.42), lineHeight: Math.round(size * 0.5) },
          ]}
          accessibilityRole="text"
          accessibilityLabel={name?.trim() || email || 'avatar'}>
          {initials}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  ring: {
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
  },
  gradient: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
  },
  gradientBackdrop: {
    backgroundColor: ProfilePalette.light.accent,
    transform: [{ scale: 1.04 }, { rotate: '8deg' }],
    opacity: 0.85,
  },
  gradientFront: {
    backgroundColor: ProfilePalette.light.accentSoft,
    transform: [{ scale: 0.92 }, { rotate: '-6deg' }],
    overflow: 'hidden',
  },
  initials: {
    color: '#FFFFFF',
    fontWeight: '800',
    letterSpacing: 0.5,
    textAlign: 'center',
    zIndex: 2,
  },
});