import '@testing-library/jest-dom/vitest';
import { afterEach, beforeEach } from 'vitest';
import { cleanup } from '@testing-library/react';

// Newer Node versions ship an experimental `localStorage` global that is
// unusable without `--localstorage-file` and shadows jsdom's implementation.
// Fall back to a simple in-memory Storage when that happens.
function createMemoryStorage(): Storage {
  const data = new Map<string, string>();
  return {
    get length() {
      return data.size;
    },
    clear: () => data.clear(),
    getItem: (key) => data.get(key) ?? null,
    key: (index) => Array.from(data.keys())[index] ?? null,
    removeItem: (key) => void data.delete(key),
    setItem: (key, value) => void data.set(key, String(value)),
  };
}

let storageAvailable = true;
try {
  storageAvailable = typeof globalThis.localStorage?.clear === 'function';
} catch {
  storageAvailable = false;
}
if (!storageAvailable) {
  Object.defineProperty(globalThis, 'localStorage', {
    value: createMemoryStorage(),
    configurable: true,
    writable: true,
  });
}

beforeEach(() => {
  localStorage.clear();
});

afterEach(() => {
  cleanup();
});
