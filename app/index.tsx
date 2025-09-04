import { Redirect } from 'expo-router';

export default function RootIndex() {
  // For now, redirect to Landing page
  // In the future, you can add logic here to check authentication state
  return <Redirect href="/Landing" />;
}
