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

type BotonEmocion = {
    id: string;
    icono: keyof typeof Ionicons.glyphMap;
    color: string;
    secuencia: string;
};

type EntradaDiario = {
    id: string;
    texto: string;
    fechaHora: string;
    icono: keyof typeof Ionicons.glyphMap;
    colorIcono: string;
};

const EMOCIONES: BotonEmocion[] = [
    { id: '1', icono: 'happy-outline', color: '#2e7d32', secuencia: ':-)' },
    { id: '2', icono: 'sad-outline', color: '#c62828', secuencia: ':-(' },
    { id: '3', icono: 'heart-outline', color: '#d81b60', secuencia: '<3' },
    { id: '4', icono: 'thumbs-up-outline', color: '#007AFF', secuencia: '(y)' },
    { id: '5', icono: 'alert-circle-outline', color: '#ef6c00', secuencia: ':-O' },
];

export default function DiarioConIconosScreen() {
    const [texto, setTexto] = useState('');
    const [entradas, setEntradas] = useState<EntradaDiario[]>([]);

    const insertarEmocion = (secuencia: string) => {
        setTexto((actual) => actual + ' ' + secuencia);
    };

    const detectarEmocion = (mensaje: string) => {
        const encontrada = EMOCIONES.find((e) => mensaje.includes(e.secuencia));
        if (encontrada) {
            return { icono: encontrada.icono, colorIcono: encontrada.color };
        }
        return { icono: 'ellipse-outline' as const, colorIcono: '#757575' };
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

    const guardarEntrada = () => {
        const textoLimpio = texto.trim();
        if (textoLimpio === '') {
            Alert.alert('Aviso', 'Escribe algo antes de guardar.');
            return;
        }

        const { icono, colorIcono } = detectarEmocion(textoLimpio);

        const nuevaEntrada: EntradaDiario = {
            id: Date.now().toString(),
            texto: textoLimpio,
            fechaHora: obtenerFechaHoraActual(),
            icono,
            colorIcono,
        };

        setEntradas((actuales) => [nuevaEntrada, ...actuales]);
        setTexto('');
    };

    return (
        <View style={styles.contenedor}>
            <Text style={styles.titulo}>Diario de Emociones</Text>

            {/* Fila de iconos encima del TextInput */}
            <View style={styles.filaIconos}>
                {EMOCIONES.map((item) => (
                    <TouchableOpacity
                        key={item.id}
                        style={styles.botonIcono}
                        onPress={() => insertarEmocion(item.secuencia)}
                    >
                        <Ionicons name={item.icono} size={32} color={item.color} />
                        <Text style={styles.etiquetaIcono}>{item.secuencia}</Text>
                    </TouchableOpacity>
                ))}
            </View>

            {/* Campo de texto controlado */}
            <TextInput
                style={styles.input}
                placeholder="Pulsa un icono o escribe tu entrada..."
                value={texto}
                onChangeText={setTexto}
                multiline
            />

            {/* Botón para guardar la entrada */}
            <TouchableOpacity style={styles.botonGuardar} onPress={guardarEntrada}>
                <Text style={styles.textoBoton}>Guardar</Text>
            </TouchableOpacity>

            {/* Lista de entradas guardadas */}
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
                            <Ionicons name={item.icono} size={28} color={item.colorIcono} />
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
    filaIconos: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        backgroundColor: '#fff',
        paddingVertical: 10,
        borderRadius: 10,
        borderWidth: 1,
        borderColor: '#ddd',
        marginBottom: 10,
    },
    botonIcono: {
        alignItems: 'center',
        paddingHorizontal: 8,
    },
    etiquetaIcono: {
        fontSize: 12,
        color: '#555',
        marginTop: 4,
        fontWeight: '600',
    },
    input: {
        backgroundColor: '#fff',
        borderWidth: 1,
        borderColor: '#ccc',
        borderRadius: 8,
        padding: 12,
        minHeight: 85,
        textAlignVertical: 'top',
        fontSize: 16,
        marginBottom: 10,
    },
    botonGuardar: {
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
