import { Redirect } from 'expo-router';

/**
 * Index Route
 * Redirects to the home tab
 */
export default function Index() {
  return <Redirect href="/(tabs)" />;
}
