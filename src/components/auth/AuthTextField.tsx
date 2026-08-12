import { StyleSheet, Text, type TextInputProps } from 'react-native';
import { TextInput, View } from 'react-native';

import { Spacing } from '@/constants/theme';

interface AuthTextFieldProps extends TextInputProps {
  label?: string;
  error?: string[];
  rightAdornment?: React.ReactNode;
}

export function AuthTextField({ label, error, style, rightAdornment, ...rest }: AuthTextFieldProps) {
  const errorMessage = Array.isArray(error) ? error[0] : error;
  return (
    <View style={styles.container}>
      {label ? <Text style={styles.label}>{label}</Text> : null}
      <View style={[styles.inputWrapper, errorMessage ? styles.inputError : null]}>
        <TextInput
          placeholderTextColor="rgba(255, 255, 255, 0.5)"
          style={[styles.input, style]}
          {...rest}
        />
        {rightAdornment}
      </View>
      {errorMessage ? <Text style={styles.errorText}>{errorMessage}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: Spacing.one,
  },
  label: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '600',
    marginLeft: Spacing.one,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    borderRadius: Spacing.three,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.25)',
    paddingHorizontal: Spacing.three,
    minHeight: 48,
  },
  inputError: {
    borderColor: '#FF8A8A',
    backgroundColor: 'rgba(255, 138, 138, 0.15)',
  },
  input: {
    flex: 1,
    color: '#FFFFFF',
    fontSize: 15,
    paddingVertical: Spacing.two,
  },
  errorText: {
    color: '#FF8A8A',
    fontSize: 12,
    marginLeft: Spacing.one,
  },
});