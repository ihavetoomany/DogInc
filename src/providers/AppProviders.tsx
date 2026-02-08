import React, { useEffect } from 'react';
import { useColorScheme } from 'react-native';
import { PaperProvider } from 'react-native-paper';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { lightTheme, darkTheme } from '@/theme/paperTheme';
import { useAppStore } from '@/store/useAppStore';
import { runMigrations } from '@/db/migrations';

/**
 * QueryClient Configuration
 * Global settings for TanStack Query
 */
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 60 * 1000, // 1 minute
      gcTime: 5 * 60 * 1000, // 5 minutes (was 'cacheTime' in v4)
      retry: 1,
      refetchOnWindowFocus: true,
      refetchOnReconnect: true,
    },
    mutations: {
      retry: 1,
    },
  },
});

/**
 * App Providers
 * Wraps the app with all necessary context providers:
 * - GestureHandlerRootView (required for Paper animations)
 * - PaperProvider (Material Design 3 theming)
 * - QueryClientProvider (TanStack Query)
 * - Database initialization
 */
export const AppProviders: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const systemColorScheme = useColorScheme();
  const isDarkMode = useAppStore((state) => state.isDarkMode);

  // Initialize database on mount
  useEffect(() => {
    const initDatabase = async () => {
      try {
        await runMigrations();
        console.log('✅ Database initialized');
      } catch (error) {
        console.error('❌ Database initialization failed:', error);
      }
    };

    initDatabase();
  }, []);

  // Determine theme based on user preference or system setting
  // Priority: User preference > System preference
  const theme = isDarkMode ?? systemColorScheme === 'dark' ? darkTheme : lightTheme;

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <QueryClientProvider client={queryClient}>
        <PaperProvider theme={theme}>{children}</PaperProvider>
      </QueryClientProvider>
    </GestureHandlerRootView>
  );
};
