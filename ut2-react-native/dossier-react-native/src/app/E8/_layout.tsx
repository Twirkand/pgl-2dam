import { Stack } from 'expo-router';

export default function Practica08Layout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ title: 'Práctica 8' }} />
      <Stack.Screen name="CirculosDinamicos" options={{ title: 'Círculos dinámicos' }} />
    </Stack>
  );
}
