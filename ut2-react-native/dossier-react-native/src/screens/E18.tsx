import React, { useState } from 'react';
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    FlatList,
    StyleSheet,
    Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

type Emocion = 'feliz' | 'triste' | 'neutral';

type EntradaDiario = {
    id: string;
    texto: string;
    fechaHora: string;
    emocion: Emocion;
};

export default function E18() {
    const [texto, setTexto] = useState('');
    const [entradas, setEntradas] = useState<EntradaDiario[]>([]);

    const detectarEmocion = (mensaje: string): Emocion => {
        if (mensaje.includes(':-)')) return 'feliz';
        if (mensaje.includes(':-(')) return 'triste';
        return 'neutral';
    };

    const obtenerFechaHoraActual = (): string => {
        const ahora = new Date();
        const fecha = ahora.toLocaleDateString('es-ES');
        const hora = ahora.toLocaleTimeString('es-ES', {
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
        });
        return `${fecha} - ${hora}`;
    };

    const agregarEntrada = () => {
        const textoLimpio = texto.trim();
        if (textoLimpio === '') {
            Alert.alert('Aviso', 'Escribe algo antes de guardar la entrada.');
            return;
        }

        const nuevaEntrada: EntradaDiario = {
            id: Date.now().toString(),
            texto: textoLimpio,
            fechaHora: obtenerFechaHoraActual(),
            emocion: detectarEmocion(textoLimpio),
        };

        setEntradas((actuales) => [nuevaEntrada, ...actuales]);
        setTexto('');
    };

    const renderIconoEmocion = (emocion: Emocion) => {
        if (emocion === 'feliz') {
            return <Ionicons name="happy-outline" size={32} color="#2e7d32" />;
        }
        if (emocion === 'triste') {
            return <Ionicons name="sad-outline" size={32} color="#c62828" />;
        }
        return <Ionicons name="ellipse-outline" size={32} color="#757575" />;
    };

    return (
        <View style={styles.contenedor}>
            <Text style={styles.titulo}>Diario de Emociones</Text>

            <TextInput
                style={styles.input}
                placeholder="¿Cómo te sientes hoy? Usa :-) o :-("
                value={texto}
                onChangeText={setTexto}
                multiline
            />

            <TouchableOpacity style={styles.boton} onPress={agregarEntrada}>
                <Text style={styles.textoBoton}>Guardar entrada</Text>
            </TouchableOpacity>

            <FlatList
                data={entradas}
                keyExtractor={(item) => item.id}
                contentContainerStyle={styles.lista}
                ListEmptyComponent={
                    <Text style={styles.vacio}>No hay entradas guardadas todavía.</Text>
                }
                renderItem={({ item }) => (
                    <View style={styles.tarjeta}>
                        <View style={styles.cabeceraTarjeta}>
                            <Text style={styles.fecha}>{item.fechaHora}</Text>
                            {renderIconoEmocion(item.emocion)}
                        </View>
                        <Text style={styles.textoEntrada}>{item.texto}</Text>
                    </View>
                )}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    contenedor: {
        flex: 1,
        padding: 16,
        backgroundColor: '#f5f5f5',
    },
    titulo: {
        fontSize: 22,
        fontWeight: 'bold',
        marginBottom: 12,
        textAlign: 'center',
    },
    input: {
        backgroundColor: '#fff',
        borderWidth: 1,
        borderColor: '#ccc',
        borderRadius: 8,
        padding: 12,
        minHeight: 80,
        textAlignVertical: 'top',
        fontSize: 16,
        marginBottom: 10,
    },
    boton: {
        backgroundColor: '#007AFF',
        padding: 14,
        borderRadius: 8,
        alignItems: 'center',
        marginBottom: 16,
    },
    textoBoton: {
        color: '#fff',
        fontSize: 16,
        fontWeight: 'bold',
    },
    lista: {
        paddingBottom: 20,
    },
    vacio: {
        textAlign: 'center',
        color: '#888',
        marginTop: 20,
        fontSize: 15,
    },
    tarjeta: {
        backgroundColor: '#fff',
        padding: 14,
        borderRadius: 8,
        marginBottom: 10,
        borderWidth: 1,
        borderColor: '#e0e0e0',
    },
    cabeceraTarjeta: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 6,
    },
    fecha: {
        fontSize: 13,
        color: '#666',
        fontWeight: '600',
    },
    textoEntrada: {
        fontSize: 16,
        color: '#222',
    },
});
