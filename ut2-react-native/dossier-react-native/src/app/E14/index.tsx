import { Link } from 'expo-router';
import { View } from 'react-native';

export default function Practica14Menu() {
  return (
    <View style={{ flex: 1, padding: 20, gap: 16 }}>
      <Link href="/E14/E14">Borde Activado</Link>
    </View>
  );
}