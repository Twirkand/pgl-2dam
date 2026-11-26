import { TouchableOpacity, Text, StyleSheet } from 'react-native';

type Props = {
  texto: string;
  onPress: () => void;
  color?: string;
  doble?: boolean;
};

export default function TeclaCalculadora({ texto, onPress, color = '#444', doble = false }: Props) {
  return (
    <TouchableOpacity
      style={[styles.tecla, { backgroundColor: color }, doble && styles.doble]}
      onPress={onPress}
    >
      <Text style={styles.texto}>{texto}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  tecla: {
    flex: 1,
    margin: 4,
    height: 70,
    borderRadius: 35,
    justifyContent: 'center',
    alignItems: 'center',
  },
  doble: {
    flex: 2,
  },
  texto: {
    color: 'white',
    fontSize: 28,
  },
});