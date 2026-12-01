import React from "react";
import { useState } from 'react';
import { View, Button, Alert, StyleSheet } from 'react-native';

const colores = ['red', 'blue', 'green', 'orange', 'purple', 'pink', 'yellow', 'brown'];

export default function ColorAleatorioScreen() {
  const [fondo, setFondo] = useState('white');

  const cambiarColor = () => {
    const posicion = Math.floor(Math.random() * colores.length);
    const colorPropuesto = colores[posicion];

    Alert.alert('Cambiar color', 'Se propone el color ' + colorPropuesto + '. ¿Aplicar el nuevo fondo?', [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Aceptar', onPress: () => setFondo(colorPropuesto) },
    ]);
  };

  return (
    <View style={[styles.contenedor, { backgroundColor: fondo }]}>
      <Button title="Cambiar de color" onPress={cambiarColor} />
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});