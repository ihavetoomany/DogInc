import React from 'react';
import { View, StyleSheet, Platform } from 'react-native';
import { Appbar } from 'react-native-paper';

/**
 * My Resurs Screen
 */
export default function MyResursScreen() {
  return (
    <>
      <Appbar.Header>
        <Appbar.Content title="My Resurs" />
      </Appbar.Header>
      <View style={styles.container} />
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingBottom: Platform.OS === 'ios' ? 100 : 80, // Account for translucent tab bar
  },
});
