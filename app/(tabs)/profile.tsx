import React from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { Appbar, Card, Text, Button, Avatar, List, Divider, Switch } from 'react-native-paper';
import { useAppStore } from '@/store/useAppStore';

/**
 * Profile Screen
 * Example screen showing user profile with settings
 */
export default function ProfileScreen() {
  const isDarkMode = useAppStore((state) => state.isDarkMode);
  const toggleTheme = useAppStore((state) => state.toggleTheme);
  const hasCompletedOnboarding = useAppStore((state) => state.hasCompletedOnboarding);
  const setOnboardingComplete = useAppStore((state) => state.setOnboardingComplete);

  return (
    <>
      <Appbar.Header>
        <Appbar.Content title="Profile" />
        <Appbar.Action icon="share" onPress={() => console.log('Share')} />
      </Appbar.Header>

      <ScrollView style={styles.container} contentContainerStyle={styles.content}>
        <Card style={styles.card}>
          <Card.Content style={styles.profileHeader}>
            <Avatar.Text size={80} label="JD" />
            <Text variant="headlineMedium" style={styles.name}>
              John Doe
            </Text>
            <Text variant="bodyMedium" style={styles.email}>
              john.doe@example.com
            </Text>
          </Card.Content>
          <Card.Actions>
            <Button mode="outlined" onPress={() => console.log('Edit Profile')}>
              Edit Profile
            </Button>
          </Card.Actions>
        </Card>

        <Card style={styles.card}>
          <Card.Title title="Settings" />
          <Card.Content>
            <List.Section>
              <List.Item
                title="Dark Mode"
                description={isDarkMode ? 'Enabled' : 'Disabled'}
                left={(props) => <List.Icon {...props} icon="theme-light-dark" />}
                right={() => <Switch value={isDarkMode} onValueChange={toggleTheme} />}
              />
              <Divider />
              <List.Item
                title="Onboarding Completed"
                description={hasCompletedOnboarding ? 'Yes' : 'No'}
                left={(props) => <List.Icon {...props} icon="check-circle" />}
                right={() => (
                  <Switch
                    value={hasCompletedOnboarding}
                    onValueChange={setOnboardingComplete}
                  />
                )}
              />
              <Divider />
              <List.Item
                title="Notifications"
                description="Push notifications"
                left={(props) => <List.Icon {...props} icon="bell" />}
                right={(props) => <List.Icon {...props} icon="chevron-right" />}
                onPress={() => console.log('Notifications')}
              />
              <Divider />
              <List.Item
                title="Privacy"
                description="Privacy settings"
                left={(props) => <List.Icon {...props} icon="lock" />}
                right={(props) => <List.Icon {...props} icon="chevron-right" />}
                onPress={() => console.log('Privacy')}
              />
            </List.Section>
          </Card.Content>
        </Card>

        <Card style={styles.card}>
          <Card.Title title="About" />
          <Card.Content>
            <View style={styles.infoRow}>
              <Text variant="bodyMedium">Version</Text>
              <Text variant="bodyMedium" style={styles.infoValue}>
                1.0.0
              </Text>
            </View>
            <View style={styles.infoRow}>
              <Text variant="bodyMedium">Build</Text>
              <Text variant="bodyMedium" style={styles.infoValue}>
                100
              </Text>
            </View>
          </Card.Content>
          <Card.Actions>
            <Button mode="text" onPress={() => console.log('Terms')}>
              Terms of Service
            </Button>
            <Button mode="text" onPress={() => console.log('Privacy')}>
              Privacy Policy
            </Button>
          </Card.Actions>
        </Card>

        <Button
          mode="contained"
          buttonColor="#BA1A1A"
          textColor="#FFFFFF"
          icon="logout"
          onPress={() => console.log('Logout')}
          style={styles.logoutButton}
        >
          Logout
        </Button>
      </ScrollView>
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
  card: {
    marginBottom: 16,
  },
  profileHeader: {
    alignItems: 'center',
    paddingVertical: 24,
  },
  name: {
    marginTop: 16,
  },
  email: {
    opacity: 0.7,
    marginTop: 4,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
  },
  infoValue: {
    opacity: 0.7,
  },
  logoutButton: {
    marginTop: 16,
    marginBottom: 32,
  },
});
