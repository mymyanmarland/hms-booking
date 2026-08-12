import { useAuthContext } from '@/lib/auth/provider';

export function useSession() {
  const { refreshSession } = useAuthContext();

  async function refresh() {
    await refreshSession();
  }

  return { refresh };
}
