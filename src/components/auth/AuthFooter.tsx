import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Spacing } from '@/constants/theme';

interface AuthFooterProps {
  prompt: string;
  actionLabel: string;
  onPress: () => void;
}

export function AuthFooter({ prompt, actionLabel, onPress }: AuthFooterProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.prompt}>{prompt}</Text>
      <Pressable onPress={onPress} hitSlop={Spacing.two}>
        {({ pressed }) => (
          <Text style={[styles.action, pressed && styles.actionPressed]}>{actionLabel}</Text>
        )}
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: Spacing.one,
    paddingTop: Spacing.three,
  },
  prompt: {
    color: 'rgba(255, 255, 255, 0.85)',
    fontSize: 14,
  },
  action: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
    textDecorationLine: 'underline',
  },
  actionPressed: {
    opacity: 0.7,
  },
});