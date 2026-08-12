import { useAuthContext } from '@/lib/auth/provider';

export function useSession() {
  const { user, isLoading, refreshSession } = useAuthContext();
  return {
    data: user ? { user } : null,
    isLoading,
    refresh: refreshSession,
  };
}