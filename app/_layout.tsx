import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React from 'react';
import { colors } from '../src/theme';

export default function RootLayout() {
  return (
    <>
      <StatusBar style="light" />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: colors.bg },
          headerTintColor: colors.text,
          headerTitleStyle: { fontWeight: '600' },
          headerShadowVisible: false,
          contentStyle: { backgroundColor: colors.bg },
          animation: 'fade',
        }}
      >
        <Stack.Screen name="index" options={{ headerShown: false }} />
        <Stack.Screen name="log" options={{ title: 'Today' }} />
        <Stack.Screen name="fog" options={{ title: 'Your pattern' }} />
        <Stack.Screen name="library" options={{ title: 'Straight answers' }} />
        <Stack.Screen name="doctor-prep" options={{ title: 'For the appointment' }} />
      </Stack>
    </>
  );
}
