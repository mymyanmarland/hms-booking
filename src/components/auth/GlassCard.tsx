import { StyleSheet, View, type ViewProps } from 'react-native';

import { Spacing } from '@/constants/theme';

interface GlassCardProps extends ViewProps {
  children?: React.ReactNode;
}

export function GlassCard({ style, children, ...rest }: GlassCardProps) {
  return (
    <View style={[styles.card, style]} {...rest}>
      <View style={styles.inner}>{children}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: Spacing.four,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
    padding: Spacing.four,
  },
  inner: {
    gap: Spacing.three,
  },
});