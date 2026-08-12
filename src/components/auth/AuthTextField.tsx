import { StyleSheet, Text, type TextInputProps } from 'react-native';
import { TextInput, View } from 'react-native';

import { Spacing } from '@/constants/theme';

interface AuthTextFieldProps extends TextInputProps {
  label?: string;
  error?: string | string[];
  rightAdornment?: React.ReactNode;
}

export function AuthTextField({ label, error, style, rightAdornment, ...rest }: AuthTextFieldProps) {
  const errorMessage = Array.isArray(error) ? error[0] : error;
  return (
    <View style={styles.container}>
      {label ? <Text style={styles.label}>{label}</Text> : null}
      <View style={[styles.inputWrapper, errorMessage ? styles.inputError : null]}>
        <TextInput
          placeholderTextColor="#9CA3AF"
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
    color: '#111827',
    fontSize: 13,
    fontWeight: '600',
    marginLeft: Spacing.one,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F9FAFB',
    borderRadius: Spacing.three,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    paddingHorizontal: Spacing.three,
    minHeight: 48,
  },
  inputError: {
    borderColor: '#DC2626',
    backgroundColor: '#FEF2F2',
  },
  input: {
    flex: 1,
    color: '#111827',
    fontSize: 15,
    paddingVertical: Spacing.two,
  },
  errorText: {
    color: '#DC2626',
    fontSize: 12,
    marginLeft: Spacing.one,
  },
});