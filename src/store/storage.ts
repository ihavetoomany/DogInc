import { MMKV } from 'react-native-mmkv';

/**
 * MMKV Storage Instance
 * Fast, synchronous key-value storage (10-30x faster than AsyncStorage)
 */

export const storage = new MMKV({
  id: 'app-storage',
  // Optional encryption key (uncomment for encrypted storage)
  // encryptionKey: 'your-encryption-key-here',
});

/**
 * Zustand MMKV Adapter
 * Makes Zustand stores persist to MMKV
 */
export const mmkvAdapter = {
  getItem: (name: string): string | null => {
    const value = storage.getString(name);
    return value ?? null;
  },
  setItem: (name: string, value: string): void => {
    storage.set(name, value);
  },
  removeItem: (name: string): void => {
    storage.delete(name);
  },
};
