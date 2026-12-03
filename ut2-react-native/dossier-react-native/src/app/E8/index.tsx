import { Link } from 'expo-router';
import { View } from 'react-native';

export default function Practica08Menu() {
  return (
    <View style={{ flex: 1, padding: 20, gap: 16 }}>
      <Link href="/E8/E8">Círculos dinámicos</Link>
    </View>
  );
}
