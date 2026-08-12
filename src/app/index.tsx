'use client';

import { Redirect } from 'expo-router';
import { useAuthContext } from '@/lib/auth/provider';

export default function RootScreen() {
  const { user, isLoading } = useAuthContext();

  if (isLoading) {
    return null;
  }

  if (!user) {
    return <Redirect href="/login" />;
  }

  return <Redirect href="/(tabs)" />;
}
