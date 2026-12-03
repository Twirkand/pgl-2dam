import { Stack } from 'expo-router';

export default function Practica09Layout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ title: 'Práctica 9 - Apartados' }} />
      <Stack.Screen name="Distribucion" options={{ title: 'Distribución, alineación e imágenes' }} />
    </Stack>
  );
}
