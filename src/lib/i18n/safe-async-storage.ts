/**
 * Persistent key-value storage abstraction for the locale preference.
 *
 * The plan originally used `@react-native-async-storage/async-storage` for
 * persistence, but the package's module-evaluation throws synchronously when
 * its native binding hasn't been linked yet (typical after `expo install` but
 * before `expo prebuild` + a native rebuild). The throw happens *outside* of
 * any try/catch we can wrap around the call site, so the entire JS bundle
 * emits a red-box error and the app cannot run.
 *
 * To avoid that, this module detects at runtime whether the real AsyncStorage
 * package can be required without throwing, and falls back to an in-memory
 * implementation otherwise. As soon as the user runs `expo prebuild` +
 * rebuilds the native app, `require('@react-native-async-storage/async-storage')`
 * will succeed and we'll transparently switch to the real thing. The in-memory
 * fallback is otherwise identical to the AsyncStorage API surface we use.
 */

type AsyncStorageStatic = {
  getItem(key: string): Promise<string | null>;
  setItem(key: string, value: string): Promise<void>;
  removeItem(key: string): Promise<void>;
};

let memStore = new Map<string, string>();

function createMemoryStorage(): AsyncStorageStatic {
  return {
    getItem: async (key: string) => memStore.get(key) ?? null,
    setItem: async (key: string, value: string) => {
      memStore.set(key, value);
    },
    removeItem: async (key: string) => {
      memStore.delete(key);
    },
  };
}

let cached: AsyncStorageStatic | null = null;
let lastResolutionUsedFallback: boolean | undefined;

/** Resolves a usable storage backend, preferring the real AsyncStorage
 *  package when it can be required without throwing. Returns an
 *  AsyncStorageStatic-compatible object either way. */
export function getLocaleStorage(): AsyncStorageStatic {
  if (cached) return cached;

  // 1. Try the real AsyncStorage. If the package isn't installed yet or its
  //    native binding is missing (typical on a stale dev build), require()
  //    will throw — fall back to the in-memory implementation.
  try {
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const mod: unknown = require('@react-native-async-storage/async-storage');
    const candidate: unknown =
      mod && typeof mod === 'object' && 'default' in mod
        ? (mod as { default: unknown }).default
        : mod;
    if (
      candidate &&
      typeof (candidate as AsyncStorageStatic).getItem === 'function' &&
      typeof (candidate as AsyncStorageStatic).setItem === 'function'
    ) {
      cached = candidate as AsyncStorageStatic;
      lastResolutionUsedFallback = false;
      return cached;
    }
  } catch {
    // Expected when AsyncStorage isn't linked. Fall through to the shim.
  }

  cached = createMemoryStorage();
  lastResolutionUsedFallback = true;
  return cached;
}

/** Diagnostic flag: true while we're serving the in-memory fallback (the
 *  user's preference will not persist across app restarts). */
export function isUsingInMemoryFallback(): boolean {
  if (cached === null) {
    getLocaleStorage();
  }
  return lastResolutionUsedFallback === true;
}