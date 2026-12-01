import React from "react";
import { useState } from 'react';
import { View, Switch, StyleSheet } from 'react-native';

export default function BordeSwitchScreen() {
  const [activo, setActivo] = useState(false);

  return (
    <View style={[styles.contenedor, activo && styles.conBorde]}>
      <Switch
        value={activo}
        onValueChange={setActivo}
        thumbColor={activo ? 'orange' : 'brown'}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 6,
    borderColor: 'transparent',
  },
  conBorde: {
    borderColor: 'red',
  },
});