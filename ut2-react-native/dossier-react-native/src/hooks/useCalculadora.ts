import { useState } from 'react';

export default function useCalculadora() {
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

  return { resultado, pulsarNumero, pulsarPunto, pulsarOperacion, pulsarIgual, borrar };
}