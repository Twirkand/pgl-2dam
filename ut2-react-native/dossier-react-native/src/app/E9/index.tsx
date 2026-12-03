import { Link } from 'expo-router';
import { View } from 'react-native';

export default function Practica09Menu() {
  return (
    <View style={{ flex: 1, padding: 20, gap: 16 }}>
      <Link href="/E9/E9">Distribución, alineación e imágenes</Link>
    </View>
  );
}
