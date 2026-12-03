import { Stack } from 'expo-router';

export default function Practica07Layout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ title: 'Práctica 7' }} />
      <Stack.Screen name="CirculosFlexWrap" options={{ title: 'flexWrap y flexDirection' }} />
    </Stack>
  );
}
