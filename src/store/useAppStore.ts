import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { mmkvAdapter } from './storage';

/**
 * App Store
 * Global Zustand store with MMKV persistence.
 * Use for local/UI state that needs to survive app restarts.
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
 * Create the store with MMKV persistence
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
      name: 'app-store', // Key in MMKV storage
      storage: createJSONStorage(() => mmkvAdapter),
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
 *   { name: 'auth-store', storage: createJSONStorage(() => mmkvAdapter) }
 * ));
 */
