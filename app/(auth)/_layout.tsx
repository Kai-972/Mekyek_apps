import { Stack } from 'expo-router';
import { Platform } from 'react-native';

export default function AuthLayout() {
  return (
    <Stack 
      screenOptions={{
        headerShown: false,
        contentStyle: { 
          backgroundColor: '#f8fafc',
        },
        animation: Platform.OS === 'ios' ? 'default' : 'fade',
      }}
    >
      <Stack.Screen 
        name="index" 
        options={{
          contentStyle: { backgroundColor: '#f8fafc' },
        }}
      />
      <Stack.Screen 
        name="login" 
        options={{
          contentStyle: { backgroundColor: '#f8fafc' },
        }}
      />
      <Stack.Screen 
        name="forgot-password" 
        options={{
          contentStyle: { backgroundColor: '#f8fafc' },
        }}
      />
      {/*
      <Stack.Screen 
        name="options" 
        options={{
          contentStyle: { backgroundColor: '#f8fafc' },
        }}
      />
      */}
    </Stack>
  );
}