import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AuthBackground } from '@/components/auth/AuthBackground';
import { AuthFooter } from '@/components/auth/AuthFooter';
import { AuthTextField } from '@/components/auth/AuthTextField';
import { GlassCard } from '@/components/auth/GlassCard';
import { PrimaryButton } from '@/components/auth/PrimaryButton';
import { SecondaryButton } from '@/components/auth/SecondaryButton';
import { Spacing } from '@/constants/theme';
import { authClient } from '@/lib/auth/client';
import { useSession } from '@/lib/auth/session';
import {
  hasErrors,
  validateRegister,
  type FieldErrors,
} from '@/lib/auth/validators';

export default function RegisterScreen() {
  const router = useRouter();
  const { refresh } = useSession();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const [errors, setErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [googleSubmitting, setGoogleSubmitting] = useState(false);

  async function handleSubmit() {
    setFormError(null);
    const next = validateRegister({ name, email, password, confirmPassword });
    setErrors(next);
    if (hasErrors(next)) return;

    setSubmitting(true);
    try {
      const result = await authClient.signUp.email({
        email: email.trim(),
        password,
        name: name.trim(),
      });
      if (result?.error) {
        setFormError(result.error.message ?? 'Unable to create account');
        return;
      }
      await refresh();
      router.replace('/index');
    } catch (err) {
      setFormError(err instanceof Error ? err.message : 'Unable to create account. Try again.');
    } finally {
      setSubmitting(false);
    }
  }

  async function handleGoogle() {
    setFormError(null);
    setGoogleSubmitting(true);
    try {
      const result = await authClient.signIn.social({ provider: 'google' });
      if (result?.error) {
        setFormError(result.error.message ?? 'Google sign-in failed');
        return;
      }
      await refresh();
      router.replace('/index');
    } catch (err) {
      setFormError(err instanceof Error ? err.message : 'Google sign-in failed');
    } finally {
      setGoogleSubmitting(false);
    }
  }

  return (
    <AuthBackground variant="register">
      <StatusBar style="light" />
      <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
          style={styles.flex}>
          <ScrollView
            contentContainerStyle={styles.scrollContent}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}>
            <View style={styles.header}>
              <Text style={styles.brand}>HMS Booking</Text>
            </View>

            <GlassCard style={styles.card}>
              <View style={styles.titleBlock}>
                <Text style={styles.title}>Create account</Text>
                <Text style={styles.subtitle}>Sign up to start booking</Text>
              </View>

              <View style={styles.form}>
                <AuthTextField
                  label="Full name"
                  value={name}
                  onChangeText={setName}
                  error={errors.name}
                  autoCapitalize="words"
                  autoComplete="name"
                  textContentType="name"
                />
                <AuthTextField
                  label="Email"
                  value={email}
                  onChangeText={setEmail}
                  error={errors.email}
                  autoCapitalize="none"
                  autoComplete="email"
                  keyboardType="email-address"
                  textContentType="emailAddress"
                />
                <AuthTextField
                  label="Password"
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
                        {showPassword ? 'Hide' : 'Show'}
                      </Text>
                    </Pressable>
                  }
                />
                <AuthTextField
                  label="Confirm password"
                  value={confirmPassword}
                  onChangeText={setConfirmPassword}
                  error={errors.confirmPassword}
                  secureTextEntry={!showPassword}
                  autoCapitalize="none"
                  textContentType="newPassword"
                />

                {formError ? <Text style={styles.formError}>{formError}</Text> : null}

                <PrimaryButton
                  title="Create account"
                  onPress={handleSubmit}
                  loading={submitting}
                  disabled={googleSubmitting}
                />

                <View style={styles.dividerRow}>
                  <View style={styles.divider} />
                  <Text style={styles.dividerText}>or continue with</Text>
                  <View style={styles.divider} />
                </View>

                <SecondaryButton
                  title="Continue with Google"
                  onPress={handleGoogle}
                  loading={googleSubmitting}
                  disabled={submitting}
                />
              </View>
            </GlassCard>

            <AuthFooter
              prompt="Already have an account?"
              actionLabel="Sign in"
              onPress={() => router.replace('/auth/login')}
            />
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </AuthBackground>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  safeArea: { flex: 1 },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: Spacing.four,
    paddingTop: Spacing.six,
    paddingBottom: Spacing.four,
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.four,
  },
  header: {
    width: '100%',
    alignItems: 'center',
  },
  brand: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '700',
    letterSpacing: 1,
  },
  card: {
    marginTop: Spacing.three,
  },
  titleBlock: {
    gap: Spacing.one,
  },
  title: {
    color: '#FFFFFF',
    fontSize: 26,
    fontWeight: '700',
  },
  subtitle: {
    color: 'rgba(255, 255, 255, 0.8)',
    fontSize: 15,
    fontWeight: '500',
  },
  form: {
    gap: Spacing.three,
  },
  adornment: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '600',
  },
  formError: {
    color: '#FF8A8A',
    fontSize: 13,
    textAlign: 'center',
    backgroundColor: 'rgba(255, 107, 107, 0.12)',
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
    backgroundColor: 'rgba(255, 255, 255, 0.4)',
  },
  dividerText: {
    color: 'rgba(255, 255, 255, 0.85)',
    fontSize: 12,
    fontWeight: '500',
  },
});
