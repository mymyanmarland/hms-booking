'use client';

import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react';
import * as SecureStore from 'expo-secure-store';

interface User {
  id: string;
  email: string;
  name: string;
}

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  signIn: (email: string, password: string) => Promise<{ error?: { message: string } }>;
  signUp: (email: string, password: string, name: string) => Promise<{ error?: { message: string } }>;
  signOut: () => Promise<void>;
  refreshSession: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const STORAGE_KEY = 'hms_user';

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadStoredUser();
  }, []);

  async function loadStoredUser() {
    try {
      const stored = await SecureStore.getItemAsync(STORAGE_KEY);
      if (stored) {
        setUser(JSON.parse(stored));
      }
    } catch {
      // Ignore errors
    } finally {
      setIsLoading(false);
    }
  }

  async function refreshSession() {
    await loadStoredUser();
  }

  const signIn = useCallback(async (email: string, password: string) => {
    // Mock implementation - replace with actual auth API call
    if (email && password.length >= 8) {
      const mockUser: User = {
        id: '1',
        email,
        name: email.split('@')[0],
      };
      await SecureStore.setItemAsync(STORAGE_KEY, JSON.stringify(mockUser));
      setUser(mockUser);
      return {};
    }
    return { error: { message: 'Invalid credentials' } };
  }, []);

  const signUp = useCallback(async (email: string, password: string, name: string) => {
    // Mock implementation - replace with actual auth API call
    if (email && password.length >= 8 && name) {
      const mockUser: User = {
        id: '1',
        email,
        name,
      };
      await SecureStore.setItemAsync(STORAGE_KEY, JSON.stringify(mockUser));
      setUser(mockUser);
      return {};
    }
    return { error: { message: 'Invalid registration data' } };
  }, []);

  const signOut = useCallback(async () => {
    await SecureStore.deleteItemAsync(STORAGE_KEY);
    setUser(null);
  }, []);

  return (
    <AuthContext.Provider value={{ user, isLoading, signIn, signUp, signOut, refreshSession }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuthContext() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuthContext must be used within an AuthProvider');
  }
  return context;
}
