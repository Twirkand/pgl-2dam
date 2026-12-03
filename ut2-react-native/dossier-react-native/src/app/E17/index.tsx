import { Link } from 'expo-router';
import { View } from 'react-native';

export default function Practica17Menu() {
  return (
    <View style={{ flex: 1, padding: 20, gap: 16 }}>
      <Link href="/E17/E17">Tarjeta IMC</Link>
    </View>
  );
}