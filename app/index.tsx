import { Redirect } from 'expo-router';

/**
 * Index Route
 * Redirects to the tabs (Payments)
 */
export default function Index() {
  return <Redirect href="/(tabs)/payments" />;
}
