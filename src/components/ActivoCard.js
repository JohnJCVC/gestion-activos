import { View, Text, StyleSheet } from 'react-native';
import QRCode from 'react-native-qrcode-svg';

export default function ActivoCard({ activo }) {
  return (
    <View style={styles.card}>
      <Text style={styles.titulo}>{activo.nombre}</Text>
      <QRCode value={activo.id} size={80} />
      <Text>Estado: {activo.estado}</Text>
      <Text>Fecha: {activo.fechaCompra}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 15,
    marginVertical: 8,
    borderWidth: 1,
    borderRadius: 8,
    backgroundColor: '#f9f9f9',
  },
  titulo: { fontWeight: 'bold', marginBottom: 5, fontSize: 16 },
});
