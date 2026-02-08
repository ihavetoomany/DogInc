import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

/**
 * App Store
 * Global Zustand store with AsyncStorage persistence.
 * Compatible with Expo Go (no native code required).
 * 
 * NOTE: For better performance, you can switch to MMKV by:
 * 1. Using a development build (expo-dev-client)
 * 2. Installing: npx expo install react-native-mmkv
 * 3. Updating storage.ts to use MMKV
 */

// Define your store state interface
interface AppState {
  // Example: Counter
  count: number;
  increment: () => void;
  decrement: () => void;
  reset: () => void;

  // Example: Theme preference
  isDarkMode: boolean;
  toggleTheme: () => void;
  setDarkMode: (isDark: boolean) => void;

  // Example: User preferences
  hasCompletedOnboarding: boolean;
  setOnboardingComplete: (completed: boolean) => void;

  // Example: UI state
  isSnackbarVisible: boolean;
  snackbarMessage: string;
  showSnackbar: (message: string) => void;
  hideSnackbar: () => void;
}

/**
 * Create the store with AsyncStorage persistence
 */
export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      // Counter state
      count: 0,
      increment: () => set((state) => ({ count: state.count + 1 })),
      decrement: () => set((state) => ({ count: state.count - 1 })),
      reset: () => set({ count: 0 }),

      // Theme state
      isDarkMode: false,
      toggleTheme: () => set((state) => ({ isDarkMode: !state.isDarkMode })),
      setDarkMode: (isDark: boolean) => set({ isDarkMode: isDark }),

      // Onboarding state
      hasCompletedOnboarding: false,
      setOnboardingComplete: (completed: boolean) =>
        set({ hasCompletedOnboarding: completed }),

      // Snackbar state (not persisted, see partialize below)
      isSnackbarVisible: false,
      snackbarMessage: '',
      showSnackbar: (message: string) =>
        set({ isSnackbarVisible: true, snackbarMessage: message }),
      hideSnackbar: () => set({ isSnackbarVisible: false, snackbarMessage: '' }),
    }),
    {
      name: 'app-store', // Key in AsyncStorage
      storage: createJSONStorage(() => AsyncStorage),
      // Only persist specific keys (exclude transient UI state)
      partialize: (state) => ({
        count: state.count,
        isDarkMode: state.isDarkMode,
        hasCompletedOnboarding: state.hasCompletedOnboarding,
        // Don't persist snackbar state
      }),
    }
  )
);

/**
 * Example: Multiple stores (if you want to split concerns)
 * You can create separate stores for different domains:
 *
 * export const useAuthStore = create(persist(
 *   (set) => ({
 *     user: null,
 *     token: null,
 *     login: (user, token) => set({ user, token }),
 *     logout: () => set({ user: null, token: null }),
 *   }),
 *   { name: 'auth-store', storage: createJSONStorage(() => AsyncStorage) }
 * ));
 */
