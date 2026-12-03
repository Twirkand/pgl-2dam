import { Link } from 'expo-router';
import { View } from 'react-native';

export default function Practica13Menu() {
  return (
    <View style={{ flex: 1, padding: 20, gap: 16 }}>
      <Link href="/E13/E13">Introducir Color</Link>
    </View>
  );
}