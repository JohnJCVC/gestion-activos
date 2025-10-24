import { useEffect, useState } from 'react';
import { View, Text, Button, FlatList } from 'react-native';
import { listarActivos } from '../services/activosService';
import ActivoCard from '../components/ActivoCard';

export default function HomeScreen({ navigation }) {
  const [activos, setActivos] = useState([]);

  useEffect(() => {
    const cargar = async () => setActivos(await listarActivos());
    const unsubscribe = navigation.addListener('focus', cargar);
    return unsubscribe;
  }, [navigation]);

  return (
    <View style={{ flex: 1, padding: 20 }}>
      <Button title="Registrar Activo" onPress={() => navigation.navigate('Registrar')} />
      <Button title="Escanear QR" onPress={() => navigation.navigate('Escanear')} />

      <FlatList
        data={activos}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <ActivoCard activo={item} />}
      />
    </View>
  );
}
