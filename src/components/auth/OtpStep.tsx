'use client';

import { useEffect, useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

import { PrimaryButton } from '@/components/auth/PrimaryButton';
import { Spacing } from '@/constants/theme';

import { AuthTextField } from './AuthTextField';

export type OtpMode = 'sign-in' | 'sign-up' | 'reset';

interface OtpStepProps {
  email: string;
  mode: OtpMode;
  onVerify?: (otp: string) => Promise<{ error?: { message: string } } | void>;
  onResend: () => Promise<{ error?: { message: string } } | void>;
  onResetPassword?: (
    otp: string,
    newPassword: string
  ) => Promise<{ error?: { message: string } } | void>;
  onChangeEmail?: () => void;
}

const RESEND_COOLDOWN_SECONDS = 30;

export function OtpStep({
  email,
  mode,
  onVerify,
  onResend,
  onResetPassword,
  onChangeEmail,
}: OtpStepProps) {
  const [otp, setOtp] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [passwordError, setPasswordError] = useState<string | null>(null);

  const [cooldown, setCooldown] = useState(0);

  useEffect(() => {
    if (cooldown <= 0) return;
    const t = setTimeout(() => setCooldown((c) => c - 1), 1000);
    return () => clearTimeout(t);
  }, [cooldown]);

  const heading =
    mode === 'sign-in'
      ? 'Enter sign-in code'
      : mode === 'sign-up'
        ? 'Verify your email'
        : 'Reset your password';

  const helper =
    mode === 'sign-in'
      ? `Enter the 6-digit code we just sent to your email.`
      : mode === 'sign-up'
        ? `Enter the 6-digit code we sent to confirm your email.`
        : `Enter the 6-digit code we sent to your email, then choose a new password.`;

  async function handleVerify() {
    setError(null);
    setPasswordError(null);
    if (!/^\d{6}$/.test(otp)) {
      setError('Enter the 6-digit code from your email');
      return;
    }

    if (mode === 'reset') {
      if (!onResetPassword) return;
      if (newPassword.length < 8) {
        setPasswordError('Password must be at least 8 characters');
        return;
      }
      if (newPassword !== confirmPassword) {
        setPasswordError('Passwords do not match');
        return;
      }
    }

    setSubmitting(true);
    try {
      let result: { error?: { message: string } } | void | undefined;
      if (mode === 'reset') {
        if (!onResetPassword) {
          setError('Reset is not configured for this screen');
          return;
        }
        result = await onResetPassword(otp, newPassword);
      } else {
        if (!onVerify) {
          setError('Verification is not configured for this screen');
          return;
        }
        result = await onVerify(otp);
      }
      if (result && 'error' in result && result.error) {
        setError(result.error.message);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Verification failed');
    } finally {
      setSubmitting(false);
    }
  }

  async function handleResend() {
    setError(null);
    setOtp('');
    if (cooldown > 0) return;
    try {
      const result = await onResend();
      if (result && 'error' in result && result.error) {
        setError(result.error.message);
        return;
      }
      setCooldown(RESEND_COOLDOWN_SECONDS);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not resend code');
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{heading}</Text>
      <Text style={styles.subtitle}>
        {helper} <Text style={styles.email}>{email}</Text>
      </Text>

      <View style={styles.otpWrap}>
        <Text style={styles.label}>Verification code</Text>
        <TextInput
          value={otp}
          onChangeText={(v) => setOtp(v.replace(/\D/g, '').slice(0, 6))}
          keyboardType="number-pad"
          maxLength={6}
          autoFocus
          allowFontScaling={false}
          textContentType="oneTimeCode"
          autoComplete="one-time-code"
          placeholder="000000"
          placeholderTextColor="#9CA3AF"
          style={styles.otpInput}
        />
      </View>

      {mode === 'reset' ? (
        <View style={styles.passwords}>
          <AuthTextField
            label="New password"
            value={newPassword}
            onChangeText={setNewPassword}
            autoCapitalize="none"
            secureTextEntry
            textContentType="newPassword"
            autoComplete="password-new"
            error={passwordError ?? undefined}
          />
          <AuthTextField
            label="Confirm new password"
            value={confirmPassword}
            onChangeText={setConfirmPassword}
            autoCapitalize="none"
            secureTextEntry
            textContentType="newPassword"
          />
        </View>
      ) : null}

      {error ? <Text style={styles.errorBanner}>{error}</Text> : null}

      <PrimaryButton
        title={
          submitting
            ? 'Verifying...'
            : mode === 'reset'
              ? 'Reset password'
              : 'Verify code'
        }
        onPress={handleVerify}
        loading={submitting}
      />

      <View style={styles.actionsRow}>
        <Pressable onPress={handleResend} hitSlop={Spacing.two} disabled={cooldown > 0}>
          {({ pressed }) => (
            <Text style={[styles.actionLink, pressed && styles.pressed, cooldown > 0 && styles.disabled]}>
              {cooldown > 0 ? `Resend code in ${cooldown}s` : 'Resend code'}
            </Text>
          )}
        </Pressable>
        {onChangeEmail ? (
          <Pressable onPress={onChangeEmail} hitSlop={Spacing.two}>
            {({ pressed }) => (
              <Text style={[styles.actionLink, styles.secondaryLink, pressed && styles.pressed]}>
                Use a different email
              </Text>
            )}
          </Pressable>
        ) : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: Spacing.three,
  },
  title: {
    color: '#111827',
    fontSize: 22,
    fontWeight: '700',
  },
  subtitle: {
    color: '#4B5563',
    fontSize: 14,
    lineHeight: 20,
  },
  email: {
    color: '#1a2a6c',
    fontWeight: '700',
  },
  otpWrap: {
    gap: Spacing.one,
  },
  label: {
    color: '#111827',
    fontSize: 13,
    fontWeight: '600',
    marginLeft: Spacing.one,
  },
  otpInput: {
    backgroundColor: '#F9FAFB',
    borderRadius: Spacing.three,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.two,
    minHeight: 56,
    color: '#111827',
    fontSize: 28,
    fontWeight: '700',
    letterSpacing: 12,
    textAlign: 'center',
    fontFamily: 'ui-monospace, Menlo, monospace',
  },
  passwords: {
    gap: Spacing.three,
  },
  errorBanner: {
    color: '#B91C1C',
    fontSize: 13,
    textAlign: 'center',
    backgroundColor: '#FEF2F2',
    paddingVertical: Spacing.two,
    paddingHorizontal: Spacing.three,
    borderRadius: Spacing.two,
  },
  actionsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: Spacing.two,
  },
  actionLink: {
    color: '#1a2a6c',
    fontSize: 13,
    fontWeight: '700',
    textDecorationLine: 'underline',
  },
  secondaryLink: {
    color: '#4B5563',
    fontWeight: '600',
  },
  pressed: {
    opacity: 0.7,
  },
  disabled: {
    opacity: 0.4,
  },
});