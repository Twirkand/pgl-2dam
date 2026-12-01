import React from "react";
import { useState } from 'react';
import { View, Text, TextInput, Switch, Button, Alert, StyleSheet } from 'react-native';

type DatosPersona = {
  nombre: string;
  edad: string;
  casado: boolean;
  jubilado: boolean;
};

export default function FormularioPersonaScreen() {
  const [datos, setDatos] = useState<DatosPersona>({
    nombre: '',
    edad: '',
    casado: false,
    jubilado: false,
  });
  const [resumen, setResumen] = useState<DatosPersona | null>(null);

  function cambiarCampo<K extends keyof DatosPersona>(campo: K, valor: DatosPersona[K]) {
    setDatos(actual => ({ ...actual, [campo]: valor }));
  }

  const enviar = () => {
    if (datos.nombre.trim() === '') {
      Alert.alert('Error', 'El nombre no puede estar vacío');
      return;
    }
    const edadNumero = Number(datos.edad);
    if (datos.edad.trim() === '' || isNaN(edadNumero) || edadNumero < 0) {
      Alert.alert('Error', 'La edad no es válida');
      return;
    }
    setResumen(datos);
  };

  return (
    <View style={styles.contenedor}>
      <Text style={styles.etiqueta}>Nombre</Text>
      <TextInput
        style={styles.input}
        value={datos.nombre}
        onChangeText={v => cambiarCampo('nombre', v)}
        placeholder="Nombre"
      />

      <Text style={styles.etiqueta}>Edad</Text>
      <TextInput
        style={styles.input}
        value={datos.edad}
        onChangeText={v => cambiarCampo('edad', v)}
        placeholder="Edad"
        keyboardType="numeric"
      />

      <View style={styles.filaSwitch}>
        <Text style={styles.etiqueta}>Casado</Text>
        <Switch value={datos.casado} onValueChange={v => cambiarCampo('casado', v)} />
      </View>

      <View style={styles.filaSwitch}>
        <Text style={styles.etiqueta}>Jubilado</Text>
        <Switch value={datos.jubilado} onValueChange={v => cambiarCampo('jubilado', v)} />
      </View>

      <Button title="Enviar" onPress={enviar} />

      {resumen && (
        <View style={styles.resumen}>
          <Text>Nombre: {resumen.nombre}</Text>
          <Text>Edad: {Number(resumen.edad)}</Text>
          <Text>Casado: {resumen.casado ? 'Sí' : 'No'}</Text>
          <Text>Jubilado: {resumen.jubilado ? 'Sí' : 'No'}</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    flex: 1,
    padding: 20,
    gap: 10,
  },
  etiqueta: {
    fontSize: 16,
  },
  input: {
    borderWidth: 1,
    borderColor: 'gray',
    borderRadius: 6,
    padding: 8,
  },
  filaSwitch: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  resumen: {
    marginTop: 20,
    padding: 12,
    borderWidth: 1,
    borderColor: 'gray',
    borderRadius: 6,
    gap: 4,
  },
});