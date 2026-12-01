import React, { useState, useRef } from 'react';
import { Text, ScrollView, TouchableOpacity, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import CardPersona from '../components/CardPersona';

export default function PersonasIMCScreen() {
    const [ids, setIds] = useState<number[]>([1]);
    const contadorId = useRef(2);

    const agregarPersona = () => {
        setIds((actual) => [...actual, contadorId.current]);
        contadorId.current += 1;
    };

    const eliminarPersona = (idAEliminar: number) => {
        setIds((actual) => actual.filter((id) => id !== idAEliminar));
    };

    return (
        <SafeAreaView style={styles.contenedor}>
            <View style={styles.barraSuperior}>
                <Text style={styles.titulo}>Cálculo de IMC</Text>
                <TouchableOpacity style={styles.botonAgregar} onPress={agregarPersona}>
                    <Text style={styles.textoAgregar}>+</Text>
                </TouchableOpacity>
            </View>

            <ScrollView contentContainerStyle={styles.lista}>
                {ids.map((id) => (
                    <CardPersona
                        key={id}
                        id={id}
                        onEliminar={eliminarPersona}
                    />
                ))}
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    contenedor: {
        flex: 1,
        paddingHorizontal: 16,
        paddingTop: 20,
        backgroundColor: '#f5f5f5',
    },
    barraSuperior: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 16,
    },
    titulo: {
        fontSize: 22,
        fontWeight: 'bold',
    },
    botonAgregar: {
        backgroundColor: '#007AFF',
        width: 44,
        height: 44,
        borderRadius: 22,
        justifyContent: 'center',
        alignItems: 'center',
    },
    textoAgregar: {
        color: '#fff',
        fontSize: 26,
        fontWeight: 'bold',
    },
    lista: {
        paddingBottom: 24,
    },
});
