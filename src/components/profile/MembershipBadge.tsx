import { SymbolView, type SymbolViewProps } from 'expo-symbols';
import { StyleSheet, Text, View, type ViewStyle } from 'react-native';

import { ProfilePalette, Radii } from '@/constants/theme';
import { useLocaleFont } from '@/hooks/use-locale-font';

export type MembershipTier = 'platinum' | 'gold' | 'silver' | 'none';

interface MembershipBadgeProps {
  tier: MembershipTier;
  label: string;
  style?: ViewStyle;
}

interface TierStyle {
  iconName: SymbolViewProps['name'];
  background: string;
  border: string;
  text: string;
}

function getTierStyle(tier: MembershipTier): TierStyle {
  switch (tier) {
    case 'platinum':
      return {
        iconName: { ios: 'star.fill', android: 'star', web: 'star' },
        background: ProfilePalette.light.badgeBg,
        border: ProfilePalette.light.badgeBorder,
        text: ProfilePalette.light.badgeText,
      };
    case 'gold':
      return {
        iconName: { ios: 'star.fill', android: 'star', web: 'star' },
        background: 'rgba(234,179,8,0.14)',
        border: 'rgba(234,179,8,0.32)',
        text: '#A16207',
      };
    case 'silver':
      return {
        iconName: { ios: 'star.leadinghalf.filled', android: 'star_half', web: 'star_half' },
        background: 'rgba(148,163,184,0.14)',
        border: 'rgba(148,163,184,0.32)',
        text: '#475569',
      };
    case 'none':
    default:
      return {
        iconName: { ios: 'person.crop.circle', android: 'person', web: 'person' },
        background: 'rgba(100,116,139,0.10)',
        border: 'rgba(100,116,139,0.22)',
        text: '#475569',
      };
  }
}

export function MembershipBadge({ tier, label, style }: MembershipBadgeProps) {
  const font = useLocaleFont();
  const tierStyle = getTierStyle(tier);

  return (
    <View
      style={[
        styles.badge,
        {
          backgroundColor: tierStyle.background,
          borderColor: tierStyle.border,
        },
        style,
      ]}
      accessibilityRole="text"
      accessibilityLabel={label}>
      <SymbolView
        tintColor={tierStyle.text}
        name={tierStyle.iconName}
        size={14}
      />
      <Text
        style={[
          styles.label,
          { color: tierStyle.text },
          font.isMyanmar ? { fontFamily: font.fontFamily } : null,
        ]}
        numberOfLines={1}>
        {label}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: Radii.pill,
    borderWidth: 1,
    alignSelf: 'flex-start',
  },
  label: {
    fontSize: 12,
    lineHeight: 16,
    fontWeight: '700',
    letterSpacing: 0.6,
    textTransform: 'uppercase',
  },
});