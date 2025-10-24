import React, { useState } from 'react';
import { View, TextInput, Button, StyleSheet } from 'react-native';

export default function ActivoForm({ onSubmit }) {
  const [nombre, setNombre] = useState('');
  const [estado, setEstado] = useState('');
  const [fechaCompra, setFechaCompra] = useState('');

  const handleGuardar = () => {
    if (!nombre || !estado || !fechaCompra) return alert('Completa todos los campos');
    onSubmit({ nombre, estado, fechaCompra });
    setNombre('');
    setEstado('');
    setFechaCompra('');
  };

  return (
    <View style={styles.container}>
      <TextInput
        placeholder="Nombre del activo"
        style={styles.input}
        value={nombre}
        onChangeText={setNombre}
      />
      <TextInput
        placeholder="Estado"
        style={styles.input}
        value={estado}
        onChangeText={setEstado}
      />
      <TextInput
        placeholder="Fecha de compra"
        style={styles.input}
        value={fechaCompra}
        onChangeText={setFechaCompra}
      />
      <Button title="Guardar" onPress={handleGuardar} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { marginVertical: 15 },
  input: {
    borderWidth: 1,
    borderColor: '#aaa',
    padding: 10,
    borderRadius: 8,
    marginBottom: 10,
  },
});
