import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { AuthFooter } from '@/components/auth/AuthFooter';
import { AuthScreen } from '@/components/auth/AuthScreen';
import { AuthTextField } from '@/components/auth/AuthTextField';
import { GlassCard } from '@/components/auth/GlassCard';
import { OtpStep } from '@/components/auth/OtpStep';
import { PrimaryButton } from '@/components/auth/PrimaryButton';
import { SecondaryButton } from '@/components/auth/SecondaryButton';
import { Spacing } from '@/constants/theme';
import { useAuthContext } from '@/lib/auth/provider';
import { useLocale } from '@/lib/i18n/I18nProvider';
import {
  hasErrors,
  validateRegister,
  type FieldErrors,
} from '@/lib/auth/validators';

type Phase = 'input' | 'otp';

export default function RegisterScreen() {
  const router = useRouter();
  const { signUp, verifySignUpOtp, refreshSession } = useAuthContext();
  const { t } = useLocale();

  const [phase, setPhase] = useState<Phase>('input');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const [errors, setErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [googleSubmitting, setGoogleSubmitting] = useState(false);

  function resetToInput() {
    setPhase('input');
    setFormError(null);
  }

  async function handleSubmit() {
    setFormError(null);
    const next = validateRegister({ name, email, password, confirmPassword });
    setErrors(next);
    if (hasErrors(next)) return;

    setSubmitting(true);
    try {
      const result = await signUp(email.trim(), password, name.trim());
      if (result.error) {
        setFormError(result.error.message ?? t('auth.unableCreateAccount'));
        return;
      }
      setPhase('otp');
    } catch (err) {
      setFormError(err instanceof Error ? err.message : `${t('auth.unableCreateAccount')}. Try again.`);
    } finally {
      setSubmitting(false);
    }
  }

  async function handleResendOtp() {
    return signUp(email.trim(), password, name.trim());
  }

  async function handleVerifyOtp(otp: string) {
    const result = await verifySignUpOtp(email.trim(), otp, password);
    if (result.error) {
      return { error: result.error };
    }
    router.replace('/');
    return {};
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
            {phase === 'otp' ? t('auth.verifyEmailTitle') : t('auth.registerTitle')}
          </Text>
          <Text style={styles.subtitle}>
            {phase === 'otp'
              ? `${t('auth.codeSentTo')} ${email.trim()}`
              : t('auth.registerSubtitle')}
          </Text>
        </View>

        {phase === 'otp' ? (
          <OtpStep
            email={email.trim()}
            mode="sign-up"
            onVerify={handleVerifyOtp}
            onResend={handleResendOtp}
            onChangeEmail={resetToInput}
          />
        ) : (
          <View style={styles.form}>
            <AuthTextField
              label={t('auth.name')}
              value={name}
              onChangeText={setName}
              error={errors.name}
              autoCapitalize="words"
              autoComplete="name"
              textContentType="name"
            />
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
              autoComplete="password-new"
              textContentType="newPassword"
              rightAdornment={
                <Pressable onPress={() => setShowPassword((s) => !s)} hitSlop={Spacing.two}>
                  <Text style={styles.adornment}>
                    {showPassword ? t('auth.hide') : t('auth.show')}
                  </Text>
                </Pressable>
              }
            />
            <AuthTextField
              label={t('auth.confirmPassword')}
              value={confirmPassword}
              onChangeText={setConfirmPassword}
              error={errors.confirmPassword}
              secureTextEntry={!showPassword}
              autoCapitalize="none"
              textContentType="newPassword"
            />

            {formError ? <Text style={styles.formError}>{formError}</Text> : null}

            <PrimaryButton
              title={t('auth.createAccount')}
              onPress={handleSubmit}
              loading={submitting}
              disabled={googleSubmitting}
            />

            <View style={styles.dividerRow}>
              <View style={styles.divider} />
              <Text style={styles.dividerText}>or</Text>
              <View style={styles.divider} />
            </View>

            <SecondaryButton
              title={t('auth.googleContinue')}
              onPress={handleGoogle}
              loading={googleSubmitting}
              disabled={submitting}
            />
          </View>
        )}
      </GlassCard>

      {phase === 'input' ? (
        <AuthFooter
          prompt={t('auth.haveAccount')}
          actionLabel={t('auth.signIn')}
          onPress={() => router.replace('/login')}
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
  dividerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
  },
  divider: {
    flex: 1,
    height: StyleSheet.hairlineWidth,
    backgroundColor: '#D1D5DB',
  },
  dividerText: {
    color: '#6B7280',
    fontSize: 12,
    fontWeight: '500',
  },
});