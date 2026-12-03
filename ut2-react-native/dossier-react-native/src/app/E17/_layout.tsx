import { Stack } from 'expo-router';

export default function Practica17Layout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ title: 'Práctica 17' }} />
      <Stack.Screen name="TarjetasIMC" options={{ title: 'TarjetasIMC' }} />
    </Stack>
  );
}
