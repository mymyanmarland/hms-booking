'use client';

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';

import {
  authClient,
  requestEmailVerificationOtp,
  requestForgotPasswordOtp,
  resetPasswordWithOtp,
  sendSignInOtp,
  signInWithOtp,
  verifyEmailOtp,
} from '@/lib/auth/client';

export async function performForgotPasswordReset(
  email: string,
  otp: string,
  newPassword: string
): Promise<{ error?: AuthError }> {
  try {
    const result = await resetPasswordWithOtp({ email, otp, newPassword });
    if (result.error) {
      return { error: { message: readErrorMessage(result.error) } };
    }
    return {};
  } catch (err) {
    return { error: { message: readErrorMessage(err) } };
  }
}

interface User {
  id: string;
  email: string;
  name: string;
}

interface AuthError {
  message: string;
}

interface BetterFetchErrorLike {
  error?: { message?: string; code?: string } | string;
  data?: { message?: string; code?: string } | unknown;
  message?: string;
  code?: string;
}

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  signIn: (
    email: string,
    password: string
  ) => Promise<{ error?: AuthError }>;
  signInWithOtp: (
    email: string
  ) => Promise<{ error?: AuthError }>;
  verifySignInOtp: (
    email: string,
    otp: string
  ) => Promise<{ error?: AuthError }>;
  signUp: (
    email: string,
    password: string,
    name: string
  ) => Promise<{ error?: AuthError }>;
  verifySignUpOtp: (
    email: string,
    otp: string,
    password?: string
  ) => Promise<{ error?: AuthError }>;
  forgotPassword: (
    email: string
  ) => Promise<{ error?: AuthError }>;
  resetPassword: (
    email: string,
    newPassword: string
  ) => Promise<{ error?: AuthError }>;
  signOut: () => Promise<void>;
  refreshSession: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

function readErrorMessage(value: unknown): string {
  if (value == null) return 'Something went wrong. Please try again.';
  if (typeof value === 'string') return value;
  if (typeof value === 'object') {
    const v = value as BetterFetchErrorLike;
    if (v.error && typeof v.error === 'object' && v.error.message) {
      return v.error.message;
    }
    if (typeof v.error === 'string') return v.error;
    if (v.data && typeof v.data === 'object') {
      const data = v.data as { message?: unknown };
      if (typeof data.message === 'string') return data.message;
    }
    if (typeof v.message === 'string') return v.message;
    try {
      return JSON.stringify(v);
    } catch {
      return 'Something went wrong. Please try again.';
    }
  }
  return String(value);
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  const refreshSession = useCallback(async () => {
    try {
      const { data } = await authClient.getSession();
      if (data?.user) {
        const u = data.user as { id?: string; email?: string; name?: string };
        setUser({
          id: u.id ?? '',
          email: u.email ?? '',
          name: u.name ?? '',
        });
      } else {
        setUser(null);
      }
    } catch {
      setUser(null);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    void refreshSession();
  }, [refreshSession]);

  const signIn = useCallback(
    async (email: string, password: string) => {
      try {
        const result = await authClient.signIn.email({ email, password });
        if (result.error) {
          return { error: { message: readErrorMessage(result.error) } };
        }
        await refreshSession();
        return {};
      } catch (err) {
        return { error: { message: readErrorMessage(err) } };
      }
    },
    [refreshSession]
  );

  const sendSignInOtpInternal = useCallback(async (email: string) => {
    try {
      const result = await sendSignInOtp(email);
      if (result.error) {
        return { error: { message: readErrorMessage(result.error) } };
      }
      return {};
    } catch (err) {
      return { error: { message: readErrorMessage(err) } };
    }
  }, []);

  const verifySignInOtp = useCallback(
    async (email: string, otp: string) => {
      try {
        const result = await signInWithOtp({ email, otp });
        if (result.error) {
          return { error: { message: readErrorMessage(result.error) } };
        }
        await refreshSession();
        return {};
      } catch (err) {
        return { error: { message: readErrorMessage(err) } };
      }
    },
    [refreshSession]
  );

  const signUp = useCallback(
    async (email: string, password: string, name: string) => {
      try {
        const result = await authClient.signUp.email({
          email,
          password,
          name,
        });
        if (result.error) {
          return { error: { message: readErrorMessage(result.error) } };
        }
        // After the user is created, explicitly request the email-verification
        // OTP. The server should also do this automatically via
        // `sendVerificationOnSignUp`, but we send the request defensively so
        // the user always receives a code even if the server config changes.
        try {
          const sendResult = await requestEmailVerificationOtp(email);
          if (sendResult.error) {
            // Non-fatal — the user can tap "Resend code" in the OTP step.
            console.warn(
              'Failed to dispatch verification OTP after sign-up:',
              readErrorMessage(sendResult.error)
            );
          }
        } catch (sendErr) {
          console.warn(
            'Unexpected error dispatching verification OTP after sign-up:',
            sendErr
          );
        }
        return {};
      } catch (err) {
        return { error: { message: readErrorMessage(err) } };
      }
    },
    []
  );

  const verifySignUpOtp = useCallback(
    async (email: string, otp: string, password?: string) => {
      try {
        const result = await verifyEmailOtp({ email, otp });
        if (result.error) {
          return { error: { message: readErrorMessage(result.error) } };
        }
        // The verify-email endpoint doesn't auto-create a session when the
        // user is unauthenticated. If we have the original password, use it
        // to sign the user in immediately so the cookie-cached session is
        // populated and the home screen doesn't bounce back to /login.
        if (password) {
          const signInResult = await authClient.signIn.email({
            email,
            password,
          });
          if (signInResult.error) {
            return {
              error: {
                message:
                  'Email verified, but sign-in failed: ' +
                  readErrorMessage(signInResult.error),
              },
            };
          }
          await refreshSession();
        }
        return {};
      } catch (err) {
        return { error: { message: readErrorMessage(err) } };
      }
    },
    [refreshSession]
  );

  const forgotPassword = useCallback(async (email: string) => {
    try {
      const result = await requestForgotPasswordOtp(email);
      if (result.error) {
        return { error: { message: readErrorMessage(result.error) } };
      }
      return {};
    } catch (err) {
      return { error: { message: readErrorMessage(err) } };
    }
  }, []);

  const resetPassword = useCallback(
    async (_email: string, _newPassword: string) => {
      // The forgot-password flow uses performForgotPasswordReset (below)
      // because Better Auth's plugin combines verify + reset in a single call.
      return {
        error: {
          message:
            'Use performForgotPasswordReset from this module for the forgot-password flow.',
        },
      };
    },
    []
  );

  const signOut = useCallback(async () => {
    try {
      await authClient.signOut();
    } catch {
      // ignore network errors on signout
    }
    setUser(null);
  }, []);

  const value = useMemo<AuthContextType>(
    () => ({
      user,
      isLoading,
      signIn,
      signInWithOtp: sendSignInOtpInternal,
      verifySignInOtp,
      signUp,
      verifySignUpOtp,
      forgotPassword,
      resetPassword,
      signOut,
      refreshSession,
    }),
    [
      user,
      isLoading,
      signIn,
      sendSignInOtpInternal,
      verifySignInOtp,
      signUp,
      verifySignUpOtp,
      forgotPassword,
      resetPassword,
      signOut,
      refreshSession,
    ]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuthContext() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuthContext must be used within an AuthProvider');
  }
  return context;
}