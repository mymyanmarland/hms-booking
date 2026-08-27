/**
 * Payment Form Component
 * Card input form with Zod validation
 */

import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { StyleSheet, View, TextInput, Pressable } from 'react-native';

import { Colors, Spacing, Radii } from '@/constants/theme';
import { ThemedText } from '@/components/themed-text';
import { Icon } from '@/components/icon';
import { paymentSchema, type PaymentFormValues } from '@/lib/validations/booking';

interface PaymentFormProps {
  onSubmit: (data: PaymentFormValues) => void;
  isLoading?: boolean;
}

function formatCardNumber(value: string): string {
  const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
  const matches = v.match(/\d{4,19}/g);
  const match = (matches && matches[0]) || '';
  const parts = [];

  for (let i = 0, len = match.length; i < len; i += 4) {
    parts.push(match.substring(i, i + 4));
  }

  return parts.length ? parts.join(' ') : value;
}

function formatExpiry(value: string): string {
  const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
  if (v.length >= 2) {
    return v.substring(0, 2) + '/' + v.substring(2, 4);
  }
  return v;
}

export function PaymentForm({ onSubmit, isLoading }: PaymentFormProps) {
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<PaymentFormValues>({
    resolver: zodResolver(paymentSchema),
    defaultValues: {
      cardNumber: '',
      cardExpiry: '',
      cardCvv: '',
      cardName: '',
    },
  });

  return (
    <View style={styles.container}>
      <View style={styles.section}>
        <View style={styles.header}>
          <Icon name="CreditCard" size={24} color={Colors.light.text} />
          <ThemedText type="default" style={styles.sectionTitle}>
            Card Details
          </ThemedText>
        </View>

        <View style={styles.field}>
          <ThemedText type="small" style={styles.label}>
            Card Number
          </ThemedText>
          <Controller
            control={control}
            name="cardNumber"
            render={({ field: { onChange, onBlur, value } }) => (
              <TextInput
                style={[styles.input, errors.cardNumber && styles.inputError]}
                placeholder="1234 5678 9012 3456"
                placeholderTextColor={Colors.light.textSecondary}
                onBlur={onBlur}
                onChangeText={(text) => onChange(formatCardNumber(text))}
                value={value}
                keyboardType="numeric"
                maxLength={19}
                autoCapitalize="none"
              />
            )}
          />
          {errors.cardNumber && (
            <ThemedText type="small" style={styles.error}>
              {errors.cardNumber.message}
            </ThemedText>
          )}
        </View>

        <View style={styles.row}>
          <View style={[styles.field, { flex: 1 }]}>
            <ThemedText type="small" style={styles.label}>
              Expiry Date
            </ThemedText>
            <Controller
              control={control}
              name="cardExpiry"
              render={({ field: { onChange, onBlur, value } }) => (
                <TextInput
                  style={[styles.input, errors.cardExpiry && styles.inputError]}
                  placeholder="MM/YY"
                  placeholderTextColor={Colors.light.textSecondary}
                  onBlur={onBlur}
                  onChangeText={(text) => onChange(formatExpiry(text))}
                  value={value}
                  keyboardType="numeric"
                  maxLength={5}
                />
              )}
            />
            {errors.cardExpiry && (
              <ThemedText type="small" style={styles.error}>
                {errors.cardExpiry.message}
              </ThemedText>
            )}
          </View>

          <View style={[styles.field, { flex: 1 }]}>
            <ThemedText type="small" style={styles.label}>
              CVV
            </ThemedText>
            <Controller
              control={control}
              name="cardCvv"
              render={({ field: { onChange, onBlur, value } }) => (
                <TextInput
                  style={[styles.input, errors.cardCvv && styles.inputError]}
                  placeholder="123"
                  placeholderTextColor={Colors.light.textSecondary}
                  onBlur={onBlur}
                  onChangeText={onChange}
                  value={value}
                  keyboardType="numeric"
                  maxLength={4}
                  secureTextEntry
                />
              )}
            />
            {errors.cardCvv && (
              <ThemedText type="small" style={styles.error}>
                {errors.cardCvv.message}
              </ThemedText>
            )}
          </View>
        </View>

        <View style={styles.field}>
          <ThemedText type="small" style={styles.label}>
            Cardholder Name
          </ThemedText>
          <Controller
            control={control}
            name="cardName"
            render={({ field: { onChange, onBlur, value } }) => (
              <TextInput
                style={[styles.input, errors.cardName && styles.inputError]}
                placeholder="John Doe"
                placeholderTextColor={Colors.light.textSecondary}
                onBlur={onBlur}
                onChangeText={onChange}
                value={value}
                autoCapitalize="words"
              />
            )}
          />
          {errors.cardName && (
            <ThemedText type="small" style={styles.error}>
              {errors.cardName.message}
            </ThemedText>
          )}
        </View>
      </View>

      <View style={styles.securityNote}>
        <Icon name="Lock" size={14} color={Colors.light.textSecondary} />
        <ThemedText type="small" style={styles.securityText}>
          Your payment information is encrypted and secure
        </ThemedText>
      </View>

      <Pressable
        onPress={handleSubmit(onSubmit)}
        disabled={isLoading}
        style={({ pressed }) => [
          styles.submitButton,
          isLoading && styles.submitButtonDisabled,
          pressed && !isLoading && styles.submitButtonPressed,
        ]}>
        <ThemedText type="default" style={styles.submitButtonText}>
          {isLoading ? 'Processing...' : 'Complete Booking'}
        </ThemedText>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  section: {
    padding: Spacing.four,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
    marginBottom: Spacing.four,
  },
  sectionTitle: {
    fontWeight: '600',
    fontSize: 18,
  },
  row: {
    flexDirection: 'row',
    gap: Spacing.three,
  },
  field: {
    marginBottom: Spacing.three,
  },
  label: {
    color: Colors.light.textSecondary,
    marginBottom: Spacing.half,
  },
  input: {
    borderWidth: 1,
    borderColor: Colors.light.backgroundElement,
    borderRadius: Radii.sm,
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.two,
    fontSize: 16,
    color: Colors.light.text,
    backgroundColor: '#ffffff',
  },
  inputError: {
    borderColor: '#ef4444',
  },
  error: {
    color: '#ef4444',
    marginTop: Spacing.half,
  },
  securityNote: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.one,
    paddingVertical: Spacing.three,
    paddingHorizontal: Spacing.four,
  },
  securityText: {
    color: Colors.light.textSecondary,
  },
  submitButton: {
    backgroundColor: '#2563eb',
    marginHorizontal: Spacing.four,
    marginVertical: Spacing.three,
    paddingVertical: Spacing.four,
    borderRadius: Radii.sm,
    alignItems: 'center',
  },
  submitButtonDisabled: {
    backgroundColor: '#93c5fd',
  },
  submitButtonPressed: {
    opacity: 0.8,
  },
  submitButtonText: {
    color: '#ffffff',
    fontWeight: '600',
    fontSize: 16,
  },
});
