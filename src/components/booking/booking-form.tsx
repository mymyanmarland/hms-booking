/**
 * Booking Form Component
 * Guest information form with react-hook-form and Zod validation
 */

import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { StyleSheet, View, TextInput, Pressable } from 'react-native';

import { Colors, Spacing, Radii } from '@/constants/theme';
import { ThemedText } from '@/components/themed-text';
import { guestInfoSchema, type GuestInfoFormValues } from '@/lib/validations/booking';

interface BookingFormProps {
  onSubmit: (data: GuestInfoFormValues) => void;
  isLoading?: boolean;
  defaultValues?: Partial<GuestInfoFormValues>;
}

export function BookingForm({ onSubmit, isLoading, defaultValues }: BookingFormProps) {
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<GuestInfoFormValues>({
    resolver: zodResolver(guestInfoSchema),
    defaultValues: defaultValues || {
      guestFirstName: '',
      guestLastName: '',
      guestEmail: '',
      guestPhone: '',
      specialRequests: '',
    },
  });

  return (
    <View style={styles.container}>
      <View style={styles.section}>
        <ThemedText type="default" style={styles.sectionTitle}>
          Guest Information
        </ThemedText>

        <View style={styles.row}>
          <View style={styles.field}>
            <ThemedText type="small" style={styles.label}>
              First Name *
            </ThemedText>
            <Controller
              control={control}
              name="guestFirstName"
              render={({ field: { onChange, onBlur, value } }) => (
                <TextInput
                  style={[styles.input, errors.guestFirstName && styles.inputError]}
                  placeholder="John"
                  placeholderTextColor={Colors.light.textSecondary}
                  onBlur={onBlur}
                  onChangeText={onChange}
                  value={value}
                  autoCapitalize="words"
                  autoCorrect={false}
                />
              )}
            />
            {errors.guestFirstName && (
              <ThemedText type="small" style={styles.error}>
                {errors.guestFirstName.message}
              </ThemedText>
            )}
          </View>

          <View style={styles.field}>
            <ThemedText type="small" style={styles.label}>
              Last Name *
            </ThemedText>
            <Controller
              control={control}
              name="guestLastName"
              render={({ field: { onChange, onBlur, value } }) => (
                <TextInput
                  style={[styles.input, errors.guestLastName && styles.inputError]}
                  placeholder="Doe"
                  placeholderTextColor={Colors.light.textSecondary}
                  onBlur={onBlur}
                  onChangeText={onChange}
                  value={value}
                  autoCapitalize="words"
                  autoCorrect={false}
                />
              )}
            />
            {errors.guestLastName && (
              <ThemedText type="small" style={styles.error}>
                {errors.guestLastName.message}
              </ThemedText>
            )}
          </View>
        </View>

        <View style={styles.field}>
          <ThemedText type="small" style={styles.label}>
            Email Address *
          </ThemedText>
          <Controller
            control={control}
            name="guestEmail"
            render={({ field: { onChange, onBlur, value } }) => (
              <TextInput
                style={[styles.input, errors.guestEmail && styles.inputError]}
                placeholder="john.doe@example.com"
                placeholderTextColor={Colors.light.textSecondary}
                onBlur={onBlur}
                onChangeText={onChange}
                value={value}
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
              />
            )}
          />
          {errors.guestEmail && (
            <ThemedText type="small" style={styles.error}>
              {errors.guestEmail.message}
            </ThemedText>
          )}
        </View>

        <View style={styles.field}>
          <ThemedText type="small" style={styles.label}>
            Phone Number
          </ThemedText>
          <Controller
            control={control}
            name="guestPhone"
            render={({ field: { onChange, onBlur, value } }) => (
              <TextInput
                style={[styles.input, errors.guestPhone && styles.inputError]}
                placeholder="+1 (555) 123-4567"
                placeholderTextColor={Colors.light.textSecondary}
                onBlur={onBlur}
                onChangeText={onChange}
                value={value}
                keyboardType="phone-pad"
              />
            )}
          />
          {errors.guestPhone && (
            <ThemedText type="small" style={styles.error}>
              {errors.guestPhone.message}
            </ThemedText>
          )}
        </View>

        <View style={styles.field}>
          <ThemedText type="small" style={styles.label}>
            Special Requests
          </ThemedText>
          <Controller
            control={control}
            name="specialRequests"
            render={({ field: { onChange, onBlur, value } }) => (
              <TextInput
                style={[styles.input, styles.textArea, errors.specialRequests && styles.inputError]}
                placeholder="Early check-in, extra pillows, dietary requirements..."
                placeholderTextColor={Colors.light.textSecondary}
                onBlur={onBlur}
                onChangeText={onChange}
                value={value}
                multiline
                numberOfLines={4}
                textAlignVertical="top"
              />
            )}
          />
          {errors.specialRequests && (
            <ThemedText type="small" style={styles.error}>
              {errors.specialRequests.message}
            </ThemedText>
          )}
        </View>
      </View>

      <Pressable
        onPress={(e) => {
          e.persist?.();
          handleSubmit(
            (data) => onSubmit(data),
            (validationErrors) => {
              // Validation failed; react-hook-form has already populated `errors`,
              // which the UI displays inline below each field. Suppress the
              // unhandled promise rejection so it does not surface in the
              // Metro / Expo logs.
              if (__DEV__) {
                console.warn(
                  '[BookingForm] validation failed:',
                  Object.keys(validationErrors),
                );
              }
            },
          )();
        }}
        disabled={isLoading}
        style={({ pressed }) => [
          styles.submitButton,
          isLoading && styles.submitButtonDisabled,
          pressed && !isLoading && styles.submitButtonPressed,
        ]}>
        <ThemedText type="default" style={styles.submitButtonText}>
          {isLoading ? 'Processing...' : 'Continue to Payment'}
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
  sectionTitle: {
    fontWeight: '600',
    fontSize: 18,
    marginBottom: Spacing.four,
  },
  row: {
    flexDirection: 'row',
    gap: Spacing.three,
  },
  field: {
    marginBottom: Spacing.three,
    flex: 1,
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
  textArea: {
    height: 100,
    paddingTop: Spacing.two,
  },
  error: {
    color: '#ef4444',
    marginTop: Spacing.half,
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
