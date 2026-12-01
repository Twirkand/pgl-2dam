import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';

type CardPersonaProps = {
    id: number;
    onEliminar: (id: number) => void;
};

export default function CardPersona({ id, onEliminar }: CardPersonaProps) {
    const [nombre, setNombre] = useState('');
    const [altura, setAltura] = useState('');
    const [peso, setPeso] = useState('');

    const calcularIMC = (): string => {
        const pesoNum = parseFloat(peso.replace(',', '.'));
        const alturaNum = parseFloat(altura.replace(',', '.'));

        if (isNaN(pesoNum) || isNaN(alturaNum) || pesoNum <= 0 || alturaNum <= 0) {
            return '--';
        }

        const imc = pesoNum / (alturaNum * alturaNum);
        return imc.toFixed(2);
    };

    return (
        <View style={styles.card}>
            <View style={styles.cabecera}>
                <Text style={styles.idTexto}>Persona #{id}</Text>
                <TouchableOpacity
                    style={styles.botonEliminar}
                    onPress={() => onEliminar(id)}
                >
                    <Text style={styles.textoEliminar}>Eliminar</Text>
                </TouchableOpacity>
            </View>

            <TextInput
                style={styles.input}
                placeholder="Nombre"
                value={nombre}
                onChangeText={setNombre}
            />

            <View style={styles.filaInputs}>
                <TextInput
                    style={[styles.input, styles.inputMitad]}
                    placeholder="Altura (m) ej: 1.75"
                    keyboardType="numeric"
                    value={altura}
                    onChangeText={setAltura}
                />
                <TextInput
                    style={[styles.input, styles.inputMitad]}
                    placeholder="Peso (kg) ej: 70"
                    keyboardType="numeric"
                    value={peso}
                    onChangeText={setPeso}
                />
            </View>

            <Text style={styles.resultado}>IMC: {calcularIMC()}</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    card: {
        backgroundColor: '#ffffff',
        padding: 16,
        borderRadius: 10,
        marginBottom: 12,
        borderWidth: 1,
        borderColor: '#ddd',
        gap: 10,
    },
    cabecera: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    idTexto: {
        fontWeight: 'bold',
        fontSize: 16,
        color: '#333',
    },
    botonEliminar: {
        backgroundColor: '#ff3b30',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 6,
    },
    textoEliminar: {
        color: '#fff',
        fontWeight: '600',
        fontSize: 13,
    },
    input: {
        borderWidth: 1,
        borderColor: '#ccc',
        borderRadius: 6,
        padding: 8,
        fontSize: 15,
    },
    filaInputs: {
        flexDirection: 'row',
        gap: 10,
    },
    inputMitad: {
        flex: 1,
    },
    resultado: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#007AFF',
        marginTop: 4,
    },
});
