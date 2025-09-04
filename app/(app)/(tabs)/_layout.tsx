import { Stack } from 'expo-router';

export default function TabLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="home" />
      <Stack.Screen name="news" />
      <Stack.Screen name="learning" />
      <Stack.Screen name="events" />
      <Stack.Screen name="work" />
      <Stack.Screen name="profile" />
    </Stack>
  );
}
