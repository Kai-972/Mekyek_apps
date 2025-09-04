// This file is located at: app/(app)/_layout.tsx

import { Slot } from 'expo-router';

// This is the layout for the (app) group.
// It renders the child route (in this case, the tabs).
export default function AppLayout() {
  return <Slot />;
}