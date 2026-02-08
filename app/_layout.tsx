import React from 'react';
import { Stack } from 'expo-router';
import { AppProviders } from '@/providers/AppProviders';
import { StatusBar } from 'expo-status-bar';
import 'react-native-gesture-handler';

/**
 * Root Layout
 * Sets up the app-wide providers and navigation structure
 */
export default function RootLayout() {
  return (
    <AppProviders>
      <StatusBar style="auto" />
      <Stack
        screenOptions={{
          headerShown: false,
        }}
      >
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      </Stack>
    </AppProviders>
  );
}
