import React from 'react';
import { ScrollView, StyleSheet, RefreshControl } from 'react-native';
import { Appbar, Snackbar } from 'react-native-paper';
import { QueryExample } from '@/components/QueryExample';
import { StoreExample } from '@/components/StoreExample';
import { DatabaseExample } from '@/components/DatabaseExample';
import { useAppStore } from '@/store/useAppStore';

/**
 * Home Screen
 * Demonstrates all the key features of the starter:
 * - TanStack Query (server state)
 * - Zustand (local state with MMKV)
 * - SQLite + Drizzle (local database)
 */
export default function HomeScreen() {
  const [refreshing, setRefreshing] = React.useState(false);
  const isSnackbarVisible = useAppStore((state) => state.isSnackbarVisible);
  const snackbarMessage = useAppStore((state) => state.snackbarMessage);
  const hideSnackbar = useAppStore((state) => state.hideSnackbar);

  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
    }, 1000);
  }, []);

  return (
    <>
      <Appbar.Header>
        <Appbar.Content title="React Native Starter" />
        <Appbar.Action icon="cog" onPress={() => console.log('Settings')} />
      </Appbar.Header>

      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.content}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
      >
        <QueryExample />
        <StoreExample />
        <DatabaseExample />
      </ScrollView>

      <Snackbar
        visible={isSnackbarVisible}
        onDismiss={hideSnackbar}
        duration={3000}
        action={{
          label: 'Dismiss',
          onPress: hideSnackbar,
        }}
      >
        {snackbarMessage}
      </Snackbar>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: 16,
  },
});
