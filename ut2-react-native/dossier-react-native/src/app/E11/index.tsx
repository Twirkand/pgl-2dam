import { Link } from 'expo-router';
import { View } from 'react-native';

export default function Practica11Menu() {
  return (
    <View style={{ flex: 1, padding: 20, gap: 16 }}>
      <Link href="/E11/E11">Hook Personalizado</Link>
    </View>
  );
}