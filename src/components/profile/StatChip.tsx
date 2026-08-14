import { SymbolView, type SymbolViewProps } from 'expo-symbols';
import { StyleSheet, Text, View } from 'react-native';

import { ProfilePalette, Radii, Spacing } from '@/constants/theme';
import { useLocaleFont } from '@/hooks/use-locale-font';

interface StatChipProps {
  label: string;
  value: string;
  icon?: SymbolViewProps['name'];
}

export function StatChip({ label, value, icon }: StatChipProps) {
  const labelFont = useLocaleFont();

  return (
    <View style={styles.chip}>
      {icon ? (
        <View style={styles.iconWrap}>
          <SymbolView
            tintColor={ProfilePalette.light.accent}
            name={icon}
            size={14}
          />
        </View>
      ) : null}
      <Text
        style={[
          styles.value,
          labelFont.isMyanmar ? { fontFamily: labelFont.fontFamily } : null,
        ]}
        numberOfLines={1}>
        {value}
      </Text>
      <Text
        style={[
          styles.label,
          labelFont.isMyanmar ? { fontFamily: labelFont.fontFamily } : null,
        ]}
        numberOfLines={1}>
        {label}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  chip: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Spacing.three,
    paddingHorizontal: Spacing.two,
    borderRadius: Radii.md,
    backgroundColor: ProfilePalette.light.chipBg,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: ProfilePalette.light.chipBorder,
    gap: 4,
    minHeight: 72,
  },
  iconWrap: {
    width: 22,
    height: 22,
    borderRadius: Radii.pill,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(99,102,241,0.10)',
  },
  value: {
    fontSize: 20,
    lineHeight: 26,
    fontWeight: '700',
    color: ProfilePalette.light.chipValue,
    letterSpacing: 0.4,
  },
  label: {
    fontSize: 11,
    lineHeight: 14,
    fontWeight: '600',
    color: '#475569',
    textTransform: 'uppercase',
    letterSpacing: 0.6,
  },
});