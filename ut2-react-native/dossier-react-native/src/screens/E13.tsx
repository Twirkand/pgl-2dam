import React from "react";
import { useState } from 'react';
import { View, Button, Modal, TextInput, Alert, StyleSheet } from 'react-native';

const coloresValidos = [
  'red', 'blue', 'green', 'orange', 'purple', 'pink', 'yellow', 'brown',
  'black', 'white', 'gray', 'lightblue', 'lightgreen', 'cyan', 'gold',
];

function esColorValido(color: string) {
  const texto = color.trim().toLowerCase();
  const hexadecimal = /^#([0-9a-f]{3}|[0-9a-f]{6})$/;
  return coloresValidos.includes(texto) || hexadecimal.test(texto);
}

export default function IntroducirColorScreen() {
  const [fondo, setFondo] = useState('white');
  const [visible, setVisible] = useState(false);
  const [colorEscrito, setColorEscrito] = useState('lightblue');

  const aceptar = () => {
    if (!esColorValido(colorEscrito)) {
      Alert.alert('Color no válido', 'Escribe un color en inglés (red, blue...) o en hexadecimal (#ff0000).');
      return;
    }
    setFondo(colorEscrito.trim().toLowerCase());
    setVisible(false);
  };

  return (
    <View style={[styles.contenedor, { backgroundColor: fondo }]}>
      <Button title="Cambiar de color" onPress={() => setVisible(true)} />

      <Modal
        visible={visible}
        transparent
        animationType="fade"
        onRequestClose={() => setVisible(false)}
      >
        <View style={styles.modalFondo}>
          <View style={styles.modalCaja}>
            <TextInput
              style={styles.input}
              value={colorEscrito}
              onChangeText={setColorEscrito}
              placeholder="Color CSS"
              autoCapitalize="none"
            />
            <Button title="Cancelar" onPress={() => setVisible(false)} />
            <Button title="Aceptar" onPress={aceptar} />
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalFondo: {
    flex: 1,
    justifyContent: 'center',
    padding: 24,
    backgroundColor: '#0008',
  },
  modalCaja: {
    padding: 20,
    backgroundColor: 'white',
    borderRadius: 12,
    gap: 10,
  },
  input: {
    borderWidth: 1,
    borderColor: 'gray',
    borderRadius: 6,
    padding: 8,
  },
});