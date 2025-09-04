// This file is located at: app/(app)/index.tsx

import { Redirect } from 'expo-router';

export default function AppIndex() {
  // This component will automatically redirect to the "home" tab screen.
  return <Redirect href="/home" />;
}