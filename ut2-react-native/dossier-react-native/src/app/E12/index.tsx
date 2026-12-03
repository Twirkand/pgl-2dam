import { Link } from 'expo-router';
import { View } from 'react-native';

export default function Practica12Menu() {
  return (
    <View style={{ flex: 1, padding: 20, gap: 16 }}>
      <Link href="/E12/E12">Color Aleatorio</Link>
    </View>
  );
}