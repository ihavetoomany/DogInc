import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Card, Text, Button, Switch } from 'react-native-paper';
import { useAppStore } from '@/store/useAppStore';

/**
 * Store Example Component
 * Demonstrates Zustand store with MMKV persistence
 */
export const StoreExample: React.FC = () => {
  const count = useAppStore((state) => state.count);
  const increment = useAppStore((state) => state.increment);
  const decrement = useAppStore((state) => state.decrement);
  const reset = useAppStore((state) => state.reset);

  const isDarkMode = useAppStore((state) => state.isDarkMode);
  const toggleTheme = useAppStore((state) => state.toggleTheme);

  const showSnackbar = useAppStore((state) => state.showSnackbar);

  return (
    <View>
      <Card style={styles.card}>
        <Card.Title title="Zustand Store Example" subtitle="Counter with MMKV persistence" />
        <Card.Content>
          <View style={styles.counterContainer}>
            <Text variant="displayMedium" style={styles.counterText}>
              {count}
            </Text>
            <Text variant="bodySmall" style={styles.helperText}>
              This value persists across app restarts
            </Text>
          </View>

          <View style={styles.buttonRow}>
            <Button mode="contained" onPress={increment} icon="plus">
              Increment
            </Button>
            <Button mode="outlined" onPress={decrement} icon="minus">
              Decrement
            </Button>
          </View>

          <Button mode="text" onPress={reset} style={styles.resetButton}>
            Reset
          </Button>
        </Card.Content>
      </Card>

      <Card style={styles.card}>
        <Card.Title title="Theme Toggle" subtitle="Dark mode preference (persisted)" />
        <Card.Content>
          <View style={styles.switchRow}>
            <View style={styles.switchLabel}>
              <Text variant="bodyLarge">Dark Mode</Text>
              <Text variant="bodySmall" style={styles.helperText}>
                {isDarkMode ? 'Enabled' : 'Disabled'}
              </Text>
            </View>
            <Switch value={isDarkMode} onValueChange={toggleTheme} />
          </View>
          <Text variant="bodySmall" style={styles.note}>
            Note: Toggle may not fully apply in this demo screen. Check the main app theme.
          </Text>
        </Card.Content>
      </Card>

      <Card style={styles.card}>
        <Card.Title title="Transient State" subtitle="Snackbar (not persisted)" />
        <Card.Content>
          <Button
            mode="contained"
            onPress={() => showSnackbar('This is a transient message!')}
          >
            Show Snackbar
          </Button>
          <Text variant="bodySmall" style={styles.helperText}>
            Snackbar state is not persisted to storage
          </Text>
        </Card.Content>
      </Card>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    marginBottom: 16,
  },
  counterContainer: {
    alignItems: 'center',
    marginVertical: 24,
  },
  counterText: {
    fontWeight: 'bold',
  },
  helperText: {
    marginTop: 8,
    opacity: 0.6,
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 12,
    marginBottom: 8,
  },
  resetButton: {
    marginTop: 8,
  },
  switchRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  switchLabel: {
    flex: 1,
  },
  note: {
    opacity: 0.6,
    fontStyle: 'italic',
  },
});
