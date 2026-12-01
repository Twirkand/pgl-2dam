import { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import TeclaCalculadora from '../components/TeclaCalculadora';
import React from "react";

export default function CalculadoraScreen() {
  const [resultado, setResultado] = useState('0');
  const [anterior, setAnterior] = useState<number | null>(null);
  const [operacion, setOperacion] = useState<string | null>(null);
  const [nuevo, setNuevo] = useState(true);

  const pulsarNumero = (n: string) => {
    if (nuevo || resultado === '0') {
      setResultado(n);
      setNuevo(false);
    } else {
      setResultado(resultado + n);
    }
  };

  const pulsarPunto = () => {
    if (nuevo) {
      setResultado('0.');
      setNuevo(false);
    } else if (!resultado.includes('.')) {
      setResultado(resultado + '.');
    }
  };

  const calcular = (a: number, b: number, op: string) => {
    if (op === '+') return a + b;
    if (op === '-') return a - b;
    if (op === '×') return a * b;
    if (op === '÷') return b === 0 ? null : a / b;
    return b;
  };

  const mostrar = (valor: number | null) => {
    if (valor === null) {
      setResultado('Error');
      setAnterior(null);
      setOperacion(null);
      setNuevo(true);
      return false;
    }
    setResultado(String(Math.round(valor * 100000000) / 100000000));
    return true;
  };

  const pulsarOperacion = (op: string) => {
    const actual = Number(resultado);
    if (isNaN(actual)) return;

    if (anterior !== null && operacion !== null && !nuevo) {
      const r = calcular(anterior, actual, operacion);
      if (!mostrar(r)) return;
      setAnterior(r);
    } else {
      setAnterior(actual);
    }
    setOperacion(op);
    setNuevo(true);
  };

  const pulsarIgual = () => {
    if (anterior === null || operacion === null) return;
    const r = calcular(anterior, Number(resultado), operacion);
    mostrar(r);
    setAnterior(null);
    setOperacion(null);
    setNuevo(true);
  };

  const borrar = () => {
    setResultado('0');
    setAnterior(null);
    setOperacion(null);
    setNuevo(true);
  };

  return (
    <View style={styles.contenedor}>
      <View style={styles.pantalla}>
        <Text style={styles.resultado} numberOfLines={1} adjustsFontSizeToFit>
          {resultado}
        </Text>
      </View>

      <View style={styles.fila}>
        <TeclaCalculadora texto="C" onPress={borrar} color="#a5a5a5" doble />
        <TeclaCalculadora texto="÷" onPress={() => pulsarOperacion('÷')} color="orange" />
      </View>
      <View style={styles.fila}>
        <TeclaCalculadora texto="7" onPress={() => pulsarNumero('7')} />
        <TeclaCalculadora texto="8" onPress={() => pulsarNumero('8')} />
        <TeclaCalculadora texto="9" onPress={() => pulsarNumero('9')} />
        <TeclaCalculadora texto="×" onPress={() => pulsarOperacion('×')} color="orange" />
      </View>
      <View style={styles.fila}>
        <TeclaCalculadora texto="4" onPress={() => pulsarNumero('4')} />
        <TeclaCalculadora texto="5" onPress={() => pulsarNumero('5')} />
        <TeclaCalculadora texto="6" onPress={() => pulsarNumero('6')} />
        <TeclaCalculadora texto="-" onPress={() => pulsarOperacion('-')} color="orange" />
      </View>
      <View style={styles.fila}>
        <TeclaCalculadora texto="1" onPress={() => pulsarNumero('1')} />
        <TeclaCalculadora texto="2" onPress={() => pulsarNumero('2')} />
        <TeclaCalculadora texto="3" onPress={() => pulsarNumero('3')} />
        <TeclaCalculadora texto="+" onPress={() => pulsarOperacion('+')} color="orange" />
      </View>
      <View style={styles.fila}>
        <TeclaCalculadora texto="0" onPress={() => pulsarNumero('0')} doble />
        <TeclaCalculadora texto="." onPress={pulsarPunto} />
        <TeclaCalculadora texto="=" onPress={pulsarIgual} color="orange" />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    flex: 1,
    backgroundColor: 'black',
    justifyContent: 'flex-end',
    padding: 10,
  },
  pantalla: {
    padding: 20,
    alignItems: 'flex-end',
  },
  resultado: {
    color: 'white',
    fontSize: 70,
  },
  fila: {
    flexDirection: 'row',
  },
});