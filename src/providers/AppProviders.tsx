import React, { useEffect, useState } from 'react';
import { useColorScheme, View, ActivityIndicator } from 'react-native';
import { PaperProvider, Text } from 'react-native-paper';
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
  const [dbReady, setDbReady] = useState(false);

  // Initialize database on mount
  useEffect(() => {
    const initDatabase = async () => {
      try {
        console.log('🔄 Initializing database...');
        await runMigrations();
        console.log('✅ Database initialized');
        setDbReady(true);
      } catch (error) {
        console.error('❌ Database initialization failed:', error);
        // Still set ready to true to allow app to continue
        // User will see error in UI if database operations fail
        setDbReady(true);
      }
    };

    initDatabase();
  }, []);

  // Determine theme based on user preference or system setting
  // Priority: User preference > System preference
  const theme = isDarkMode ?? systemColorScheme === 'dark' ? darkTheme : lightTheme;

  // Show loading screen while database initializes
  if (!dbReady) {
    return (
      <GestureHandlerRootView style={{ flex: 1 }}>
        <PaperProvider theme={theme}>
          <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
            <ActivityIndicator size="large" />
            <Text style={{ marginTop: 16 }}>Initializing database...</Text>
          </View>
        </PaperProvider>
      </GestureHandlerRootView>
    );
  }

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <QueryClientProvider client={queryClient}>
        <PaperProvider theme={theme}>{children}</PaperProvider>
      </QueryClientProvider>
    </GestureHandlerRootView>
  );
};
