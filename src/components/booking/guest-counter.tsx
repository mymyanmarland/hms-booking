/**
 * Guest Counter Component
 * Allows users to select number of adults and children
 */

import { Pressable, StyleSheet, View } from 'react-native';

import { Colors, Spacing } from '@/constants/theme';
import { ThemedText } from '@/components/themed-text';
import { Icon } from '@/components/icon';

interface GuestCounterProps {
  adults: number;
  children: number;
  onAdultsChange: (count: number) => void;
  onChildrenChange: (count: number) => void;
}

function CounterButton({
  onPress,
  disabled,
  children,
  testID,
}: {
  onPress: () => void;
  disabled: boolean;
  children: React.ReactNode;
  testID?: string;
}) {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      testID={testID}
      style={({ pressed }) => [
        styles.counterButton,
        disabled && styles.counterButtonDisabled,
        pressed && !disabled && styles.counterButtonPressed,
      ]}>
      {children}
    </Pressable>
  );
}

export function GuestCounter({
  adults,
  children,
  onAdultsChange,
  onChildrenChange,
}: GuestCounterProps) {
  return (
    <View style={styles.container}>
      <View style={styles.row}>
        <View style={styles.labelContainer}>
          <ThemedText type="default" style={styles.label}>
            Adults
          </ThemedText>
          <ThemedText type="small" style={styles.subLabel}>
            Age 13+
          </ThemedText>
        </View>
        <View style={styles.counterContainer}>
          <CounterButton
            onPress={() => onAdultsChange(Math.max(1, adults - 1))}
            disabled={adults <= 1}
            testID="adults-minus">
            <Icon name="Minus" size={20} color={adults <= 1 ? '#ccc' : Colors.light.text} />
          </CounterButton>
          <View style={styles.countBox}>
            <ThemedText type="default">{adults}</ThemedText>
          </View>
          <CounterButton
            onPress={() => onAdultsChange(Math.min(6, adults + 1))}
            disabled={adults >= 6}
            testID="adults-plus">
            <Icon name="Plus" size={20} color={adults >= 6 ? '#ccc' : Colors.light.text} />
          </CounterButton>
        </View>
      </View>

      <View style={styles.divider} />

      <View style={styles.row}>
        <View style={styles.labelContainer}>
          <ThemedText type="default" style={styles.label}>
            Children
          </ThemedText>
          <ThemedText type="small" style={styles.subLabel}>
            Age 2-12
          </ThemedText>
        </View>
        <View style={styles.counterContainer}>
          <CounterButton
            onPress={() => onChildrenChange(Math.max(0, children - 1))}
            disabled={children <= 0}
            testID="children-minus">
            <Icon name="Minus" size={20} color={children <= 0 ? '#ccc' : Colors.light.text} />
          </CounterButton>
          <View style={styles.countBox}>
            <ThemedText type="default">{children}</ThemedText>
          </View>
          <CounterButton
            onPress={() => onChildrenChange(Math.min(6, children + 1))}
            disabled={children >= 6}
            testID="children-plus">
            <Icon name="Plus" size={20} color={children >= 6 ? '#ccc' : Colors.light.text} />
          </CounterButton>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: Spacing.four,
    paddingVertical: Spacing.three,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: Spacing.two,
  },
  labelContainer: {
    flex: 1,
  },
  label: {
    fontWeight: '500',
  },
  subLabel: {
    color: Colors.light.textSecondary,
    marginTop: 2,
  },
  counterContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  counterButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: Colors.light.backgroundElement,
    alignItems: 'center',
    justifyContent: 'center',
  },
  counterButtonDisabled: {
    backgroundColor: Colors.light.backgroundSelected,
  },
  counterButtonPressed: {
    opacity: 0.7,
  },
  countBox: {
    width: 40,
    alignItems: 'center',
  },
  divider: {
    height: 1,
    backgroundColor: Colors.light.backgroundElement,
    marginVertical: Spacing.one,
  },
});
