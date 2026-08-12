import { StyleSheet, View, type ViewProps } from 'react-native';

interface AuthBackgroundProps extends ViewProps {
  variant?: 'login' | 'register' | 'forgot';
  children?: React.ReactNode;
}

export function AuthBackground({ style, children, ...rest }: AuthBackgroundProps) {
  return (
    <View style={[styles.background, style]} {...rest}>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
});