
// Práctica 1. Hola mundo

import React from "react";
import { StyleSheet, Text, View } from 'react-native';


export default function Index() {
  return (
      <View style={styles.pantalla}>
        <Text>¡Hola mundo! Soy Nau</Text>
      </View>
  );
}

const styles = StyleSheet.create({
  pantalla: {
    alignItems: 'center',
    backgroundColor: 'lightpink',
    flex: 1,
    justifyContent: 'center',
  },
});




