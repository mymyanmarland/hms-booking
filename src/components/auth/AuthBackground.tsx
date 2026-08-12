import { StyleSheet, View, type ViewProps } from 'react-native';

import { Spacing } from '@/constants/theme';

interface AuthBackgroundProps extends ViewProps {
  variant?: 'login' | 'register' | 'forgot';
  children?: React.ReactNode;
}

const backgrounds: Record<NonNullable<AuthBackgroundProps['variant']>, string> = {
  login: '#1a2a6c',
  register: '#0F2027',
  forgot: '#3a1c71',
};

export function AuthBackground({ variant = 'login', style, children, ...rest }: AuthBackgroundProps) {
  return (
    <View style={[styles.gradient, { backgroundColor: backgrounds[variant] }, style]} {...rest}>
      <View style={styles.content}>{children}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  gradient: {
    flex: 1,
  },
  content: {
    flex: 1,
    padding: Spacing.four,
  },
});