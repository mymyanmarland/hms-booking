import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { AuthScreen } from '@/components/auth/AuthScreen';
import { AuthTextField } from '@/components/auth/AuthTextField';
import { GlassCard } from '@/components/auth/GlassCard';
import { OtpStep } from '@/components/auth/OtpStep';
import { PrimaryButton } from '@/components/auth/PrimaryButton';
import { Spacing } from '@/constants/theme';
import {
  performForgotPasswordReset,
  useAuthContext,
} from '@/lib/auth/provider';
import {
  hasErrors,
  validateEmail,
  type FieldErrors,
} from '@/lib/auth/validators';

type Phase = 'input' | 'otp';

export default function ForgotPasswordScreen() {
  const router = useRouter();
  const { forgotPassword } = useAuthContext();

  const [phase, setPhase] = useState<Phase>('input');
  const [email, setEmail] = useState('');
  const [errors, setErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  function resetToInput() {
    setPhase('input');
    setFormError(null);
  }

  async function handleSendCode() {
    setFormError(null);
    const trimmed = email.trim();
    const next = validateEmail(trimmed);
    setErrors(next);
    if (hasErrors(next)) {
      setFormError(next.email?.[0] ?? 'Enter a valid email address');
      return;
    }
    setSubmitting(true);
    try {
      const result = await forgotPassword(trimmed);
      if (result.error) {
        setFormError(result.error.message ?? 'Could not send reset code');
        return;
      }
      setPhase('otp');
    } catch (err) {
      setFormError(err instanceof Error ? err.message : 'Could not send reset code');
    } finally {
      setSubmitting(false);
    }
  }

  async function handleVerify(otp: string, newPassword: string) {
    const result = await performForgotPasswordReset(
      email.trim(),
      otp,
      newPassword
    );
    if (result.error) {
      return { error: result.error };
    }
    router.replace('/login');
    return {};
  }

  async function handleResendOtp() {
    return forgotPassword(email.trim());
  }

  return (
    <AuthScreen>
      <View style={styles.header}>
        <Text style={styles.brand}>HMS Booking</Text>
      </View>

      <GlassCard>
        <View style={styles.titleBlock}>
          <Text style={styles.title}>
            {phase === 'otp' ? 'Reset your password' : 'Forgot password?'}
          </Text>
          <Text style={styles.subtitle}>
            {phase === 'otp'
              ? 'Enter the code we sent and pick a new password.'
              : "Enter your email and we'll send you a reset code."}
          </Text>
        </View>

        {phase === 'otp' ? (
          <OtpStep
            email={email.trim()}
            mode="reset"
            onResend={handleResendOtp}
            onResetPassword={handleVerify}
            onChangeEmail={resetToInput}
          />
        ) : (
          <View style={styles.form}>
            <AuthTextField
              label="Email"
              value={email}
              onChangeText={setEmail}
              error={errors.email}
              autoCapitalize="none"
              keyboardType="email-address"
              textContentType="emailAddress"
              autoComplete="email"
            />

            {formError ? <Text style={styles.formError}>{formError}</Text> : null}

            <PrimaryButton
              title="Send reset code"
              onPress={handleSendCode}
              loading={submitting}
            />

            <Pressable
              onPress={() => router.replace('/login')}
              hitSlop={Spacing.two}
              style={styles.backWrap}>
              <Text style={styles.backLink}>Back to login</Text>
            </Pressable>
          </View>
        )}
      </GlassCard>
    </AuthScreen>
  );
}

const styles = StyleSheet.create({
  header: {
    alignItems: 'center',
    paddingTop: Spacing.two,
  },
  brand: {
    color: '#1a2a6c',
    fontSize: 20,
    fontWeight: '700',
    letterSpacing: 1,
  },
  titleBlock: { gap: Spacing.one },
  title: {
    color: '#111827',
    fontSize: 26,
    fontWeight: '700',
  },
  subtitle: {
    color: '#4B5563',
    fontSize: 15,
    fontWeight: '500',
  },
  form: { gap: Spacing.three },
  formError: {
    color: '#B91C1C',
    fontSize: 13,
    textAlign: 'center',
    backgroundColor: '#FEF2F2',
    paddingVertical: Spacing.two,
    paddingHorizontal: Spacing.three,
    borderRadius: Spacing.two,
  },
  backWrap: {
    alignItems: 'center',
    marginTop: Spacing.one,
  },
  backLink: {
    color: '#1a2a6c',
    fontSize: 14,
    fontWeight: '600',
    textDecorationLine: 'underline',
  },
});