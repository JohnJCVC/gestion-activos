import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from './screens/HomeScreen';
import RegistrarScreen from './screens/RegistrarScreen';
import EscanearScreen from './screens/EscanearScreen';
import DetalleScreen from './screens/DetalleScreen';

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="Inicio" component={HomeScreen} />
      <Stack.Screen name="Registrar" component={RegistrarScreen} />
      <Stack.Screen name="Escanear" component={EscanearScreen} />
      <Stack.Screen name="Detalle" component={DetalleScreen} />
    </Stack.Navigator>
  );
}
