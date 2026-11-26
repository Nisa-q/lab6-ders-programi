import React from 'react';
import { Stack } from 'expo-router';

import { colors } from '../theme';

export default function RootLayout() {

  return (
    <Stack
      screenOptions={{
        headerStyle: {
          backgroundColor: colors.yellow
        },
        headerTintColor: colors.blue,
        headerTitleStyle: {
          fontWeight: 'bold'
        },
        contentStyle: {
          backgroundColor: colors.white
        }
      }}
    >

      <Stack.Screen
        name="index"
        options={{ title: 'Ders Programı' }}
      />

      <Stack.Screen
        name="ders/[id]"
        options={{ title: 'Ders Detayı' }}
      />

    </Stack>
  );

}