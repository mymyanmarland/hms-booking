import { Link, useRouter } from 'expo-router';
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
  validateLogin,
  type FieldErrors,
} from '@/lib/auth/validators';

export default function LoginScreen() {
  const router = useRouter();
  const { refresh } = useSession();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [googleSubmitting, setGoogleSubmitting] = useState(false);

  async function handleSubmit() {
    setFormError(null);
    const next = validateLogin({ email, password });
    setErrors(next);
    if (hasErrors(next)) return;

    setSubmitting(true);
    try {
      const result = await authClient.signIn.email({
        email: email.trim(),
        password,
      });
      if (result?.error) {
        setFormError(result.error.message ?? 'Invalid email or password');
        return;
      }
      await refresh();
      router.replace('/index');
    } catch (err) {
      setFormError(err instanceof Error ? err.message : 'Unable to sign in. Try again.');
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
    <AuthBackground variant="login">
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
                <Text style={styles.title}>Welcome back</Text>
                <Text style={styles.subtitle}>Login to continue</Text>
              </View>

              <View style={styles.form}>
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
                  autoComplete="password"
                  textContentType="password"
                  rightAdornment={
                    <Pressable onPress={() => setShowPassword((s) => !s)} hitSlop={Spacing.two}>
                      <Text style={styles.adornment}>
                        {showPassword ? 'Hide' : 'Show'}
                      </Text>
                    </Pressable>
                  }
                />

                <View style={styles.forgotRow}>
                  <Link href="/auth/forgot-password" asChild>
                    <Pressable hitSlop={Spacing.two}>
                      {({ pressed }) => (
                        <Text style={[styles.forgot, pressed && styles.linkPressed]}>
                          Forgot password?
                        </Text>
                      )}
                    </Pressable>
                  </Link>
                </View>

                {formError ? <Text style={styles.formError}>{formError}</Text> : null}

                <PrimaryButton
                  title="Log in"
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
              prompt="Don't have an account?"
              actionLabel="Sign Up"
              onPress={() => router.push('/auth/register')}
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
  forgotRow: {
    alignItems: 'flex-end',
  },
  forgot: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '600',
    textDecorationLine: 'underline',
  },
  linkPressed: {
    opacity: 0.7,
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
