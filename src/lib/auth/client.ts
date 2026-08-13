import { createAuthClient } from 'better-auth/react';
import { expoClient } from '@better-auth/expo/client';
import type { BetterAuthClientPlugin } from 'better-auth';
import * as SecureStore from 'expo-secure-store';

const API_BASE_URL =
  process.env.EXPO_PUBLIC_BETTER_AUTH_URL ?? 'http://192.168.99.246:3000';

// The current installed pair of @better-auth/expo + better-auth publishes
// slightly mismatched plugin type signatures. Cast through any so the
// runtime plugin (which works correctly) satisfies the auth-client plugin list.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const expoClientPlugin = expoClient as unknown as (opts: any) => BetterAuthClientPlugin;

export const authClient = createAuthClient({
  baseURL: API_BASE_URL,
  plugins: [
    expoClientPlugin({
      scheme: 'hmsbooking',
      storagePrefix: 'hms-booking',
      storage: {
        getItem: (key: string): string | null => SecureStore.getItem(key),
        setItem: (key: string, value: string): void => {
          SecureStore.setItem(key, value);
        },
      },
    }),
  ],
});

export { API_BASE_URL };

/**
 * Send a sign-in OTP to the user's email (no password required).
 * Hits POST /email-otp/send-verification-otp with type='sign-in'.
 */
export async function sendSignInOtp(email: string) {
  return authClient.$fetch('/email-otp/send-verification-otp', {
    method: 'POST',
    body: { email, type: 'sign-in' },
  });
}

/**
 * Complete sign-in with the OTP delivered by `sendSignInOtp`.
 * Hits POST /sign-in/email-otp with `email` + `otp`.
 */
export async function signInWithOtp(args: { email: string; otp: string }) {
  return authClient.$fetch('/sign-in/email-otp', {
    method: 'POST',
    body: args,
  });
}

/**
 * Verify the email-ownership OTP that was sent at sign-up.
 * Hits POST /email-otp/verify-email.
 */
export async function verifyEmailOtp(args: { email: string; otp: string }) {
  return authClient.$fetch('/email-otp/verify-email', {
    method: 'POST',
    body: args,
  });
}

/**
 * Request that the server dispatch an email-verification OTP for `email`.
 * Used defensively after sign-up to ensure the user always receives a code
 * even if the server's `sendVerificationOnSignUp` hook didn't fire (or the
 * user missed the first email).
 * Hits POST /email-otp/send-verification-otp.
 */
export async function requestEmailVerificationOtp(email: string) {
  return authClient.$fetch('/email-otp/send-verification-otp', {
    method: 'POST',
    body: { email, type: 'email-verification' },
  });
}

/**
 * Request a forgot-password OTP for the given email.
 * Hits POST /forget-password/email-otp.
 */
export async function requestForgotPasswordOtp(email: string) {
  return authClient.$fetch('/forget-password/email-otp', {
    method: 'POST',
    body: { email },
  });
}

/**
 * Complete a password reset using the OTP + a new password.
 * Hits POST /email-otp/reset-password.
 */
export async function resetPasswordWithOtp(args: {
  email: string;
  otp: string;
  password: string;
}) {
  return authClient.$fetch('/email-otp/reset-password', {
    method: 'POST',
    body: args,
  });
}