import { View, Text, StyleSheet } from 'react-native';

export default function DetalleScreen({ route }) {
  const { activo } = route.params;
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{activo.nombre}</Text>
      <Text>Estado: {activo.estado}</Text>
      <Text>Fecha de compra: {activo.fechaCompra}</Text>
      <Text>ID: {activo.id}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  title: { fontWeight: 'bold', fontSize: 20, marginBottom: 10 },
});
