import { Link } from 'expo-router';
import { View } from 'react-native';

export default function Practica19Menu() {
  return (
    <View style={{ flex: 1, padding: 20, gap: 16 }}>
      <Link href="/E19/E19">Insertar Emoticonos</Link>
    </View>
  );
}