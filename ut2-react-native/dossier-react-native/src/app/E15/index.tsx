import { Link } from 'expo-router';
import { View } from 'react-native';

export default function Practica15Menu() {
  return (
    <View style={{ flex: 1, padding: 20, gap: 16 }}>
      <Link href="/E15/E15">Listas</Link>
    </View>
  );
}