import { Link, useRouter } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { AuthFooter } from '@/components/auth/AuthFooter';
import { AuthScreen } from '@/components/auth/AuthScreen';
import { AuthTextField } from '@/components/auth/AuthTextField';
import { GlassCard } from '@/components/auth/GlassCard';
import { OtpStep } from '@/components/auth/OtpStep';
import { PrimaryButton } from '@/components/auth/PrimaryButton';
import { Spacing } from '@/constants/theme';
import { useAuthContext } from '@/lib/auth/provider';
import { useLocale } from '@/lib/i18n/I18nProvider';
import {
  hasErrors,
  validateLogin,
  type FieldErrors,
} from '@/lib/auth/validators';

type Phase = 'input' | 'otp';

export default function LoginScreen() {
  const router = useRouter();
  const {
    signInWithOtp,
    verifySignInOtp,
    refreshSession,
  } = useAuthContext();
  const { t } = useLocale();

  const [phase, setPhase] = useState<Phase>('input');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [googleSubmitting, setGoogleSubmitting] = useState(false);

  function resetToInput() {
    setPhase('input');
    setFormError(null);
  }

  async function handleSignInSubmit() {
    setFormError(null);
    const next = validateLogin({ email, password });
    setErrors(next);
    if (hasErrors(next)) return;

    const trimmed = email.trim();
    setSubmitting(true);
    try {
      const otpResult = await signInWithOtp(trimmed);
      if (otpResult.error) {
        setFormError(otpResult.error.message ?? t('auth.sendCode'));
        return;
      }
      setPhase('otp');
    } catch (err) {
      setFormError(err instanceof Error ? err.message : t('auth.sendCode'));
    } finally {
      setSubmitting(false);
    }
  }

  async function handleVerifyOtp(otp: string) {
    const result = await verifySignInOtp(email.trim(), otp);
    if (result.error) {
      return { error: result.error };
    }
    await refreshSession();
    router.replace('/');
    return {};
  }

  async function handleResendOtp() {
    return signInWithOtp(email.trim());
  }

  async function handleGoogle() {
    setFormError(null);
    setGoogleSubmitting(true);
    try {
      setFormError(t('auth.googleUnavailable'));
    } catch (err) {
      setFormError(err instanceof Error ? err.message : t('auth.googleUnavailable'));
    } finally {
      setGoogleSubmitting(false);
    }
  }

  return (
    <AuthScreen>
      <View style={styles.header}>
        <Text style={styles.brand}>{t('auth.brand')}</Text>
      </View>

      <GlassCard>
        <View style={styles.titleBlock}>
          <Text style={styles.title}>
            {phase === 'otp' ? t('auth.enterCode') : t('auth.welcomeBack')}
          </Text>
          <Text style={styles.subtitle}>
            {phase === 'otp' ? t('auth.confirmViaEmail') : t('auth.loginSubtitle')}
          </Text>
        </View>

        {phase === 'otp' ? (
          <OtpStep
            email={email.trim()}
            mode="sign-in"
            onVerify={handleVerifyOtp}
            onResend={handleResendOtp}
            onChangeEmail={resetToInput}
          />
        ) : (
          <View style={styles.form}>
            <AuthTextField
              label={t('auth.email')}
              value={email}
              onChangeText={setEmail}
              error={errors.email}
              autoCapitalize="none"
              autoComplete="email"
              keyboardType="email-address"
              textContentType="emailAddress"
            />
            <AuthTextField
              label={t('auth.password')}
              value={password}
              onChangeText={setPassword}
              error={errors.password}
              secureTextEntry={!showPassword}
              autoCapitalize="none"
              autoComplete="password"
              textContentType="password"
              rightAdornment={
                <Pressable onPress={() => setShowPassword((s) => !s)} hitSlop={Spacing.two}>
                  <Text style={styles.adornment}>
                    {showPassword ? t('auth.hide') : t('auth.show')}
                  </Text>
                </Pressable>
              }
            />

            <View style={styles.forgotRow}>
              <Link href="/forgot-password" asChild>
                <Pressable hitSlop={Spacing.two}>
                  {({ pressed }) => (
                    <Text style={[styles.forgot, pressed && styles.linkPressed]}>
                      {t('auth.forgotPassword')}
                    </Text>
                  )}
                </Pressable>
              </Link>
            </View>

            {formError ? <Text style={styles.formError}>{formError}</Text> : null}

            <PrimaryButton
              title={t('auth.sendCode')}
              onPress={handleSignInSubmit}
              loading={submitting}
              disabled={googleSubmitting}
            />

            <Pressable
              onPress={handleGoogle}
              disabled={googleSubmitting || submitting}
              hitSlop={Spacing.two}
              style={styles.googleRow}>
              {({ pressed }) => (
                <Text style={[styles.googleText, pressed && styles.linkPressed]}>
                  {googleSubmitting ? t('auth.googleOpening') : t('auth.googleContinue')}
                </Text>
              )}
            </Pressable>
          </View>
        )}
      </GlassCard>

      {phase === 'input' ? (
        <AuthFooter
          prompt={t('auth.dontHaveAccount')}
          actionLabel={t('auth.signUp')}
          onPress={() => router.push('/register')}
        />
      ) : null}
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
  titleBlock: {
    gap: Spacing.one,
  },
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
  form: {
    gap: Spacing.three,
  },
  forgotRow: {
    alignItems: 'flex-end',
  },
  forgot: {
    color: '#1a2a6c',
    fontSize: 13,
    fontWeight: '600',
    textDecorationLine: 'underline',
  },
  linkPressed: {
    opacity: 0.7,
  },
  adornment: {
    color: '#1a2a6c',
    fontSize: 13,
    fontWeight: '600',
  },
  formError: {
    color: '#B91C1C',
    fontSize: 13,
    textAlign: 'center',
    backgroundColor: '#FEF2F2',
    paddingVertical: Spacing.two,
    paddingHorizontal: Spacing.three,
    borderRadius: Spacing.two,
  },
  googleRow: {
    alignItems: 'center',
    paddingTop: Spacing.two,
  },
  googleText: {
    color: '#4B5563',
    fontSize: 13,
    fontWeight: '600',
    textDecorationLine: 'underline',
  },
});