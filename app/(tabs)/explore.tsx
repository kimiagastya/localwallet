// This file is hidden from tabs but kept for compatibility
// Redirect to home if somehow accessed
import { Redirect } from 'expo-router';

export default function ExploreScreen() {
  return <Redirect href="/" />;
}
