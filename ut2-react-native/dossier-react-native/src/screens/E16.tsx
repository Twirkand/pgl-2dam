import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';

type Producto = {
    id: string;
    nombre: string;
    precio: number;
    stock: number;
};

const Productos: Producto[] = [
    { id: '1', nombre: 'Teclado Mecánico', precio: 59.99, stock: 12 },
    { id: '2', nombre: 'Ratón Inalámbrico', precio: 24.5, stock: 30 },
    { id: '3', nombre: 'Monitor 24"', precio: 149.0, stock: 5 },
    { id: '4', nombre: 'Auriculares Gaming', precio: 39.95, stock: 18 },
    { id: '5', nombre: 'Alfombrilla XL', precio: 14.99, stock: 42 },
    { id: '6', nombre: 'Webcam Full HD', precio: 45.0, stock: 8 },
];

export default function ListaProductosScreen() {
    return (
        <View style={styles.contenedor}>
            <FlatList
                data={Productos}
                keyExtractor={(item) => item.id}
                ListHeaderComponent={
                    <Text style={styles.cabecera}>Lista Productos</Text>
                }
                renderItem={({ item, index }) => (
                    <View
                        style={[
                            styles.fila,
                            { backgroundColor: index % 2 === 0 ? '#e3f2fd' : '#ffffff' },
                        ]}
                    >
                        <Text style={styles.nombre}>{item.nombre}</Text>
                        <Text style={styles.detalle}>Precio: {item.precio.toFixed(2)}€</Text>
                        <Text style={styles.detalle}>Stock: {item.stock} unidades</Text>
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
    },
    cabecera: {
        fontSize: 26,
        fontWeight: 'bold',
        textAlign: 'center',
        marginBottom: 16,
    },
    fila: {
        padding: 14,
    },
    nombre: {
        fontSize: 18,
        fontWeight: 'bold',
    },
    detalle: {
        fontSize: 15,
        marginTop: 2,
    },
});
