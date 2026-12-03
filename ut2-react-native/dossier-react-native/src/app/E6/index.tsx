import { Link } from 'expo-router';
import { View } from 'react-native';

export default function Practica01Menu() {
    return (
        <View style={{ flex: 1, padding: 20, gap: 16 }}>
            <Link href="/E3/E3">Contador</Link>
        </View>
    );
}