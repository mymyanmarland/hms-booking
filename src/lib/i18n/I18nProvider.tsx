'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';

import { en } from '@/lib/i18n/locales/en';
import { my } from '@/lib/i18n/locales/my';
import { getLocaleStorage, isUsingInMemoryFallback } from '@/lib/i18n/safe-async-storage';
import {
  DEFAULT_LOCALE,
  SUPPORTED_LOCALES,
  type Locale,
  type TranslationKey,
  type Translations,
} from '@/lib/i18n/types';

const STORAGE_KEY = '@hms-booking/locale';

const DICTIONARIES: Record<Locale, Translations> = { en, my };

interface I18nContextValue {
  locale: Locale;
  setLocale: (next: Locale) => Promise<void>;
  /** Translation lookup. Falls back to English, then to the key itself. */
  t: (key: TranslationKey) => string;
  /** Whether the active locale is Myanmar (drives font selection). */
  isMyanmar: boolean;
  /** True until the persisted locale has been read from storage. */
  isHydrating: boolean;
  /** True while the storage backend is the in-memory fallback (preference
   *  won't survive an app restart). Useful for diagnostics. */
  isPersistenceDisabled: boolean;
}

const I18nContext = createContext<I18nContextValue | undefined>(undefined);

function isSupportedLocale(value: unknown): value is Locale {
  return typeof value === 'string' && (SUPPORTED_LOCALES as ReadonlyArray<string>).includes(value);
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(DEFAULT_LOCALE);
  const [isHydrating, setIsHydrating] = useState<boolean>(true);
  // Resolve once at mount; the underlying `require()` is wrapped in try/catch
  // by `getLocaleStorage`, so this never throws even when the native module
  // is missing.
  const storage = useMemo(() => getLocaleStorage(), []);
  const isPersistenceDisabled = useMemo(() => isUsingInMemoryFallback(), []);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const stored = await storage.getItem(STORAGE_KEY);
        if (!cancelled && isSupportedLocale(stored)) {
          setLocaleState(stored);
        }
      } catch {
        // Storage failures (e.g. on web private mode) silently fall back to
        // the default locale.
      } finally {
        if (!cancelled) setIsHydrating(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [storage]);

  const setLocale = useCallback(
    async (next: Locale) => {
      setLocaleState(next);
      try {
        await storage.setItem(STORAGE_KEY, next);
      } catch {
        // Same rationale as the read path — best-effort persistence.
      }
    },
    [storage]
  );

  const t = useCallback(
    (key: TranslationKey) => {
      const dict = DICTIONARIES[locale] ?? DICTIONARIES[DEFAULT_LOCALE];
      const value = dict[key];
      if (typeof value === 'string' && value.length > 0) return value;
      const fallback = DICTIONARIES[DEFAULT_LOCALE][key];
      if (typeof fallback === 'string' && fallback.length > 0) return fallback;
      return key;
    },
    [locale]
  );

  const value = useMemo<I18nContextValue>(
    () => ({
      locale,
      setLocale,
      t,
      isMyanmar: locale === 'my',
      isHydrating,
      isPersistenceDisabled,
    }),
    [locale, setLocale, t, isHydrating, isPersistenceDisabled]
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useLocale(): I18nContextValue {
  const ctx = useContext(I18nContext);
  if (ctx === undefined) {
    throw new Error('useLocale must be used within an I18nProvider');
  }
  return ctx;
}

export { SUPPORTED_LOCALES, DEFAULT_LOCALE, LOCALE_LABELS } from '@/lib/i18n/types';
export type { Locale, TranslationKey } from '@/lib/i18n/types';
