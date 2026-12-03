import { Link } from 'expo-router';
import { View } from 'react-native';

export default function Practica07Menu() {
  return (
    <View style={{ flex: 1, padding: 20, gap: 16 }}>
      <Link href="/E7/E7">Nombre y estilos personalizados</Link>
    </View>
  );
}
